"""
Segmentation Routes
Handles POST /segment-drone-image endpoint
"""

from flask import Blueprint, request, jsonify
import cv2
import logging
from segmenter import DroneImageSegmenter
from utils import (
    save_uploaded_file,
    save_segmented_image,
    cleanup_file,
    numpy_to_base64
)

logger = logging.getLogger(__name__)

segment_bp = Blueprint('segment', __name__)

# Initialize segmenter (will load SAM model on first use)
segmenter = DroneImageSegmenter()


@segment_bp.route('/segment-drone-image', methods=['POST'])
def segment_drone_image():
    """
    POST /segment-drone-image
    
    Accepts: multipart/form-data with 'image' field
    
    Returns: JSON with segmentation summary, segmented image AND AI report
    """
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400

        file = request.files['image']

        if file.filename == '':
            return jsonify({'error': 'Empty filename'}), 400

        logger.info(f"Received segmentation request for: {file.filename}")

        uploaded_path = save_uploaded_file(file)

        try:
            # ✅ Perform segmentation
            result = segmenter.segment_from_file(uploaded_path)

            output_path = save_segmented_image(
                result['segmented_image'],
                file.filename
            )

            segmented_base64 = numpy_to_base64(result['segmented_image'])

            response = {
                'success': True,
                'summary': result['summary'],
                'segmented_image_base64': segmented_base64,
                'temporary_output_path': output_path,
                'total_masks': result['total_masks']
            }

            logger.info("✅ Segmentation successful, generating AI report...")

            # ✅ AUTO CALL GEMINI REPORT
            try:
                import requests
                GEMINI_REPORT_URL = "http://localhost:8002/generate-drone-report"

                ai_resp = requests.post(
                    GEMINI_REPORT_URL,
                    json={
                        "segmentation_json": result['summary'],
                        "image_base64": segmented_base64
                    },
                    timeout=15
                )

                if ai_resp.status_code == 200:
                    ai_data = ai_resp.json()
                    response["drone_report"] = ai_data.get("report", {})
                    logger.info("✅ Gemini report added")
                else:
                    response["drone_report"] = None
                    response["report_error"] = "Gemini returned error"

            except Exception as e:
                logger.error(f"❌ Gemini auto-report failed: {e}")
                response["drone_report"] = None
                response["report_error"] = str(e)

            return jsonify(response), 200

        finally:
            cleanup_file(uploaded_path)

    except Exception as e:
        logger.error(f"Segmentation failed: {str(e)}", exc_info=True)
        return jsonify({
            'error': 'Segmentation failed',
            'details': str(e)
        }), 500

    """
    POST /segment-drone-image
    
    Accepts: multipart/form-data with 'image' field
    
    Returns: JSON with segmentation summary and segmented image
    """
    try:
        # Validate request
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        file = request.files['image']
        
        if file.filename == '':
            return jsonify({'error': 'Empty filename'}), 400
        
        logger.info(f"Received segmentation request for: {file.filename}")
        
        # Save uploaded file
        uploaded_path = save_uploaded_file(file)
        
        try:
            # Perform segmentation
            result = segmenter.segment_from_file(uploaded_path)
            
            # Save segmented output
            output_path = save_segmented_image(
                result['segmented_image'],
                file.filename
            )
            
            # Convert segmented image to base64
            segmented_base64 = numpy_to_base64(result['segmented_image'])
            
            # Build response
            response = {
                'success': True,
                'summary': result['summary'],
                'segmented_image_base64': segmented_base64,
                'temporary_output_path': output_path,
                'total_masks': result['total_masks']
            }
            
            logger.info(f"Segmentation successful: {result['summary']}")
            
            return jsonify(response), 200
            
        finally:
            # Cleanup uploaded file
            cleanup_file(uploaded_path)
    
    except ValueError as e:
        logger.error(f"Validation error: {str(e)}")
        return jsonify({'error': str(e)}), 400
    
    except Exception as e:
        logger.error(f"Segmentation failed: {str(e)}", exc_info=True)
        return jsonify({
            'error': 'Segmentation failed',
            'details': str(e)
        }), 500


@segment_bp.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'drone-segmentation',
        'sam_loaded': segmenter.sam_loader.mask_generator is not None
    }), 200
