/**
 * Image Upload Form Component
 * Client component for handling file upload with preview
 */

'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useState, useRef, ChangeEvent } from 'react';
import { processOCRAction } from '@/app/actions';
import { validateFile, formatFileSize } from '@/lib/validation';
import { OCRFormState } from '@/types/ocr';
import Loading from './Loading';
import OCRResult from './OCRResult';

/**
 * Submit Button Component
 * Uses useFormStatus to show loading state
 */
function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`
        w-full px-6 py-3 rounded-lg font-semibold text-white
        transition-all duration-200 flex items-center justify-center space-x-2
        ${
          pending
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
        }
      `}
    >
      {pending ? (
        <>
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          <span>Processing...</span>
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
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <span>Extract Text</span>
        </>
      )}
    </button>
  );
}

/**
 * Main Upload Form Component
 */
export default function ImageUploadForm() {
  const [state, formAction] = useFormState<OCRFormState, FormData>(
    processOCRAction,
    { success: false }
  );

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [clientError, setClientError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  console.log(state);

  /**
   * Handle file selection with client-side validation and preview
   */
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    // Clear previous state
    setClientError(null);
    setPreviewUrl(null);
    setSelectedFile(null);

    if (!file) return;

    // Validate file on client side
    const validation = validateFile(file);
    if (!validation.valid) {
      setClientError(validation.error || 'Invalid file');
      return;
    }

    // Set selected file
    setSelectedFile(file);

    // Create preview URL
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  /**
   * Clear form and reset state
   */
  const handleClear = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setClientError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Form */}
      <form action={formAction} className="space-y-6">
        {/* File Input Section */}
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-gray-700">
              Select Image
            </span>
            <div className="mt-2">
              <input
                ref={fileInputRef}
                type="file"
                name="image"
                accept="image/jpeg,image/jpg,image/png"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 file:cursor-pointer cursor-pointer border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <p className="mt-2 text-xs text-gray-500">
              Supported formats: JPG, JPEG, PNG (max 10MB)
            </p>
          </label>

          {/* Client-side Validation Error */}
          {clientError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
              <svg
                className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <p className="text-sm font-medium text-red-800">
                  Validation Error
                </p>
                <p className="text-sm text-red-700 mt-1">{clientError}</p>
              </div>
            </div>
          )}

          {/* Image Preview */}
          {previewUrl && selectedFile && (
            <div className="space-y-3">
              <div className="relative rounded-lg overflow-hidden border-2 border-gray-200 bg-gray-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-auto max-h-96 object-contain"
                />
              </div>
              
              {/* File Info */}
              <div className="flex items-center justify-between text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
                <span className="font-medium truncate flex-1">
                  {selectedFile.name}
                </span>
                <span className="ml-2 text-gray-500">
                  {formatFileSize(selectedFile.size)}
                </span>
              </div>

              {/* Clear Button */}
              <button
                type="button"
                onClick={handleClear}
                className="text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Clear Selection
              </button>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <SubmitButton />
      </form>

      {/* Server-side Error */}
      {state.error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
          <svg
            className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div>
            <p className="text-sm font-medium text-red-800">Processing Error</p>
            <p className="text-sm text-red-700 mt-1">{state.error}</p>
          </div>
        </div>
      )}

      {/* Success Result */}
      {state.success && state.data && (
        <div className="space-y-4">
          {/* Success Message */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start space-x-3">
            <svg
              className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <p className="text-sm font-medium text-green-800">Success!</p>
              <p className="text-sm text-green-700 mt-1">
                {state.message || 'Text extracted successfully'}
              </p>
            </div>
          </div>

          {/* OCR Result */}
          <OCRResult result={state.data} />

          {/* Process Another Image Button */}
          <button
            type="button"
            onClick={handleClear}
            className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
          >
            Process Another Image
          </button>
        </div>
      )}
    </div>
  );
}
