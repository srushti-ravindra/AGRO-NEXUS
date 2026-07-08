"""
Main Segmentation Pipeline
Orchestrates SAM segmentation and classification
"""

import cv2
import numpy as np
import logging
from .sam_loader import get_sam_loader
from .classifier import classify_mask, get_class_colors, calculate_class_percentages

logger = logging.getLogger(__name__)


class DroneImageSegmenter:
    def __init__(self, sam_checkpoint="model_weights/sam_vit_b_01ec64.pth"):
        """
        Initialize drone image segmenter
        
        Args:
            sam_checkpoint: Path to SAM model weights
        """
        self.sam_loader = get_sam_loader(sam_checkpoint)
        self.class_colors = get_class_colors()
    
    def segment_image(self, image_array):
        """
        Segment a drone image and classify regions
        
        Args:
            image_array: RGB numpy array of the image
        
        Returns:
            Dictionary containing:
                - segmented_image: RGB numpy array with colored classifications
                - summary: Dictionary with class percentages
                - masks: List of raw masks from SAM
        """
        try:
            logger.info(f"Starting segmentation on image of shape {image_array.shape}")
            
            # Get mask generator
            mask_generator = self.sam_loader.get_mask_generator()
            
            # Generate masks
            logger.info("Generating segmentation masks...")
            masks = mask_generator.generate(image_array)
            logger.info(f"Generated {len(masks)} masks")
            
            # Create output segmented image
            segmented = np.zeros_like(image_array)
            
            # Classify and color each mask
            for mask in masks:
                label = classify_mask(mask, image_array)
                color = self.class_colors[label]
                segmented[mask["segmentation"]] = color
            
            # Calculate class distribution
            summary = calculate_class_percentages(masks, image_array)
            
            logger.info(f"Segmentation complete. Distribution: {summary}")
            
            return {
                "segmented_image": segmented,
                "summary": summary,
                "masks": masks,
                "total_masks": len(masks)
            }
            
        except Exception as e:
            logger.error(f"Segmentation failed: {str(e)}")
            raise
    
    def segment_from_file(self, image_path):
        """
        Segment an image from file path
        
        Args:
            image_path: Path to image file
        
        Returns:
            Same as segment_image()
        """
        # Load image
        image = cv2.imread(image_path)
        if image is None:
            raise ValueError(f"Could not load image from {image_path}")
        
        # Convert BGR to RGB
        image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        
        return self.segment_image(image)
