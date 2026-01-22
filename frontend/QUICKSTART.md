# Quick Start Guide - OCR Frontend

## 🚀 Installation (3 Steps)

### 1. Navigate to Frontend Directory

```bash
cd /Users/yusuffauziyan/project/portofolio/ai-ocr/frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

**Access the app:** http://localhost:3000

---

## 📋 Prerequisites

Before starting the frontend, make sure the backend API is running:

```bash
# In a separate terminal
cd /Users/yusuffauziyan/project/portofolio/ai-ocr/ai-service
source venv/bin/activate
uvicorn app.main:app --reload
```

Backend should be running at: http://localhost:8000

---

## 🎯 How to Use

1. **Open App**: http://localhost:3000
2. **Select Image**: Click file input or drag & drop
3. **Preview**: Image preview appears automatically
4. **Extract Text**: Click "Extract Text" button
5. **View Results**: See extracted text, processing time, and word count
6. **Copy Text**: Click "Copy to Clipboard"
7. **Process Another**: Click "Process Another Image"

---

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── page.tsx        # Home page
│   │   ├── layout.tsx      # Root layout
│   │   ├── actions.ts      # Server Actions
│   │   └── globals.css     # Global styles
│   │
│   ├── components/         # React components
│   │   ├── ImageUploadForm.tsx
│   │   ├── OCRResult.tsx
│   │   └── Loading.tsx
│   │
│   ├── lib/                # Utilities
│   │   ├── api.ts          # API client
│   │   └── validation.ts   # File validation
│   │
│   └── types/              # TypeScript types
│       └── ocr.ts
│
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── tailwind.config.js      # Tailwind config
├── next.config.js          # Next.js config
└── .env.local              # Environment vars
```

---

## ⚙️ Configuration

### Environment Variables

Edit `.env.local`:

```env
OCR_API_URL=http://localhost:8000
```

For production, change to your deployed API URL.

---

## 🎨 Features

✅ **Server-Side Rendering**: Fast initial load  
✅ **Server Actions**: Secure form handling  
✅ **TypeScript**: Full type safety  
✅ **Image Preview**: See before processing  
✅ **File Validation**: Client & server checks  
✅ **Processing Time**: Real-time metrics  
✅ **Copy to Clipboard**: One-click copy  
✅ **Responsive Design**: Mobile-friendly  
✅ **Error Handling**: User-friendly messages

---

## 📝 Available Scripts

```bash
# Development mode
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type check
npm run type-check
```

---

## 🐛 Troubleshooting

### "Cannot connect to API"

**Solution**: Make sure backend is running on port 8000

### "Module not found"

**Solution**: Run `npm install` again

### Port 3000 already in use

**Solution**: Use a different port:

```bash
npm run dev -- -p 3001
```

---

## 📚 Documentation

- Full documentation: [README.md](README.md)
- Backend setup: [../ai-service/README.md](../ai-service/README.md)

---

## 🎯 Next Steps

1. ✅ Install and run the app
2. ✅ Test with sample images
3. ✅ Customize UI (Tailwind classes)
4. ✅ Deploy to Vercel/Netlify
5. ✅ Add to your portfolio!

**Happy coding!** 🚀
