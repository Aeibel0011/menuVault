"use client";

import { PlatformProvider } from "@/providers/platform-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <PlatformProvider>{children}</PlatformProvider>;
}
