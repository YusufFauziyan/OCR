"""
FastAPI OCR Application
Professional OCR API with EasyOCR, bounding box detection, and GPU support
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.ocr import router as ocr_router
from app.services.ocr_service import get_ocr_service


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application lifespan manager
    Initialize OCR service on startup
    """
    # Startup: Load OCR model
    print("Initializing OCR service...")
    get_ocr_service()
    print("OCR service ready!")
    
    yield
    
    # Shutdown: Cleanup if needed
    print("Shutting down...")


# Initialize FastAPI app
app = FastAPI(
    title="OCR API",
    description="Professional OCR API using EasyOCR with bounding box detection",
    version="1.0.0",
    lifespan=lifespan
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify actual origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(ocr_router, prefix="/api", tags=["OCR"])


@app.get("/")
async def root():
    """
    Root endpoint - API health check
    """
    return {
        "message": "OCR API is running",
        "version": "1.0.0",
        "status": "healthy",
        "endpoints": {
            "ocr_with_boxes": "/api/ocr",
            "ocr_simple": "/api/ocr/simple",
            "health": "/health",
            "docs": "/docs"
        }
    }


@app.get("/health")
async def health_check():
    """
    Health check endpoint
    """
    return {
        "status": "healthy",
        "service": "OCR API"
    }
