import type { PlatformState } from "@/types";

export const PLATFORM_STORAGE_KEY = "menuvault-platform-v1";

export function loadPlatformState(): PlatformState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(PLATFORM_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PlatformState;
  } catch {
    return null;
  }
}

export function savePlatformState(state: PlatformState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PLATFORM_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // quota or private mode
  }
}

export function clearPlatformState(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(PLATFORM_STORAGE_KEY);
}
