"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QrCode, CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FloatingGradient } from "@/components/animations/floating-gradient";
import { EASE, DURATION } from "@/constants/animations";

interface QrScanExperienceProps {
  restaurantName: string;
  menuUrl: string;
}

export function QrScanExperience({
  restaurantName,
  menuUrl,
}: QrScanExperienceProps) {
  const [phase, setPhase] = useState<"scanning" | "success">("scanning");

  useEffect(() => {
    const timer = setTimeout(() => setPhase("success"), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0a0a0f] px-6">
      <FloatingGradient
        className="left-1/4 top-1/4 h-64 w-64"
        color="amber"
      />
      <FloatingGradient
        className="right-1/4 bottom-1/4 h-48 w-48"
        color="violet"
      />

      <AnimatePresence mode="wait">
        {phase === "scanning" ? (
          <motion.div
            key="scan"
            className="flex flex-col items-center text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: DURATION.normal, ease: EASE.premium }}
          >
            <motion.div
              className="relative mb-8 flex h-48 w-48 items-center justify-center rounded-3xl border-2 border-amber-500/50 bg-white/5 backdrop-blur-xl"
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(245, 158, 11, 0.4)",
                  "0 0 0 20px rgba(245, 158, 11, 0)",
                ],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <QrCode className="h-24 w-24 text-amber-400" />
              <motion.div
                className="absolute inset-x-4 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                animate={{ top: ["10%", "90%", "10%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
            <h1 className="font-display text-2xl font-bold text-white">
              Scanning QR Code...
            </h1>
            <p className="mt-2 text-zinc-400">Connecting to {restaurantName}</p>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            className="flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.slow, ease: EASE.premium }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <CheckCircle2 className="mb-6 h-20 w-20 text-emerald-400" />
            </motion.div>
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-400" />
              <h1 className="font-display text-3xl font-bold text-white">
                Welcome!
              </h1>
            </div>
            <p className="max-w-sm text-zinc-400">
              You&apos;re now viewing the digital menu for{" "}
              <span className="text-amber-400">{restaurantName}</span>
            </p>
            <Link href={menuUrl} className="mt-8 w-full max-w-xs">
              <Button size="lg" className="w-full">
                Explore Menu
              </Button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
