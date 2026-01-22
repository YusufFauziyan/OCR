/**
 * Server Actions for OCR functionality
 * These run on the server and are called from client components
 */

"use server";

import { performOCR } from "@/lib/api";
import { validateFile } from "@/lib/validation";
import { OCRFormState } from "@/types/ocr";

/**
 * Server Action to process OCR from uploaded image
 */
export async function processOCRAction(
  prevState: OCRFormState | null,
  formData: FormData,
): Promise<OCRFormState> {
  try {
    // Extract file from form data
    const file = formData.get("image") as File;

    // Validate file on server side
    const validation = validateFile(file);
    if (!validation.valid) {
      return {
        success: false,
        error: validation.error,
      };
    }

    // Call OCR API
    let formDataBody = new FormData();
    formDataBody.append("file", file);
    const ocrResult = await performOCR(formDataBody);

    // Return success state
    return {
      success: true,
      message: "Text extracted successfully",
      data: ocrResult,
    };
  } catch (error) {
    // Log detailed error information for debugging
    console.error("OCR processing error:", error);

    if (error instanceof Error) {
      console.error("Error message:", error.message);
      console.error("Error stack:", error.stack);
    }

    // Return error state with user-friendly message
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to process image. Please try again.",
    };
  }
}
