import type { ImageStorageAdapter, ImageUploadOptions, ImageUploadResult } from "./types";
import { LocalImageStorageAdapter } from "./local-storage-adapter";
import { FirebaseImageStorageAdapter } from "./firebase-storage-adapter";
import { isFirebaseConfigured } from "@/lib/firebase";

let adapter: ImageStorageAdapter | null = null;

export function getImageStorageAdapter(): ImageStorageAdapter {
  if (!adapter) {
    adapter = isFirebaseConfigured()
      ? new FirebaseImageStorageAdapter()
      : new LocalImageStorageAdapter();
  }
  return adapter;
}

/** Use this from UI — automatically picks local or Firebase when ready */
export async function uploadImageFile(
  file: File,
  options?: ImageUploadOptions
): Promise<ImageUploadResult> {
  try {
    return await getImageStorageAdapter().upload(file, options);
  } catch {
    // Fallback to local if Firebase fails during transition
    if (isFirebaseConfigured()) {
      return new LocalImageStorageAdapter().upload(file, options);
    }
    throw new Error("Image upload failed.");
  }
}

export function setImageStorageAdapter(custom: ImageStorageAdapter) {
  adapter = custom;
}
