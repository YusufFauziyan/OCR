# Quick Start Guide

## Installation

1. **Create a virtual environment**:

   ```bash
   cd /Users/yusuffauziyan/project/portofolio/ai-ocr/ai-service
   python3 -m venv venv
   source venv/bin/activate
   ```

2. **Install dependencies**:

   ```bash
   pip install -r requirements.txt
   ```

3. **Run the server**:

   ```bash
   uvicorn app.main:app --reload
   ```

4. **Access the API**:
   - API: http://localhost:8000
   - Swagger Docs: http://localhost:8000/docs
   - ReDoc: http://localhost:8000/redoc

## Quick Test

```bash
# Test OCR with bounding boxes
curl -X POST "http://localhost:8000/api/ocr" \
  -F "file=@your-image.jpg"

# Test simple OCR (text only)
curl -X POST "http://localhost:8000/api/ocr/simple" \
  -F "file=@your-image.jpg"
```

## Project Structure

```
ai-service/
├── app/
│   ├── __init__.py              # Package initializer
│   ├── main.py                  # FastAPI app (entry point)
│   ├── ocr.py                   # OCR endpoints
│   ├── services/
│   │   ├── __init__.py
│   │   └── ocr_service.py       # EasyOCR service
│   └── utils/
│       ├── __init__.py
│       └── image_preprocess.py  # Image preprocessing
├── requirements.txt              # Dependencies
└── README.md                    # Full documentation
```

## Key Features

✅ **EasyOCR Integration** - High accuracy text extraction  
✅ **Bounding Boxes** - Get coordinates for each text segment  
✅ **Multi-Language** - English and Indonesian support  
✅ **GPU Acceleration** - Automatic GPU detection  
✅ **Image Preprocessing** - Grayscale, blur, adaptive threshold  
✅ **Professional API** - Clean endpoints with validation  
✅ **Performance Metrics** - Processing time tracking

## API Endpoints

| Endpoint          | Method | Description              |
| ----------------- | ------ | ------------------------ |
| `/`               | GET    | Health check             |
| `/api/ocr`        | POST   | OCR with bounding boxes  |
| `/api/ocr/simple` | POST   | OCR text only (faster)   |
| `/docs`           | GET    | Swagger UI documentation |

## Response Example

```json
{
  "success": true,
  "text": "Hello World",
  "boxes": [
    {
      "text": "Hello World",
      "x": 45,
      "y": 120,
      "width": 250,
      "height": 35,
      "confidence": 0.9876
    }
  ],
  "processing_time_ms": 234.56,
  "total_detections": 1
}
```

## Next Steps

1. Install dependencies and run the server
2. Test with sample images
3. Integrate with your application
4. Review the full README.md for advanced usage

For complete documentation, see [README.md](README.md)
