import type { ImageStorageAdapter, ImageUploadOptions, ImageUploadResult } from "./types";
import { isFirebaseConfigured } from "@/lib/firebase";
import { uploadImage } from "@/lib/firebase/storage";

/**
 * Firebase Storage adapter — enable when NEXT_PUBLIC_FIREBASE_* env vars are set.
 * Falls back is handled at the service layer via LocalImageStorageAdapter.
 */
export class FirebaseImageStorageAdapter implements ImageStorageAdapter {
  async upload(
    file: File,
    options?: ImageUploadOptions
  ): Promise<ImageUploadResult> {
    if (!isFirebaseConfigured()) {
      throw new Error("Firebase Storage is not configured.");
    }
    const path =
      options?.storagePath ??
      `uploads/${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
    const url = await uploadImage(path, file);
    if (!url) {
      throw new Error("Upload failed.");
    }
    return { url, source: "firebase" };
  }
}
