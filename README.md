# OCR Application - Complete Project

This repository contains a full-stack OCR (Optical Character Recognition) application consisting of a FastAPI backend with EasyOCR and a Next.js frontend.

## 📁 Project Structure

```
ai-ocr/
├── ai-service/          # FastAPI Backend
│   ├── app/
│   │   ├── main.py
│   │   ├── ocr.py
│   │   ├── services/
│   │   └── utils/
│   ├── requirements.txt
│   └── README.md
│
├── frontend/            # Next.js Frontend
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── lib/
│   │   └── types/
│   ├── package.json
│   └── README.md
│
└── README.md           # This file
```

## 🚀 Quick Start

### Backend Setup

```bash
# Navigate to backend
cd ai-service

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run server
uvicorn app.main:app --reload
```

**Backend URL:** http://localhost:8000

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

**Frontend URL:** http://localhost:3000

## 📚 Documentation

- **Backend Documentation**: [ai-service/README.md](ai-service/README.md)
- **Frontend Documentation**: [frontend/README.md](frontend/README.md)
- **Backend Quick Start**: [ai-service/QUICKSTART.md](ai-service/QUICKSTART.md)
- **Frontend Quick Start**: [frontend/QUICKSTART.md](frontend/QUICKSTART.md)

## ✨ Features

### Backend (FastAPI + EasyOCR)

- ✅ Text extraction from images
- ✅ Bounding box detection
- ✅ Multi-language support (English, Indonesian)
- ✅ GPU acceleration
- ✅ Image preprocessing
- ✅ Professional API design

### Frontend (Next.js + TypeScript)

- ✅ Server-Side Rendering (SSR)
- ✅ Server Actions
- ✅ Image preview
- ✅ File validation
- ✅ Processing time display
- ✅ Enhanced copy to clipboard with visual feedback
- ✅ Text translation (10+ languages)
- ✅ Copy translated text
- ✅ Responsive design
- ✅ Real-time translation using Google Translate API

## 🛠️ Tech Stack

### Backend

- Python 3.10+
- FastAPI
- EasyOCR
- PyTorch
- OpenCV
- Pillow

### Frontend

- Next.js 14
- TypeScript
- Tailwind CSS
- React 18

## 📖 API Endpoints

### Backend API

**POST** `/api/ocr` - Extract text with bounding boxes  
**POST** `/api/ocr/simple` - Extract text only  
**GET** `/health` - Health check  
**GET** `/docs` - API documentation

## 🎯 Usage Example

1. Start both backend and frontend servers
2. Open http://localhost:3000
3. Upload an image (JPG, PNG)
4. View extracted text and processing time
5. Copy text to clipboard with visual feedback
6. Select target language and translate the extracted text
7. Copy translated text if needed

## 🚢 Deployment

### Backend

- Deploy to AWS, GCP, or Azure
- Use Docker for containerization
- Set environment variables

### Frontend

- Deploy to Vercel (recommended)
- Or Netlify, AWS Amplify
- Set `OCR_API_URL` environment variable

## 📄 License

This project is created for portfolio purposes.

## 👨‍💻 Author

Built with ❤️ for portfolio demonstration

---

**Note**: This is a complete, production-ready OCR application suitable for portfolio projects.
