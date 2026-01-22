"""
OCR endpoint handlers
Handles image upload, validation, and OCR processing
"""
from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse
from PIL import Image
import io
import time
from typing import Dict

from app.services.ocr_service import get_ocr_service
from app.utils.image_preprocess import preprocess_image, resize_image


# Create router
router = APIRouter()


# Allowed image extensions
ALLOWED_EXTENSIONS = {'jpg', 'jpeg', 'png'}
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB


def validate_image_file(file: UploadFile) -> bool:
    """
    Validate uploaded file is an image with allowed extension
    
    Args:
        file: Uploaded file
        
    Returns:
        True if valid, raises HTTPException otherwise
    """
    # Check if file has extension
    if not file.filename:
        raise HTTPException(status_code=400, detail="No filename provided")
    
    # Get file extension
    file_ext = file.filename.split('.')[-1].lower()
    
    # Validate extension
    if file_ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type. Allowed types: {', '.join(ALLOWED_EXTENSIONS)}"
        )
    
    return True


@router.post("/ocr")
async def perform_ocr(
    file: UploadFile = File(..., description="Image file (jpg, png, jpeg)")
) -> Dict:
    """
    OCR endpoint - Extract text and bounding boxes from uploaded image
    
    Args:
        file: Uploaded image file
        
    Returns:
        JSON response with:
        - success: boolean
        - text: extracted text
        - boxes: list of bounding boxes with text
        - processing_time_ms: processing time in milliseconds
    """
    # Start timer
    start_time = time.time()
    
    try:
        # Validate file
        validate_image_file(file)
        
        # Read file content
        contents = await file.read()
        
        # Check file size
        if len(contents) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=400,
                detail=f"File too large. Maximum size: {MAX_FILE_SIZE / 1024 / 1024}MB"
            )
        
        # Convert to PIL Image
        try:
            image = Image.open(io.BytesIO(contents))
        except Exception as e:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid image file: {str(e)}"
            )
        
        # Convert to RGB if needed (e.g., for PNG with transparency)
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Resize if too large
        image = resize_image(image)
        
        # Get OCR service
        ocr_service = get_ocr_service()
        
        # Perform OCR with bounding boxes
        text, boxes = ocr_service.extract_text_with_boxes(image)
        
        # Calculate processing time
        processing_time = (time.time() - start_time) * 1000  # Convert to milliseconds
        
        # Build response
        response = {
            "success": True,
            "text": text,
            "boxes": boxes,
            "processing_time_ms": round(processing_time, 2),
            "total_detections": len(boxes)
        }
        
        return JSONResponse(content=response, status_code=200)
        
    except HTTPException:
        # Re-raise HTTP exceptions
        raise
    except Exception as e:
        # Handle unexpected errors
        raise HTTPException(
            status_code=500,
            detail=f"OCR processing failed: {str(e)}"
        )


@router.post("/ocr/simple")
async def perform_simple_ocr(
    file: UploadFile = File(..., description="Image file (jpg, png, jpeg)")
) -> Dict:
    """
    Simple OCR endpoint - Extract only text without bounding boxes
    Faster processing for cases where box coordinates are not needed
    
    Args:
        file: Uploaded image file
        
    Returns:
        JSON response with:
        - success: boolean
        - text: extracted text
        - processing_time_ms: processing time in milliseconds
    """
    # Start timer
    start_time = time.time()
    
    try:
        # Validate file
        validate_image_file(file)
        
        # Read file content
        contents = await file.read()
        
        # Check file size
        if len(contents) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=400,
                detail=f"File too large. Maximum size: {MAX_FILE_SIZE / 1024 / 1024}MB"
            )
        
        # Convert to PIL Image
        try:
            image = Image.open(io.BytesIO(contents))
        except Exception as e:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid image file: {str(e)}"
            )
        
        # Convert to RGB if needed
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Resize if too large
        image = resize_image(image)
        
        # Get OCR service
        ocr_service = get_ocr_service()
        
        # Perform OCR (text only)
        text = ocr_service.extract_text(image)
        
        # Calculate processing time
        processing_time = (time.time() - start_time) * 1000
        
        # Build response
        response = {
            "success": True,
            "text": text,
            "processing_time_ms": round(processing_time, 2)
        }
        
        return JSONResponse(content=response, status_code=200)
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"OCR processing failed: {str(e)}"
        )
