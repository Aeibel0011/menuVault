"use client";

import { SafeImage } from "@/components/ui/safe-image";
import { motion } from "framer-motion";
import { Star, MapPin, Clock, Phone } from "lucide-react";
import type { RestaurantBranding } from "@/types";
import { EASE, DURATION } from "@/constants/animations";

interface MenuHeroProps {
  branding: RestaurantBranding;
}

export function MenuHero({ branding }: MenuHeroProps) {
  return (
    <section className="relative min-h-[70vh] overflow-hidden">
      <div className="absolute inset-0">
        <SafeImage
          src={branding.coverImage}
          alt={branding.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-[#0a0a0f]" />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-transparent to-violet-500/10" />
      </div>

      <div className="relative z-10 flex min-h-[70vh] flex-col justify-end px-5 pb-10 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.cinematic, ease: EASE.premium }}
        >
          <div className="mb-4 flex items-center gap-2">
            <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium tracking-wider text-amber-400 uppercase">
              {branding.cuisine}
            </span>
            <div className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 backdrop-blur-sm">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span className="text-sm font-semibold text-white">
                {branding.rating}
              </span>
              <span className="text-xs text-zinc-400">
                ({branding.reviewCount.toLocaleString()})
              </span>
            </div>
          </div>

          <h1 className="font-display text-5xl font-bold tracking-tight text-white md:text-6xl">
            {branding.name}
          </h1>
          <p className="mt-2 text-lg text-zinc-300">{branding.tagline}</p>

          <div className="mt-6 flex flex-col gap-2 text-sm text-zinc-400">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-amber-500/80" />
              <span>{branding.address}</span>
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-500/80" />
                <span>{branding.hours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-amber-500/80" />
                <span>{branding.phone}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0a0f] to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      />
    </section>
  );
}
