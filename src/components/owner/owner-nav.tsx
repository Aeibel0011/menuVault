"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UtensilsCrossed, QrCode, MessageCircle, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants/routes";

const links = [
  { href: ROUTES.owner.menu, label: "Menu", icon: UtensilsCrossed },
  { href: ROUTES.owner.qr, label: "QR Code", icon: QrCode },
  { href: ROUTES.owner.support, label: "Support", icon: MessageCircle },
];

export function OwnerNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-emerald-500/20 bg-zinc-950/95 px-2 py-2 backdrop-blur-xl safe-area-pb">
      <div className="mx-auto flex max-w-lg items-center justify-around">
        <Link
          href={ROUTES.owner.root}
          className={cn(
            "flex flex-col items-center gap-1 rounded-2xl px-4 py-2 transition-colors",
            pathname === ROUTES.owner.root
              ? "text-emerald-400"
              : "text-zinc-500"
          )}
        >
          <Home className="h-6 w-6" />
          <span className="text-xs font-medium">Home</span>
        </Link>
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-2xl px-4 py-2 transition-colors",
                active ? "text-emerald-400" : "text-zinc-500"
              )}
            >
              <Icon className="h-6 w-6" />
              <span className="text-xs font-medium">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
