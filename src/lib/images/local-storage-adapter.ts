import type { ImageStorageAdapter, ImageUploadOptions, ImageUploadResult } from "./types";
import { processImageFile } from "./process-file";

/**
 * Stores images as compressed data URLs in platform state / localStorage.
 * Swap for FirebaseImageStorageAdapter when cloud storage is enabled.
 */
export class LocalImageStorageAdapter implements ImageStorageAdapter {
  async upload(
    file: File,
    options?: ImageUploadOptions
  ): Promise<ImageUploadResult> {
    const url = await processImageFile(file, {
      maxWidth: options?.maxWidth ?? 1200,
      quality: options?.quality ?? 0.82,
    });
    return { url, source: "local" };
  }
}
