# OCR Frontend - Next.js Application

A professional, server-side rendered OCR frontend application built with Next.js 14, TypeScript, and Tailwind CSS. This application provides a clean and intuitive interface for extracting text from images using the OCR API.

## 🌟 Features

- **Server-Side Rendering (SSR)**: Full SSR support using Next.js App Router
- **Server Actions**: Form submission handled via Next.js Server Actions
- **Image Upload**: Drag-and-drop or click to upload (JPG, PNG, JPEG)
- **Image Preview**: Preview images before processing (without breaking SSR)
- **File Validation**: Client and server-side validation for file size and type
- **Real-time Processing**: Live loading states during OCR processing
- **Processing Time Display**: Shows exact processing time for each request
- **Text Extraction**: Display extracted text with formatting
- **Word & Character Count**: Automatic counting of extracted content
- **Copy to Clipboard**: One-click copy functionality
- **Error Handling**: User-friendly error messages
- **Responsive Design**: Works perfectly on all screen sizes
- **Clean UI**: Minimal, professional design suitable for portfolios

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS 3.4+
- **Server Features**: Server Actions, Server Components
- **Client Features**: React Hooks, Form Actions
- **HTTP Client**: Fetch API
- **Font**: Inter (Google Fonts)

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Main home page (Server Component)
│   │   ├── layout.tsx         # Root layout with metadata
│   │   ├── globals.css        # Global styles and Tailwind
│   │   └── actions.ts         # Server Actions for OCR
│   │
│   ├── components/
│   │   ├── ImageUploadForm.tsx  # Upload form (Client Component)
│   │   ├── OCRResult.tsx        # Result display (Server Component)
│   │   └── Loading.tsx          # Loading state component
│   │
│   ├── lib/
│   │   ├── api.ts              # API client for backend
│   │   └── validation.ts       # File validation utilities
│   │
│   └── types/
│       └── ocr.ts              # TypeScript type definitions
│
├── public/                     # Static assets
├── .env.local                  # Environment variables
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Dependencies
└── README.md                   # This file
```

## 🚀 Installation & Setup

### Prerequisites

- Node.js 18.0.0 or higher
- npm, yarn, or pnpm
- OCR Backend API running on `http://localhost:8000`

### Step 1: Install Dependencies

```bash
cd /Users/yusuffauziyan/project/portofolio/ai-ocr/frontend

# Using npm
npm install

# Or using yarn
yarn install

# Or using pnpm
pnpm install
```

### Step 2: Configure Environment Variables

The `.env.local` file is already created. Verify or update the OCR API URL:

```env
OCR_API_URL=http://localhost:8000
```

For production, update this to your deployed OCR API URL.

### Step 3: Run Development Server

```bash
# Using npm
npm run dev

# Or using yarn
yarn dev

# Or using pnpm
pnpm dev
```

The application will be available at: **http://localhost:3000**

### Step 4: Build for Production

```bash
# Build
npm run build

# Start production server
npm start
```

## 📖 Usage

### 1. Upload an Image

- Click the file input or drag and drop an image
- Supported formats: JPG, JPEG, PNG
- Maximum file size: 10MB

### 2. Preview Before Processing

- Selected image will display a preview
- File name and size are shown
- Clear selection if needed

### 3. Extract Text

- Click "Extract Text" button
- Loading indicator appears during processing
- Processing typically takes 200ms - 3s depending on image size

### 4. View Results

- Extracted text is displayed in a formatted container
- Processing time is shown
- Word and character counts are displayed
- Copy text to clipboard with one click

### 5. Process Another Image

- Click "Process Another Image" to reset
- Upload a new image and repeat

## 🎨 UI Features

### Design Highlights

- **Modern Gradient Background**: Subtle blue-purple gradient
- **Glassmorphism Effects**: Frosted glass design elements
- **Smooth Animations**: Loading spinners and transitions
- **Responsive Layout**: Mobile-first design approach
- **Clear Typography**: Inter font for excellent readability
- **Intuitive Icons**: SVG icons for better UX
- **Status Indicators**: Color-coded success/error messages

### Component Breakdown

#### **ImageUploadForm** (Client Component)

- Handles file input and preview
- Client-side validation before submission
- Uses `useFormState` for server action integration
- Displays loading, error, and success states

#### **OCRResult** (Server Component)

- Displays extracted text
- Shows processing time badge
- Word and character count
- Copy to clipboard functionality
- No text detected warning

#### **Loading** (Server Component)

- Animated spinner
- Processing message
- Can be used anywhere in the app

## ⚙️ Configuration

### API Endpoint

Update in `.env.local`:

```env
OCR_API_URL=https://your-ocr-api.com
```

### File Upload Limits

Modify in `src/types/ocr.ts`:

```typescript
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
```

### Allowed File Types

Modify in `src/types/ocr.ts`:

```typescript
export const ALLOWED_FILE_TYPES = ["image/jpeg", "image/jpg", "image/png"];
```

## 🔧 Development

### TypeScript Strict Mode

The project uses TypeScript strict mode for maximum type safety:

```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

### Path Aliases

Use `@/` prefix for imports:

```typescript
import { OCRResponse } from "@/types/ocr";
import { validateFile } from "@/lib/validation";
```

### Server vs Client Components

- **Server Components**: Default for all components
- **Client Components**: Only for interactive components (marked with `'use client'`)

Current client components:

- `ImageUploadForm.tsx` (needs useState, useFormState)

### Running Type Check

```bash
npm run type-check
```

### Running Linter

```bash
npm run lint
```

## 📡 API Integration

### Backend Requirements

The frontend expects the OCR API to have the following endpoint:

**POST** `/api/ocr`

**Request:**

- Content-Type: `multipart/form-data`
- Body: `image` file field

**Response:**

```json
{
  "success": true,
  "text": "Extracted text content",
  "boxes": [
    {
      "text": "Text segment",
      "x": 10,
      "y": 20,
      "width": 120,
      "height": 32,
      "confidence": 0.98
    }
  ],
  "processing_time_ms": 234.56,
  "total_detections": 5
}
```

**Error Response:**

```json
{
  "detail": "Error message"
}
```

## 🐛 Error Handling

The application handles errors at multiple levels:

### 1. Client-Side Validation

- File type validation
- File size validation
- Immediate user feedback

### 2. Server-Side Validation

- Double-checks file validity
- Prevents invalid requests to API

### 3. API Error Handling

- Network errors
- API failures
- Timeout handling

### 4. User-Friendly Messages

- Clear error descriptions
- Actionable guidance
- Visual error indicators

## 🚢 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variable:
   - `OCR_API_URL`: Your production OCR API URL
4. Deploy

### Other Platforms

The application can be deployed to any platform supporting Next.js:

- **Netlify**: Add Next.js plugin
- **AWS Amplify**: Configure build settings
- **Docker**: Use official Next.js Dockerfile
- **Self-hosted**: Run `npm run build && npm start`

### Build Command

```bash
npm run build
```

### Start Command

```bash
npm start
```

## 🎯 Performance Considerations

- **Server-Side Rendering**: Fast first contentful paint
- **Code Splitting**: Automatic by Next.js
- **Image Optimization**: Client-side preview only
- **Lazy Loading**: Components loaded on demand
- **API Calls**: All OCR requests from server (not exposed to client)

## 🔒 Security

- **Server Actions**: CSRF protection built-in
- **File Validation**: Client and server validation
- **Environment Variables**: API URL not exposed to client
- **No Sensitive Data**: No API keys in frontend code

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

This is a portfolio project. Feel free to fork and customize for your needs.

## 📄 License

This project is created for portfolio purposes.

## 👨‍💻 Author

Built with ❤️ by a Senior Frontend Engineer

## 🙏 Acknowledgments

- **Next.js**: Amazing React framework
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type safety for JavaScript
- **Vercel**: Hosting and deployment platform

---

**Note**: This frontend application requires the OCR Backend API to be running. See the backend README for setup instructions.
