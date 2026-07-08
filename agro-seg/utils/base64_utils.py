"""
Base64 Utilities
Handles encoding/decoding images to/from base64
"""

import base64
import numpy as np
import cv2
from io import BytesIO
from PIL import Image
import logging

logger = logging.getLogger(__name__)


def numpy_to_base64(image_array):
    """
    Convert numpy array to base64 string
    
    Args:
        image_array: RGB numpy array
    
    Returns:
        Base64 encoded string
    """
    try:
        # Convert RGB to PIL Image
        pil_image = Image.fromarray(image_array.astype('uint8'), 'RGB')
        
        # Save to bytes buffer
        buffer = BytesIO()
        pil_image.save(buffer, format='PNG')
        buffer.seek(0)
        
        # Encode to base64
        base64_str = base64.b64encode(buffer.getvalue()).decode('utf-8')
        
        return base64_str
    except Exception as e:
        logger.error(f"Failed to convert numpy to base64: {str(e)}")
        raise


def base64_to_numpy(base64_str):
    """
    Convert base64 string to numpy array
    
    Args:
        base64_str: Base64 encoded image string
    
    Returns:
        RGB numpy array
    """
    try:
        # Remove data URL prefix if present
        if ',' in base64_str and base64_str.startswith('data:'):
            base64_str = base64_str.split(',', 1)[1]
        
        # Decode base64
        image_bytes = base64.b64decode(base64_str)
        
        # Convert to PIL Image
        pil_image = Image.open(BytesIO(image_bytes))
        
        # Convert to RGB numpy array
        image_array = np.array(pil_image.convert('RGB'))
        
        return image_array
    except Exception as e:
        logger.error(f"Failed to convert base64 to numpy: {str(e)}")
        raise


def file_to_base64(filepath):
    """
    Read file and convert to base64
    
    Args:
        filepath: Path to image file
    
    Returns:
        Base64 encoded string
    """
    try:
        with open(filepath, 'rb') as f:
            image_bytes = f.read()
        base64_str = base64.b64encode(image_bytes).decode('utf-8')
        return base64_str
    except Exception as e:
        logger.error(f"Failed to convert file to base64: {str(e)}")
        raise


def base64_to_file(base64_str, output_path):
    """
    Decode base64 and save to file
    
    Args:
        base64_str: Base64 encoded image string
        output_path: Path to save decoded image
    """
    try:
        # Remove data URL prefix if present
        if ',' in base64_str and base64_str.startswith('data:'):
            base64_str = base64_str.split(',', 1)[1]
        
        # Decode and save
        image_bytes = base64.b64decode(base64_str)
        with open(output_path, 'wb') as f:
            f.write(image_bytes)
        
        logger.info(f"Saved base64 image to: {output_path}")
    except Exception as e:
        logger.error(f"Failed to save base64 to file: {str(e)}")
        raise
