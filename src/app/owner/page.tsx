"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  UtensilsCrossed,
  QrCode,
  MessageCircle,
  ExternalLink,
  TrendingUp,
} from "lucide-react";
import { OwnerHeader } from "@/components/owner/owner-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useOwnerMenu } from "@/hooks/use-owner-menu";
import { ROUTES } from "@/constants/routes";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";

export default function OwnerHomePage() {
  const { restaurant, items } = useOwnerMenu();

  if (!restaurant) {
    return (
      <p className="text-zinc-500">
        No restaurant assigned. Select one in Admin → Demo Control.
      </p>
    );
  }

  const visible = items.filter((i) => !i.hidden).length;
  const soldOut = items.filter((i) => i.soldOut).length;

  const quickActions = [
    {
      href: ROUTES.owner.menu,
      icon: UtensilsCrossed,
      label: "Manage Menu",
      desc: "Prices & availability",
      color: "from-emerald-500/20 to-teal-500/10 text-emerald-400",
    },
    {
      href: ROUTES.owner.qr,
      icon: QrCode,
      label: "View QR Code",
      desc: "Download & share",
      color: "from-violet-500/20 to-purple-500/10 text-violet-400",
    },
    {
      href: ROUTES.owner.support,
      icon: MessageCircle,
      label: "Get Support",
      desc: "WhatsApp help",
      color: "from-[#25D366]/20 to-[#25D366]/5 text-[#25D366]",
    },
  ];

  return (
    <div>
      <OwnerHeader
        branding={restaurant.branding}
        subtitle="Quick actions for your menu"
      />

      <StaggerContainer className="mb-8 grid grid-cols-2 gap-3">
        <StaggerItem>
          <Card glass>
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-white">{visible}</p>
              <p className="text-xs text-zinc-500">Active Items</p>
            </CardContent>
          </Card>
        </StaggerItem>
        <StaggerItem>
          <Card glass>
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-amber-400">{soldOut}</p>
              <p className="text-xs text-zinc-500">Sold Out</p>
            </CardContent>
          </Card>
        </StaggerItem>
      </StaggerContainer>

      <div className="space-y-3">
        {quickActions.map((action, i) => {
          const Icon = action.icon;
          return (
            <motion.div
              key={action.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={action.href}>
                <Card className="border-zinc-800 transition-all hover:border-emerald-500/30 active:scale-[0.99]">
                  <CardContent className="flex items-center gap-4 p-5">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${action.color}`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-white">{action.label}</p>
                      <p className="text-sm text-zinc-500">{action.desc}</p>
                    </div>
                    <TrendingUp className="h-5 w-5 text-zinc-600" />
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <Link
        href={ROUTES.menu(restaurant.slug)}
        target="_blank"
        className="mt-8 block"
      >
        <Button variant="secondary" size="lg" className="w-full">
          <ExternalLink className="h-4 w-4" />
          Preview Customer Menu
        </Button>
      </Link>
    </div>
  );
}
