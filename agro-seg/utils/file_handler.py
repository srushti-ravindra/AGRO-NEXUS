"""
File Handler Utilities
Handles file uploads, temporary storage, and cleanup
"""

import os
import uuid
from werkzeug.utils import secure_filename
from werkzeug.datastructures import FileStorage
import logging

logger = logging.getLogger(__name__)

# Allowed image extensions
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'tif', 'tiff'}

# Output directory
OUTPUTS_DIR = "outputs"


def ensure_outputs_directory():
    """Create outputs directory if it doesn't exist"""
    if not os.path.exists(OUTPUTS_DIR):
        os.makedirs(OUTPUTS_DIR)
        logger.info(f"Created outputs directory: {OUTPUTS_DIR}")


def allowed_file(filename):
    """Check if file extension is allowed"""
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def save_uploaded_file(file: FileStorage):
    """
    Save uploaded file to temporary location
    
    Args:
        file: Flask FileStorage object
    
    Returns:
        Path to saved file
    
    Raises:
        ValueError: If file type not allowed
    """
    if not file or file.filename == '':
        raise ValueError("No file provided")
    
    if not allowed_file(file.filename):
        raise ValueError(
            f"File type not allowed. Allowed types: {', '.join(ALLOWED_EXTENSIONS)}"
        )
    
    # Generate unique filename
    filename = secure_filename(file.filename)
    unique_id = uuid.uuid4().hex[:8]
    name, ext = os.path.splitext(filename)
    unique_filename = f"{name}_{unique_id}{ext}"
    
    # Save to outputs directory
    ensure_outputs_directory()
    filepath = os.path.join(OUTPUTS_DIR, unique_filename)
    file.save(filepath)
    
    logger.info(f"Saved uploaded file to: {filepath}")
    return filepath


def save_segmented_image(image_array, original_filename="segmented"):
    """
    Save segmented image array to file
    
    Args:
        image_array: RGB numpy array
        original_filename: Base name for output file
    
    Returns:
        Path to saved file
    """
    import cv2
    
    ensure_outputs_directory()
    
    # Generate unique filename
    unique_id = uuid.uuid4().hex[:8]
    filename = f"segmented_{unique_id}.png"
    filepath = os.path.join(OUTPUTS_DIR, filename)
    
    # Convert RGB to BGR for OpenCV
    image_bgr = cv2.cvtColor(image_array, cv2.COLOR_RGB2BGR)
    cv2.imwrite(filepath, image_bgr)
    
    logger.info(f"Saved segmented image to: {filepath}")
    return filepath


def cleanup_file(filepath):
    """
    Delete a file if it exists
    
    Args:
        filepath: Path to file to delete
    """
    try:
        if os.path.exists(filepath):
            os.remove(filepath)
            logger.info(f"Cleaned up file: {filepath}")
    except Exception as e:
        logger.warning(f"Failed to cleanup file {filepath}: {str(e)}")
