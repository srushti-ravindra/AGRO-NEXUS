"""
Flask Drone Segmentation Microservice
Provides SAM-based drone image segmentation and AI report generation
"""

from flask import Flask, jsonify
from flask_cors import CORS
import logging
import os
from dotenv import load_dotenv
from routes import segment_bp, report_bp
from utils import ensure_outputs_directory

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


def create_app():
    """Create and configure Flask application"""
    app = Flask(__name__)
    
    # Configure CORS
    CORS(app, resources={
        r"/*": {
            "origins": ["http://localhost:5173", "http://localhost:3000"],
            "methods": ["GET", "POST"],
            "allow_headers": ["Content-Type"]
        }
    })
    
    # Ensure outputs directory exists
    ensure_outputs_directory()
    
    # Register blueprints
    app.register_blueprint(segment_bp)
    app.register_blueprint(report_bp)
    
    # Root endpoint
    @app.route('/', methods=['GET'])
    def root():
        return jsonify({
            'service': 'Drone Image Segmentation API',
            'version': '1.0.0',
            'endpoints': {
                'segment': 'POST /segment-drone-image',
                'report': 'POST /generate-drone-report',
                'health': 'GET /health'
            }
        })
    
    # Error handlers
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({'error': 'Endpoint not found'}), 404
    
    @app.errorhandler(500)
    def internal_error(error):
        logger.error(f"Internal error: {str(error)}")
        return jsonify({'error': 'Internal server error'}), 500
    
    @app.errorhandler(413)
    def request_entity_too_large(error):
        return jsonify({
            'error': 'File too large',
            'details': 'Maximum file size exceeded'
        }), 413
    
    return app


if __name__ == '__main__':
    # Validate environment
    if not os.getenv('GEMINI_API_KEY'):
        logger.warning("⚠️  GEMINI_API_KEY not set - report generation will not work")
        logger.warning("   Set GEMINI_API_KEY in .env file")
    
    # Create app
    app = create_app()
    
    # Get port from environment or default to 8002
    port = int(os.getenv('PORT', 8002))
    
    logger.info("=" * 60)
    logger.info("🚀 Drone Segmentation Microservice Starting...")
    logger.info("=" * 60)
    logger.info(f"📍 Server running on http://localhost:{port}")
    logger.info("📌 Endpoints:")
    logger.info(f"   POST http://localhost:{port}/segment-drone-image")
    logger.info(f"   POST http://localhost:{port}/generate-drone-report")
    logger.info(f"   GET  http://localhost:{port}/health")
    logger.info("=" * 60)
    
    # Run server
    app.run(
        host='0.0.0.0',
        port=port,
        debug=os.getenv('FLASK_ENV') == 'development'
    )
