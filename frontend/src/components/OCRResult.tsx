/**
 * OCR Result Display Component
 * Shows extracted text and processing time
 */

import { OCRResponse } from '@/types/ocr';

interface OCRResultProps {
  result: OCRResponse;
}

export default function OCRResult({ result }: OCRResultProps) {
  const hasText = result.text && result.text.trim().length > 0;

  return (
    <div className="space-y-4">
      {/* Processing Time Badge */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Extracted Text</h3>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="font-mono">
            {result.processing_time_ms.toFixed(2)}ms
          </span>
        </div>
      </div>

      {/* Extracted Text Display */}
      {hasText ? (
        <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
          <div className="prose max-w-none">
            <pre className="whitespace-pre-wrap font-sans text-gray-900 text-base leading-relaxed">
              {result.text}
            </pre>
          </div>

          {/* Word Count */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>
                {result.text.trim().split(/\s+/).length} words
              </span>
              <span>
                {result.text.length} characters
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6 text-center">
          <svg
            className="w-12 h-12 mx-auto text-yellow-600 mb-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <p className="text-yellow-800 font-medium">No text detected</p>
          <p className="text-yellow-700 text-sm mt-1">
            The image may not contain readable text
          </p>
        </div>
      )}

      {/* Bounding Boxes Info (if available) */}
      {result.boxes && result.boxes.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 text-blue-900">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
              />
            </svg>
            <span className="text-sm font-medium">
              Detected {result.total_detections || result.boxes.length} text region
              {(result.total_detections || result.boxes.length) !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      )}

      {/* Copy to Clipboard Button */}
      {hasText && (
        <button
          type="button"
          onClick={() => {
            navigator.clipboard.writeText(result.text);
            // You could add a toast notification here
            alert('Text copied to clipboard!');
          }}
          className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
          <span>Copy to Clipboard</span>
        </button>
      )}
    </div>
  );
}
