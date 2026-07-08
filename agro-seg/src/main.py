import sys
import cv2
import numpy as np
from segment_anything import sam_model_registry, SamAutomaticMaskGenerator


# ------------------------------------------------
# CLASSIFY EACH MASK BASED ON AVERAGE COLOR
# ------------------------------------------------
def classify_mask(mask, image):
    pixels = image[mask["segmentation"]]
    mean = pixels.mean(axis=0)
    r, g, b = mean
    brightness = (r + g + b) / 3

    # ---------------------------
    # WATER
    # ---------------------------
    if b > r and b > g and b > 80:
        return "water"

    # ---------------------------
    # SOIL (dark)
    # ---------------------------
    if brightness < 70:
        return "soil"

    # ---------------------------
    # HEALTHY GREEN CROP
    # ---------------------------
    if g > r and g > b:
        return "healthy"

    # ---------------------------
    # MATURE CROP (bright yellow)
    # ---------------------------
    if r > g and g > b and brightness > 140:
        return "mature"

    # ---------------------------
    # DRY / HARVESTED RESIDUE (orange/brownish yellow)
    # ---------------------------
    if r > g and g > b and 70 < brightness < 140:
        return "dry"

    return "other"


# ------------------------------------------------
# MAIN
# ------------------------------------------------
def main():
    if len(sys.argv) < 2:
        print("Usage: python src/main.py <image_path>")
        return

    image_path = sys.argv[1]
    print(f"Loading image: {image_path}")

    # Load image
    image = cv2.imread(image_path)
    if image is None:
        print("Error: Could not load image.")
        return

    image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    print("Image loaded successfully!")

    # -------------------------
    # LOAD SAM MODEL
    # -------------------------
    print("Loading SAM model... This may take a few seconds.")

    sam_checkpoint = "model_weights/sam_vit_b_01ec64.pth"
    model_type = "vit_b"

    sam = sam_model_registry[model_type](checkpoint=sam_checkpoint)
    mask_generator = SamAutomaticMaskGenerator(sam)

    print("SAM model loaded!")

    # -------------------------
    # GENERATE MASKS
    # -------------------------
    print("Generating segmentation masks...")

    masks = mask_generator.generate(image)
    print(f"Total masks generated: {len(masks)}")

    # -------------------------
    # CREATE OUTPUT MASK IMAGE
    # -------------------------
    segmented = np.zeros_like(image)

    class_colors = {
        "healthy": (0, 255, 0),       # green
        "mature": (255, 255, 0),      # yellow
        "dry": (200, 150, 0),         # orange/dark yellow
        "soil": (139, 69, 19),        # brown
        "water": (0, 0, 255),         # blue
        "other": (255, 255, 255)      # white
    }

    # Apply classification to each region
    for mask in masks:
        label = classify_mask(mask, image)
        color = class_colors[label]
        segmented[mask["segmentation"]] = color

    # -------------------------
    # SAVE OUTPUT
    # -------------------------
    output_path = "segmented_output.png"
    segmented_bgr = cv2.cvtColor(segmented, cv2.COLOR_RGB2BGR)
    cv2.imwrite(output_path, segmented_bgr)

    print(f"Segmentation saved as: {output_path}")


if __name__ == "__main__":
    main()
