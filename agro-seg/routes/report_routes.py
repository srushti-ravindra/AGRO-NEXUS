"""
Report Generation Routes
Handles POST /generate-drone-report endpoint with Gemini AI
"""

from flask import Blueprint, request, jsonify
import os
import logging
from google.generativeai import GenerativeModel
import google.generativeai as genai
from utils import base64_to_numpy, numpy_to_base64

logger = logging.getLogger(__name__)

report_bp = Blueprint('report', __name__)

# Configure Gemini API
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
    logger.info("✅ Gemini API configured")
else:
    logger.warning("⚠️  GEMINI_API_KEY not set - report generation will fail")


def create_gemini_prompt(segmentation_summary, location=None):
    """
    Create prompt for Gemini to analyze drone segmentation
    
    Args:
        segmentation_summary: Dictionary with class percentages
        location: Optional dict with lat/lon
    
    Returns:
        Formatted prompt string
    """
    prompt = f"""You are an expert agricultural AI analyzing drone imagery of farmland.

## SEGMENTATION ANALYSIS RESULTS

The drone image has been segmented and classified into the following categories:

- **Healthy Crop**: {segmentation_summary.get('healthy', 0)}%
- **Mature Crop (harvest-ready)**: {segmentation_summary.get('mature', 0)}%
- **Dry Crop**: {segmentation_summary.get('dry', 0)}%
- **Soil (bare/exposed)**: {segmentation_summary.get('soil', 0)}%
- **Water**: {segmentation_summary.get('water', 0)}%
- **Other**: {segmentation_summary.get('other', 0)}%
"""

    if location:
        prompt += f"\n**Location**: Latitude {location.get('lat')}, Longitude {location.get('lon')}\n"

    prompt += """
## YOUR TASK

Generate a comprehensive farmland analysis report in JSON format with the following structure:

{
  "overview": "Brief 2-3 sentence summary of the farmland condition",
  "crop_health_analysis": "Detailed analysis of crop health distribution and what it indicates",
  "soil_condition": "Analysis of exposed soil and what it suggests about land use",
  "water_management": "Assessment of water presence and irrigation needs",
  "harvest_readiness": "Evaluation of mature crop percentage and harvest timing recommendations",
  "stress_indicators": "Identification of potential drought, disease, or other stress factors",
  "recommendations": [
    "Specific actionable recommendation 1",
    "Specific actionable recommendation 2",
    "Specific actionable recommendation 3",
    "Additional recommendations as needed"
  ],
  "priority_actions": [
    "Most urgent action item 1",
    "Most urgent action item 2"
  ]
}

**IMPORTANT**: 
- Be specific and data-driven based on the percentages provided
- Focus on actionable insights for the farmer
- Consider regional agricultural best practices
- Return ONLY valid JSON, no markdown formatting
"""

    return prompt


@report_bp.route('/generate-drone-report', methods=['POST'])
def generate_drone_report():
    """
    POST /generate-drone-report
    
    Accepts: JSON with segmentation_json, image_base64 (optional), location (optional)
    
    Returns: JSON with AI-generated report and recommendations
    """
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No JSON data provided'}), 400
        
        # Validate required fields
        if 'segmentation_json' not in data:
            return jsonify({'error': 'segmentation_json is required'}), 400
        
        segmentation = data['segmentation_json']
        location = data.get('location')
        image_base64 = data.get('image_base64')
        
        logger.info("Generating drone report with Gemini 1.5 Flash")
        
        # Check if API key is configured
        if not GEMINI_API_KEY:
            return jsonify({
                'error': 'GEMINI_API_KEY not configured',
                'details': 'Set GEMINI_API_KEY environment variable'
            }), 500
        
        # Create prompt
        prompt = create_gemini_prompt(segmentation, location)
        
        # Initialize Gemini model
        model = GenerativeModel('gemini-1.5-flash')
        
        # Generate report
        try:
            response = model.generate_content(prompt)
            report_text = response.text
            
            # Try to parse as JSON
            import json
            try:
                # Remove markdown code blocks if present
                if report_text.startswith('```json'):
                    report_text = report_text.split('```json')[1].split('```')[0].strip()
                elif report_text.startswith('```'):
                    report_text = report_text.split('```')[1].split('```')[0].strip()
                
                report_json = json.loads(report_text)
                
                result = {
                    'success': True,
                    'report': report_json,
                    'segmentation': segmentation
                }
                
                if location:
                    result['location'] = location
                
                logger.info("Report generated successfully")
                return jsonify(result), 200
                
            except json.JSONDecodeError:
                # If JSON parsing fails, return as plain text
                logger.warning("Gemini response was not valid JSON, returning as text")
                return jsonify({
                    'success': True,
                    'report': report_text,
                    'segmentation': segmentation,
                    'warning': 'Response was not JSON formatted'
                }), 200
        
        except Exception as e:
            logger.error(f"Gemini API error: {str(e)}")
            return jsonify({
                'error': 'Failed to generate report with Gemini',
                'details': str(e)
            }), 502
    
    except Exception as e:
        logger.error(f"Report generation failed: {str(e)}", exc_info=True)
        return jsonify({
            'error': 'Report generation failed',
            'details': str(e)
        }), 500
