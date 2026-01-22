# OCR API - Professional Text Extraction Service

A professional OCR (Optical Character Recognition) API built with FastAPI and EasyOCR. This service provides high-accuracy text extraction with bounding box detection, automatic language detection, and GPU acceleration support.

## 🌟 Features

- **Text Extraction**: Extract text from images with high accuracy
- **Bounding Box Detection**: Get coordinates for each detected text segment
- **Multi-Language Support**: Auto-detect and process English and Indonesian text
- **GPU Acceleration**: Automatic GPU detection with fallback to CPU
- **Image Preprocessing**: Advanced image enhancement for better OCR results
- **RESTful API**: Clean and well-documented API endpoints
- **File Validation**: Secure file upload with type and size validation
- **Performance Metrics**: Returns processing time for each request

## 🛠️ Tech Stack

- **Framework**: FastAPI 0.109.0
- **Server**: Uvicorn (ASGI server)
- **OCR Engine**: EasyOCR 1.7.1
- **Image Processing**:
  - OpenCV 4.9.0
  - Pillow 10.2.0
  - NumPy 1.26.3
- **Deep Learning**:
  - PyTorch 2.1.2
  - TorchVision 0.16.2
- **Language**: Python 3.10+

## 📁 Project Structure

```
ai-service/
├── app/
│   ├── __init__.py              # App package initializer
│   ├── main.py                  # FastAPI application entry point
│   ├── ocr.py                   # OCR endpoint handlers
│   ├── services/
│   │   ├── __init__.py          # Services package initializer
│   │   └── ocr_service.py       # EasyOCR service implementation
│   └── utils/
│       ├── __init__.py          # Utils package initializer
│       └── image_preprocess.py  # Image preprocessing utilities
│
├── requirements.txt             # Python dependencies
└── README.md                    # Documentation (this file)
```

## 🚀 Installation & Setup

### Prerequisites

- Python 3.10 or higher
- pip package manager
- (Optional) NVIDIA GPU with CUDA support for faster processing

### Step 1: Clone the Repository

```bash
cd /Users/yusuffauziyan/project/portofolio/ai-ocr/ai-service
```

### Step 2: Create Virtual Environment

```bash
# Create virtual environment
python3 -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate

# On Windows:
# venv\Scripts\activate
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

**Note**: The first time you run the application, EasyOCR will automatically download the required language models (~100MB for English and Indonesian).

### Step 4: Run the Application

```bash
# Development mode with auto-reload
uvicorn app.main:app --reload

# Production mode
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

The API will be available at: `http://localhost:8000`

## 📖 API Documentation

### Interactive Documentation

Once the server is running, you can access:

- **Swagger UI**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **ReDoc**: [http://localhost:8000/redoc](http://localhost:8000/redoc)

### Endpoints

#### 1. Health Check

**GET** `/`

Check if the API is running.

**Response:**

```json
{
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
```

#### 2. OCR with Bounding Boxes

**POST** `/api/ocr`

Extract text with bounding box coordinates for each detected text segment.

**Request:**

- Content-Type: `multipart/form-data`
- Body: `file` (image file - jpg, jpeg, png)

**Response:**

```json
{
  "success": true,
  "text": "Hello World\nThis is a test",
  "boxes": [
    {
      "text": "Hello World",
      "x": 45,
      "y": 120,
      "width": 250,
      "height": 35,
      "confidence": 0.9876
    },
    {
      "text": "This is a test",
      "x": 45,
      "y": 180,
      "width": 280,
      "height": 32,
      "confidence": 0.9654
    }
  ],
  "processing_time_ms": 234.56,
  "total_detections": 2
}
```

#### 3. Simple OCR (Text Only)

**POST** `/api/ocr/simple`

Extract text only without bounding boxes (faster processing).

**Request:**

- Content-Type: `multipart/form-data`
- Body: `file` (image file - jpg, jpeg, png)

**Response:**

```json
{
  "success": true,
  "text": "Hello World\nThis is a test",
  "processing_time_ms": 187.32
}
```

### Error Responses

#### 400 Bad Request

```json
{
  "detail": "Invalid file type. Allowed types: jpg, jpeg, png"
}
```

#### 500 Internal Server Error

```json
{
  "detail": "OCR processing failed: [error details]"
}
```

## 💡 Usage Examples

### Using cURL

```bash
# OCR with bounding boxes
curl -X POST "http://localhost:8000/api/ocr" \
  -H "accept: application/json" \
  -H "Content-Type: multipart/form-data" \
  -F "file=@/path/to/your/image.jpg"

# Simple OCR (text only)
curl -X POST "http://localhost:8000/api/ocr/simple" \
  -H "accept: application/json" \
  -H "Content-Type: multipart/form-data" \
  -F "file=@/path/to/your/image.jpg"
```

### Using Python Requests

```python
import requests

# OCR with bounding boxes
url = "http://localhost:8000/api/ocr"
files = {"file": open("image.jpg", "rb")}
response = requests.post(url, files=files)
result = response.json()

print(f"Extracted text: {result['text']}")
print(f"Total detections: {result['total_detections']}")
print(f"Processing time: {result['processing_time_ms']}ms")

for box in result['boxes']:
    print(f"Text: '{box['text']}' at ({box['x']}, {box['y']})")
```

### Using JavaScript (Fetch API)

```javascript
const formData = new FormData();
formData.append("file", fileInput.files[0]);

fetch("http://localhost:8000/api/ocr", {
  method: "POST",
  body: formData,
})
  .then((response) => response.json())
  .then((data) => {
    console.log("Extracted text:", data.text);
    console.log("Bounding boxes:", data.boxes);
    console.log("Processing time:", data.processing_time_ms, "ms");
  })
  .catch((error) => console.error("Error:", error));
```

## 🎯 Image Preprocessing

The API automatically applies several preprocessing techniques to improve OCR accuracy:

1. **Grayscale Conversion**: Converts color images to grayscale
2. **Gaussian Blur**: Reduces noise using a 5x5 kernel
3. **Adaptive Thresholding**: Enhances text contrast
4. **Image Resizing**: Automatically resizes large images (max 2000x2000px)
5. **Format Normalization**: Converts all images to RGB format

## ⚡ Performance Considerations

### GPU Acceleration

The API automatically detects and uses GPU if available:

- **With GPU**: ~200-500ms per image
- **CPU Only**: ~1-3 seconds per image

To check GPU status, look at the console output when starting the server:

```
OCR Service initialized with languages: ['en', 'id']
GPU support: Enabled
```

### File Size Limits

- Maximum file size: 10MB
- Recommended image size: 800x600 to 2000x2000 pixels

## 🔧 Configuration

### Supported Languages

By default, the API supports English and Indonesian. To add more languages, modify `app/services/ocr_service.py`:

```python
# Current configuration
_ocr_service = OCRService(languages=['en', 'id'])

# Example: Add more languages
_ocr_service = OCRService(languages=['en', 'id', 'zh', 'ja'])
```

Available language codes: `en`, `id`, `zh`, `ja`, `ko`, `th`, `ar`, `fr`, `de`, `es`, `pt`, etc.

### File Upload Limits

Modify `MAX_FILE_SIZE` in `app/ocr.py`:

```python
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB
```

### Allowed File Types

Modify `ALLOWED_EXTENSIONS` in `app/ocr.py`:

```python
ALLOWED_EXTENSIONS = {'jpg', 'jpeg', 'png', 'bmp', 'tiff'}
```

## 🐛 Troubleshooting

### Issue: "CUDA not available" warning

**Solution**: This is normal if you don't have an NVIDIA GPU. The API will automatically use CPU mode.

### Issue: First request is very slow

**Solution**: The first request loads the OCR models into memory. Subsequent requests will be much faster.

### Issue: "No module named 'torch'"

**Solution**: Make sure PyTorch is installed correctly:

```bash
pip install torch torchvision
```

### Issue: Out of memory error

**Solution**:

- Use the `/api/ocr/simple` endpoint for faster, memory-efficient processing
- Reduce image size before uploading
- Use CPU mode if GPU memory is limited

## 🚀 Future Improvements

- [ ] **Batch Processing**: Process multiple images in a single request
- [ ] **PDF Support**: Extract text from PDF documents
- [ ] **Language Auto-Detection**: Automatically detect document language
- [ ] **Table Detection**: Recognize and extract tabular data
- [ ] **Handwriting Recognition**: Support for handwritten text
- [ ] **Document Layout Analysis**: Preserve document structure
- [ ] **Text Translation**: Translate extracted text to other languages
- [ ] **Database Integration**: Store OCR results for later retrieval
- [ ] **Webhook Support**: Async processing with callback notifications
- [ ] **Docker Containerization**: Easy deployment with Docker
- [ ] **Result Caching**: Cache results for identical images
- [ ] **Rate Limiting**: API rate limiting for production use

## 📝 Development

### Code Quality

All code follows these principles:

- **Clean Code**: Clear function names and separation of concerns
- **Type Hints**: Full type annotations for better IDE support
- **Documentation**: Comprehensive docstrings for all functions
- **Error Handling**: Proper exception handling with meaningful messages
- **Comments**: All comments in English

### Testing

```bash
# Run the application
uvicorn app.main:app --reload

# Test with sample image
curl -X POST "http://localhost:8000/api/ocr" \
  -F "file=@test_image.jpg"
```

## 📄 License

This project is created for portfolio purposes.

## 👨‍💻 Author

Built with ❤️ by a Senior Python AI Engineer

## 🙏 Acknowledgments

- **EasyOCR**: Excellent OCR library with multi-language support
- **FastAPI**: Modern, fast web framework for building APIs
- **PyTorch**: Deep learning framework powering EasyOCR
- **OpenCV**: Powerful image processing library

---

**Note**: This is a portfolio project demonstrating professional API development practices with modern Python tools.
