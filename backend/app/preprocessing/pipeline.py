"""
Image Preprocessing Pipeline.

Implements all preprocessing stages described in the research paper.
Each stage is an independent function that can be enabled/disabled
for experimental flexibility.

Stages:
    1. Grayscale conversion
    2. Noise removal (denoising)
    3. Contrast enhancement (CLAHE)
    4. Thresholding / binarization
    5. Deskewing
    6. Image resizing
    7. Normalization
"""

from typing import Any, Dict, Tuple
import cv2
import numpy as np
from PIL import Image
import io
import base64


def convert_to_grayscale(image: np.ndarray) -> np.ndarray:
    """Convert image to grayscale if it has multiple channels."""
    if len(image.shape) == 3 and image.shape[2] == 3:
        return cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    elif len(image.shape) == 3 and image.shape[2] == 4:
        return cv2.cvtColor(image, cv2.COLOR_BGRA2GRAY)
    return image


def denoise_image(image: np.ndarray, strength: int = 10) -> np.ndarray:
    """
    Remove noise using Non-Local Means Denoising.

    Args:
        image: Grayscale image.
        strength: Filter strength (higher = more denoising, more blur).
    """
    if len(image.shape) == 2:
        return cv2.fastNlMeansDenoising(image, None, strength, 7, 21)
    return cv2.fastNlMeansDenoisingColored(image, None, strength, strength, 7, 21)


def enhance_contrast(image: np.ndarray, clip_limit: float = 2.0,
                     tile_size: int = 8) -> np.ndarray:
    """
    Enhance contrast using CLAHE (Contrast Limited Adaptive Histogram Equalization).

    Args:
        image: Grayscale image.
        clip_limit: Threshold for contrast limiting.
        tile_size: Size of grid for histogram equalization.
    """
    if len(image.shape) == 3:
        image = convert_to_grayscale(image)
    clahe = cv2.createCLAHE(clipLimit=clip_limit, tileGridSize=(tile_size, tile_size))
    return clahe.apply(image)


def threshold_image(image: np.ndarray, method: str = "otsu") -> np.ndarray:
    """
    Apply binarization / thresholding.

    Args:
        image: Grayscale image.
        method: "otsu" for Otsu's thresholding,
                "adaptive" for adaptive Gaussian thresholding.
    """
    if len(image.shape) == 3:
        image = convert_to_grayscale(image)

    if method == "otsu":
        _, binary = cv2.threshold(image, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    elif method == "adaptive":
        binary = cv2.adaptiveThreshold(
            image, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
            cv2.THRESH_BINARY, 11, 2
        )
    else:
        raise ValueError(f"Unknown thresholding method: {method}")

    return binary


def deskew_image(image: np.ndarray) -> np.ndarray:
    """
    Correct image skew by detecting the dominant angle
    using the minimum area rectangle of non-zero pixels.

    Args:
        image: Binarized grayscale image.
    """
    if len(image.shape) == 3:
        image = convert_to_grayscale(image)

    # Find coordinates of all non-zero pixels
    coords = np.column_stack(np.where(image > 0))

    if len(coords) < 10:
        # Not enough content to deskew
        return image

    # Compute the minimum area bounding rectangle
    angle = cv2.minAreaRect(coords)[-1]

    # Adjust angle
    if angle < -45:
        angle = -(90 + angle)
    else:
        angle = -angle

    # Only deskew if the angle is significant but not extreme
    if abs(angle) < 0.5 or abs(angle) > 45:
        return image

    # Rotate to correct the skew
    h, w = image.shape[:2]
    center = (w // 2, h // 2)
    rotation_matrix = cv2.getRotationMatrix2D(center, angle, 1.0)
    rotated = cv2.warpAffine(
        image, rotation_matrix, (w, h),
        flags=cv2.INTER_CUBIC,
        borderMode=cv2.BORDER_REPLICATE
    )
    return rotated


def resize_image(image: np.ndarray, target_height: int = 64,
                 target_width: int = 64) -> np.ndarray:
    """
    Resize image to target dimensions.

    Args:
        image: Input image.
        target_height: Target height in pixels.
        target_width: Target width in pixels.
    """
    return cv2.resize(image, (target_width, target_height),
                      interpolation=cv2.INTER_AREA)


def normalize_image(image: np.ndarray) -> np.ndarray:
    """
    Normalize pixel values to [0, 1] range.

    Args:
        image: Input image (uint8, 0-255).

    Returns:
        Normalized image as float32 in [0, 1].
    """
    return image.astype(np.float32) / 255.0


def numpy_to_base64(image: np.ndarray) -> str:
    """Convert a numpy image array to base64 string for API response."""
    # Ensure uint8 for encoding
    if image.dtype == np.float32 or image.dtype == np.float64:
        img_uint8 = (image * 255).astype(np.uint8)
    else:
        img_uint8 = image

    # Encode as PNG
    success, buffer = cv2.imencode('.png', img_uint8)
    if not success:
        raise ValueError("Failed to encode image")

    return base64.b64encode(buffer).decode('utf-8')


def preprocess_image(
    image_bytes: bytes,
    grayscale: bool = True,
    denoising: bool = True,
    contrast_enhancement: bool = True,
    thresholding: bool = True,
    deskewing: bool = True,
    normalization: bool = True,
    target_size: Tuple[int, int] = (64, 64),
) -> Dict[str, Any]:
    """
    Full preprocessing pipeline.

    Each stage can be independently enabled/disabled.

    Args:
        image_bytes: Raw image file bytes.
        grayscale: Enable grayscale conversion.
        denoising: Enable noise removal.
        contrast_enhancement: Enable CLAHE contrast enhancement.
        thresholding: Enable binarization.
        deskewing: Enable skew correction.
        normalization: Enable pixel normalization.
        target_size: (height, width) for resizing.

    Returns:
        Dictionary containing:
            - original_image: Original image as numpy array
            - processed_image: Final preprocessed image
            - original_base64: Original image as base64 string
            - processed_base64: Processed image as base64 string
            - metadata: Preprocessing configuration and image info
    """
    # Load image from bytes
    nparr = np.frombuffer(image_bytes, np.uint8)
    original = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

    if original is None:
        raise ValueError("Failed to decode image. File may be corrupted.")

    original_height, original_width = original.shape[:2]
    processed = original.copy()

    stages_applied = []

    # Stage 1: Grayscale
    if grayscale:
        processed = convert_to_grayscale(processed)
        stages_applied.append("grayscale")

    # Stage 2: Denoising
    if denoising:
        processed = denoise_image(processed)
        stages_applied.append("denoising")

    # Stage 3: Contrast Enhancement
    if contrast_enhancement:
        processed = enhance_contrast(processed)
        stages_applied.append("contrast_enhancement")

    # Stage 4: Thresholding
    if thresholding:
        processed = threshold_image(processed)
        stages_applied.append("thresholding")

    # Stage 5: Deskewing
    if deskewing:
        processed = deskew_image(processed)
        stages_applied.append("deskewing")

    # Stage 6: Resizing
    resized = resize_image(processed, target_size[0], target_size[1])
    stages_applied.append("resizing")

    # Stage 7: Normalization
    if normalization:
        normalized = normalize_image(resized)
        stages_applied.append("normalization")
    else:
        normalized = resized

    return {
        "original_image": original,
        "processed_image": normalized,
        "processed_for_display": processed,  # Before resize/normalize, for UI
        "original_base64": numpy_to_base64(original),
        "processed_base64": numpy_to_base64(processed),
        "metadata": {
            "original_resolution": f"{original_width}×{original_height}",
            "original_width": original_width,
            "original_height": original_height,
            "processed_shape": list(normalized.shape),
            "stages_applied": stages_applied,
            "preprocessing": {
                "grayscale": grayscale,
                "denoising": denoising,
                "contrast_enhancement": contrast_enhancement,
                "thresholding": thresholding,
                "deskewing": deskewing,
                "normalization": normalization,
            },
        },
    }
