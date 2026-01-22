"""
Image preprocessing utilities for OCR
Includes grayscale conversion, noise reduction, and adaptive thresholding
"""
import cv2
import numpy as np
from PIL import Image


def preprocess_image(image: Image.Image) -> np.ndarray:
    """
    Preprocess image for better OCR accuracy
    
    Args:
        image: PIL Image object
        
    Returns:
        Preprocessed image as numpy array
    """
    # Convert PIL Image to numpy array
    img_array = np.array(image)
    
    # Convert to BGR if RGB (OpenCV uses BGR)
    if len(img_array.shape) == 3 and img_array.shape[2] == 3:
        img_array = cv2.cvtColor(img_array, cv2.COLOR_RGB2BGR)
    
    # Convert to grayscale
    gray = cv2.cvtColor(img_array, cv2.COLOR_BGR2GRAY)
    
    # Apply Gaussian blur to reduce noise
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)
    
    # Apply adaptive thresholding for better text detection
    # Uses Gaussian weighted sum of neighborhood values
    thresh = cv2.adaptiveThreshold(
        blurred,
        255,
        cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
        cv2.THRESH_BINARY,
        11,
        2
    )
    
    return thresh


def enhance_image(image: Image.Image) -> np.ndarray:
    """
    Alternative preprocessing with different enhancement techniques
    
    Args:
        image: PIL Image object
        
    Returns:
        Enhanced image as numpy array
    """
    # Convert PIL Image to numpy array
    img_array = np.array(image)
    
    # Convert to BGR if RGB
    if len(img_array.shape) == 3 and img_array.shape[2] == 3:
        img_array = cv2.cvtColor(img_array, cv2.COLOR_RGB2BGR)
    
    # Convert to grayscale
    gray = cv2.cvtColor(img_array, cv2.COLOR_BGR2GRAY)
    
    # Denoise the image
    denoised = cv2.fastNlMeansDenoising(gray, None, 10, 7, 21)
    
    # Apply CLAHE (Contrast Limited Adaptive Histogram Equalization)
    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
    enhanced = clahe.apply(denoised)
    
    return enhanced


def remove_noise(image: np.ndarray) -> np.ndarray:
    """
    Remove noise from image using morphological operations
    
    Args:
        image: Image as numpy array
        
    Returns:
        Denoised image
    """
    # Create kernel for morphological operations
    kernel = np.ones((1, 1), np.uint8)
    
    # Apply morphological opening (erosion followed by dilation)
    opening = cv2.morphologyEx(image, cv2.MORPH_OPEN, kernel)
    
    return opening


def resize_image(image: Image.Image, max_width: int = 2000, max_height: int = 2000) -> Image.Image:
    """
    Resize image if it's too large while maintaining aspect ratio
    
    Args:
        image: PIL Image object
        max_width: Maximum width
        max_height: Maximum height
        
    Returns:
        Resized PIL Image
    """
    width, height = image.size
    
    # Check if resizing is needed
    if width <= max_width and height <= max_height:
        return image
    
    # Calculate scaling factor
    width_ratio = max_width / width
    height_ratio = max_height / height
    scale_factor = min(width_ratio, height_ratio)
    
    # Calculate new dimensions
    new_width = int(width * scale_factor)
    new_height = int(height * scale_factor)
    
    # Resize image
    resized = image.resize((new_width, new_height), Image.Resampling.LANCZOS)
    
    return resized
