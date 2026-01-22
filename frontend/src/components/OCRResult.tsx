/**
 * OCR Result Display Component
 * Shows extracted text and processing time with copy and translate features
 */

'use client';

import { OCRResponse } from '@/types/ocr';
import { useState } from 'react';

interface OCRResultProps {
  result: OCRResponse;
}

export default function OCRResult({ result }: OCRResultProps) {
  const hasText = result.text && result.text.trim().length > 0;
  const [copied, setCopied] = useState(false);
  const [translating, setTranslating] = useState(false);
  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [targetLanguage, setTargetLanguage] = useState('id'); // Default to Indonesian

  // Handle copy to clipboard
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
      alert('Failed to copy text to clipboard');
    }
  };

  // Handle translation using Google Translate API
  const handleTranslate = async () => {
    setTranslating(true);
    try {
      const response = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLanguage}&dt=t&q=${encodeURIComponent(result.text)}`
      );
      const data = await response.json();
      
      // Extract translated text from response
      const translated = data[0].map((item: any[]) => item[0]).join('');
      setTranslatedText(translated);
    } catch (error) {
      console.error('Translation failed:', error);
      alert('Failed to translate text. Please try again.');
    } finally {
      setTranslating(false);
    }
  };

  // Handle copy translated text
  const handleCopyTranslated = async () => {
    if (!translatedText) return;
    try {
      await navigator.clipboard.writeText(translatedText);
      alert('Translated text copied to clipboard!');
    } catch (error) {
      console.error('Failed to copy:', error);
      alert('Failed to copy text to clipboard');
    }
  };

  const languages = [
    { code: 'id', name: 'Indonesian' },
    { code: 'en', name: 'English' },
    { code: 'ar', name: 'Arabic' },
    { code: 'zh-CN', name: 'Chinese (Simplified)' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'ru', name: 'Russian' },
  ];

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

      {/* Copy and Translation Controls */}
      {hasText && (
        <div className="space-y-3">
          {/* Copy Button */}
          <button
            type="button"
            onClick={handleCopy}
            className={`w-full px-4 py-3 font-medium rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 ${
              copied
                ? 'bg-green-100 text-green-700 border-2 border-green-300'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-900 border-2 border-gray-200'
            }`}
          >
            {copied ? (
              <>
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
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Copied!</span>
              </>
            ) : (
              <>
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
              </>
            )}
          </button>

          {/* Translation Section */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg p-4 space-y-3">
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
                  d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
                />
              </svg>
              <span className="font-semibold text-sm">Translate Text</span>
            </div>

            <div className="flex space-x-2">
              <select
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value)}
                className="flex-1 px-3 py-2 border-2 border-blue-200 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleTranslate}
                disabled={translating}
                className={`px-4 py-2 rounded-lg font-medium text-white transition-all duration-200 flex items-center space-x-2 ${
                  translating
                    ? 'bg-blue-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
                }`}
              >
                {translating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm">Translating...</span>
                  </>
                ) : (
                  <span className="text-sm">Translate</span>
                )}
              </button>
            </div>
          </div>

          {/* Translated Text Display */}
          {translatedText && (
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-lg p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-indigo-900">
                  Translated Text ({languages.find(l => l.code === targetLanguage)?.name})
                </h4>
                <button
                  type="button"
                  onClick={handleCopyTranslated}
                  className="text-indigo-700 hover:text-indigo-900 transition-colors"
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
                </button>
              </div>
              <div className="prose max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-indigo-900 text-base leading-relaxed">
                  {translatedText}
                </pre>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
