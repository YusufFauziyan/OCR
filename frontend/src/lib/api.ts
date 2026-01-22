/**
 * API Client for OCR Backend
 * Server-side API calls to the OCR service
 */

import { OCRResponse, OCRErrorResponse } from "@/types/ocr";

const API_BASE_URL = process.env.OCR_API_URL || "http://localhost:8000";

/**
 * Call OCR API with image file
 * This runs on the server only
 */
export async function performOCR(formData: FormData): Promise<OCRResponse> {
  console.log(formData);

  try {
    const response = await fetch(`${API_BASE_URL}/api/ocr`, {
      method: "POST",
      body: formData,
      // Don't set Content-Type header - browser will set it with boundary for multipart
    });

    if (!response.ok) {
      // Try to parse error response from FastAPI
      let errorMessage = "OCR request failed";
      try {
        const errorData = await response.json();

        // FastAPI returns errors in the 'detail' field
        if (errorData && typeof errorData.detail === "string") {
          errorMessage = errorData.detail;
        } else if (errorData && typeof errorData.detail === "object") {
          // Handle complex detail objects (e.g., validation errors)
          errorMessage = JSON.stringify(errorData.detail);
        } else if (errorData && errorData.message) {
          errorMessage = errorData.message;
        }
      } catch (parseError) {
        // If JSON parsing fails, use HTTP status
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }

    const data: OCRResponse = await response.json();
    return data;
  } catch (error) {
    // Re-throw known errors
    if (error instanceof Error) {
      throw error;
    }

    // Handle unknown error types
    console.error("Unknown error type:", error);
    throw new Error("Failed to connect to OCR service");
  }
}

/**
 * Health check for OCR API
 */
export async function checkAPIHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: "GET",
    });
    return response.ok;
  } catch {
    return false;
  }
}
