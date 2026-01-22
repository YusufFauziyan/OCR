"""
OCR Service using EasyOCR
Provides text extraction with bounding boxes, auto-language detection, and GPU support
"""
import easyocr
import numpy as np
from PIL import Image
from typing import List, Dict, Tuple
import torch


class OCRService:
    """
    OCR service using EasyOCR with support for multiple languages
    """
    
    def __init__(self, languages: List[str] = ['en', 'id'], use_gpu: bool = None):
        """
        Initialize OCR service with EasyOCR reader
        
        Args:
            languages: List of language codes (default: English and Indonesian)
            use_gpu: Force GPU usage. If None, auto-detect GPU availability
        """
        # Auto-detect GPU if not specified
        if use_gpu is None:
            use_gpu = torch.cuda.is_available()
        
        self.use_gpu = use_gpu
        self.languages = languages
        
        # Initialize EasyOCR reader
        # gpu=True will use GPU if available, gpu=False will use CPU
        self.reader = easyocr.Reader(
            languages,
            gpu=use_gpu,
            verbose=False
        )
        
        print(f"OCR Service initialized with languages: {languages}")
        print(f"GPU support: {'Enabled' if use_gpu else 'Disabled (CPU mode)'}")
    
    def extract_text_with_boxes(self, image: Image.Image) -> Tuple[str, List[Dict]]:
        """
        Extract text and bounding boxes from image
        
        Args:
            image: PIL Image object
            
        Returns:
            Tuple of (full_text, list_of_boxes)
            Each box contains: text, x, y, width, height, confidence
        """
        # Convert PIL Image to numpy array
        img_array = np.array(image)
        
        # Perform OCR with detailed output
        # Returns list of (bbox, text, confidence)
        results = self.reader.readtext(img_array)
        
        # Process results
        full_text_lines = []
        boxes = []
        
        for detection in results:
            bbox, text, confidence = detection
            
            # bbox is in format: [[x1, y1], [x2, y2], [x3, y3], [x4, y4]]
            # Get top-left and bottom-right coordinates
            x_coords = [point[0] for point in bbox]
            y_coords = [point[1] for point in bbox]
            
            x_min = int(min(x_coords))
            y_min = int(min(y_coords))
            x_max = int(max(x_coords))
            y_max = int(max(y_coords))
            
            width = x_max - x_min
            height = y_max - y_min
            
            # Add to full text
            full_text_lines.append(text)
            
            # Create box object
            box = {
                "text": text,
                "x": x_min,
                "y": y_min,
                "width": width,
                "height": height,
                "confidence": float(confidence)
            }
            boxes.append(box)
        
        # Combine all text lines with newlines
        full_text = '\n'.join(full_text_lines)
        
        return full_text, boxes
    
    def extract_text(self, image: Image.Image) -> str:
        """
        Extract only text from image (without bounding boxes)
        
        Args:
            image: PIL Image object
            
        Returns:
            Extracted text as string
        """
        # Convert PIL Image to numpy array
        img_array = np.array(image)
        
        # Perform OCR
        results = self.reader.readtext(img_array, detail=0)
        
        # Combine all text
        full_text = '\n'.join(results)
        
        return full_text
    
    def detect_and_extract(
        self, 
        image: Image.Image, 
        detect_languages: bool = False
    ) -> Dict:
        """
        Comprehensive text extraction with optional language detection
        
        Args:
            image: PIL Image object
            detect_languages: Whether to attempt language detection
            
        Returns:
            Dictionary with text, boxes, and metadata
        """
        # Extract text with boxes
        full_text, boxes = self.extract_text_with_boxes(image)
        
        result = {
            "text": full_text,
            "boxes": boxes,
            "total_detections": len(boxes),
            "languages_used": self.languages,
            "gpu_used": self.use_gpu
        }
        
        return result


# Singleton instance
_ocr_service = None


def get_ocr_service() -> OCRService:
    """
    Get or create OCR service singleton instance
    This ensures we only load the model once
    
    Returns:
        OCRService instance
    """
    global _ocr_service
    
    if _ocr_service is None:
        # Initialize with English and Indonesian support
        _ocr_service = OCRService(languages=['en', 'id'])
    
    return _ocr_service
