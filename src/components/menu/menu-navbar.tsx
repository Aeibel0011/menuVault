"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, QrCode } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { RestaurantBranding } from "@/types";

interface MenuNavbarProps {
  branding: RestaurantBranding;
  onSearchClick?: () => void;
  slug: string;
}

export function MenuNavbar({ branding, onSearchClick, slug }: MenuNavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 px-4 py-3 transition-all duration-300",
        scrolled
          ? "border-b border-white/5 bg-[#0a0a0f]/95 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-lg items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-sm font-bold text-black">
            {branding.name.charAt(0)}
          </div>
          <span className="font-display text-sm font-semibold text-white">
            {branding.name}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onSearchClick}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Search menu"
          >
            <Search className="h-4 w-4" />
          </button>
          <Link
            href={`/menu/${slug}/scan`}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 transition-colors hover:bg-amber-500/30"
            aria-label="QR scan experience"
          >
            <QrCode className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
