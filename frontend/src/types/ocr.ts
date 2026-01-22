/**
 * OCR API Response Types
 */

export interface OCRBox {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  confidence: number;
}

export interface OCRResponse {
  success: boolean;
  text: string;
  boxes?: OCRBox[];
  processing_time_ms: number;
  total_detections?: number;
}

export interface OCRErrorResponse {
  detail: string;
}

/**
 * Form State Types
 */

export interface OCRFormState {
  success: boolean;
  message?: string;
  data?: OCRResponse;
  error?: string;
}

/**
 * File Validation Types
 */

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

export const ALLOWED_FILE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
] as const;
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB in bytes
export type AllowedFileType = (typeof ALLOWED_FILE_TYPES)[number];
