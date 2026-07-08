"""
Mask Classifier
Classifies segmented masks based on color characteristics
"""

import numpy as np


def classify_mask(mask, image):
    """
    Classify a segmented mask based on average RGB color
    
    Args:
        mask: Mask dictionary from SAM with 'segmentation' key
        image: Original RGB image (numpy array)
    
    Returns:
        Classification label: 'water', 'soil', 'healthy', 'mature', 'dry', or 'other'
    """
    # Extract pixels within the mask
    pixels = image[mask["segmentation"]]
    mean = pixels.mean(axis=0)
    r, g, b = mean
    brightness = (r + g + b) / 3

    # WATER: Blue dominant, relatively bright
    if b > r and b > g and b > 80:
        return "water"

    # SOIL: Dark pixels (low brightness)
    if brightness < 70:
        return "soil"

    # HEALTHY CROP: Green dominant
    if g > r and g > b:
        return "healthy"

    # MATURE CROP: Bright yellow (high R, G > B, high brightness)
    if r > g and g > b and brightness > 140:
        return "mature"

    # DRY CROP: Orange/brownish yellow (medium brightness)
    if r > g and g > b and 70 < brightness < 140:
        return "dry"

    return "other"


def get_class_colors():
    """
    Get RGB color mapping for each classification
    
    Returns:
        Dictionary mapping class names to RGB tuples
    """
    return {
        "healthy": (0, 255, 0),       # Green
        "mature": (255, 255, 0),      # Yellow
        "dry": (200, 150, 0),         # Orange/dark yellow
        "soil": (139, 69, 19),        # Brown
        "water": (0, 0, 255),         # Blue
        "other": (255, 255, 255)      # White
    }


def calculate_class_percentages(masks, image):
    """
    Calculate percentage distribution of each class
    
    Args:
        masks: List of mask dictionaries from SAM
        image: Original RGB image
    
    Returns:
        Dictionary with class percentages
    """
    total_pixels = image.shape[0] * image.shape[1]
    class_counts = {
        "healthy": 0,
        "mature": 0,
        "dry": 0,
        "soil": 0,
        "water": 0,
        "other": 0
    }
    
    for mask in masks:
        label = classify_mask(mask, image)
        mask_area = np.sum(mask["segmentation"])
        class_counts[label] += mask_area
    
    # Convert to percentages
    class_percentages = {}
    for class_name, pixel_count in class_counts.items():
        percentage = (pixel_count / total_pixels) * 100
        class_percentages[class_name] = round(percentage, 2)
    
    return class_percentages
