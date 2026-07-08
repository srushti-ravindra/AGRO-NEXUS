"""
SAM Model Loader
Handles loading the Segment Anything Model with GPU/CPU fallback
"""

import torch
from segment_anything import sam_model_registry, SamAutomaticMaskGenerator
import logging
import os

logger = logging.getLogger(__name__)


class SAMLoader:
    def __init__(self, checkpoint_path="model_weights/sam_vit_b_01ec64.pth", model_type="vit_b"):
        """
        Initialize SAM loader
        
        Args:
            checkpoint_path: Path to SAM model weights
            model_type: Type of SAM model (vit_b, vit_l, vit_h)
        """
        # Convert to absolute path relative to the project root
        if not os.path.isabs(checkpoint_path):
            project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
            checkpoint_path = os.path.join(project_root, checkpoint_path)
        
        self.checkpoint_path = checkpoint_path
        self.model_type = model_type
        self.sam = None
        self.mask_generator = None
        self.device = self._get_device()
        
    def _get_device(self):
        """Determine if GPU is available, fallback to CPU"""
        if torch.cuda.is_available():
            device = "cuda"
            logger.info("✅ GPU detected - Using CUDA acceleration")
        else:
            device = "cpu"
            logger.warning("⚠️  No GPU detected - Using CPU (this will be slower)")
        return device
    
    def load_model(self):
        """Load SAM model and mask generator"""
        try:
            logger.info(f"Loading SAM model from {self.checkpoint_path}...")
            
            # Load SAM model
            sam = sam_model_registry[self.model_type](checkpoint=self.checkpoint_path)
            sam.to(device=self.device)
            
            # Create mask generator
            mask_generator = SamAutomaticMaskGenerator(sam)
            
            self.sam = sam
            self.mask_generator = mask_generator
            
            logger.info(f"✅ SAM model loaded successfully on {self.device.upper()}")
            return mask_generator
            
        except Exception as e:
            logger.error(f"❌ Failed to load SAM model: {str(e)}")
            raise
    
    def get_mask_generator(self):
        """Get mask generator, load if not already loaded"""
        if self.mask_generator is None:
            self.load_model()
        return self.mask_generator


# Global instance for reuse across requests
_sam_loader = None


def get_sam_loader(checkpoint_path="model_weights/sam_vit_b_01ec64.pth"):
    """Get or create global SAM loader instance"""
    global _sam_loader
    if _sam_loader is None:
        _sam_loader = SAMLoader(checkpoint_path)
        _sam_loader.load_model()
    return _sam_loader
