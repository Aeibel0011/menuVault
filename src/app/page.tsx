"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  QrCode,
  Sparkles,
  Smartphone,
  BarChart3,
  Palette,
  Headphones,
  ArrowRight,
  Check,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingGradient } from "@/components/animations/floating-gradient";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { APP_NAME, APP_TAGLINE } from "@/constants/app";
import { ROUTES, DEMO_SLUG } from "@/constants/routes";
import { EASE, DURATION } from "@/constants/animations";

const features = [
  {
    icon: QrCode,
    title: "Premium QR Menus",
    description:
      "Cinematic digital menus customers love. Glassmorphism UI, smooth animations, mobile-first.",
  },
  {
    icon: Palette,
    title: "Restaurant Branding",
    description:
      "Your brand, elevated. Custom colors, hero imagery, and typography that matches your identity.",
  },
  {
    icon: Smartphone,
    title: "Owner Dashboard",
    description:
      "Non-technical owners update prices, mark sold out, and hide items in seconds. No training needed.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description:
      "Track QR scans, popular dishes, and engagement. Enterprise-grade admin controls.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "WhatsApp support for menu updates, QR setup, and technical help. We've got your back.",
  },
  {
    icon: Sparkles,
    title: "Presentation Ready",
    description:
      "Impress restaurant owners during demos. Startup-quality polish out of the box.",
  },
];

const plans = [
  { name: "Starter", price: "₹999", features: ["1 Menu", "QR Code", "Basic Branding", "Email Support"] },
  { name: "Premium", price: "₹2,499", features: ["Unlimited Items", "Custom Branding", "Analytics", "WhatsApp Support"], popular: true },
  { name: "Enterprise", price: "₹4,999", features: ["Multi-location", "API Access", "Priority Support", "White Label"] },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050508]">
      <FloatingGradient className="left-1/4 top-0 h-96 w-96" color="amber" />
      <FloatingGradient className="right-0 top-1/2 h-80 w-80" color="violet" />

      {/* Nav */}
      <nav className="relative z-50 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 font-bold text-black">
            M
          </div>
          <span className="font-display text-xl font-semibold text-white">
            {APP_NAME}
          </span>
        </div>
        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm text-zinc-400 hover:text-white transition-colors">
            Features
          </a>
          <a href="#pricing" className="text-sm text-zinc-400 hover:text-white transition-colors">
            Pricing
          </a>
          <Link href={ROUTES.admin.root} className="text-sm text-zinc-400 hover:text-white transition-colors">
            Admin
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <Link href={ROUTES.owner.root}>
            <Button variant="ghost" size="sm">
              Owner Login
            </Button>
          </Link>
          <Link href={ROUTES.menu(DEMO_SLUG)}>
            <Button size="sm">View Demo</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pt-12 pb-24 md:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.cinematic, ease: EASE.premium }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm text-amber-400">
              <Sparkles className="h-4 w-4" />
              Premium Digital Menu Platform
            </div>
            <h1 className="font-display text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
              The menu experience{" "}
              <span className="text-gradient-gold">restaurants deserve</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-zinc-400 leading-relaxed">
              {APP_TAGLINE}. QR menus, branding, management, and support —
              everything restaurant owners need to go digital, beautifully.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href={ROUTES.menu(DEMO_SLUG)}>
                <Button size="lg">
                  Explore Demo Menu
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href={ROUTES.menu(DEMO_SLUG + "/scan")}>
                <Button variant="secondary" size="lg">
                  <QrCode className="h-5 w-5" />
                  QR Scan Experience
                </Button>
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-10 rounded-full border-2 border-[#050508] bg-gradient-to-br from-zinc-600 to-zinc-800"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-sm text-zinc-500">
                  Trusted by 120+ restaurants
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: DURATION.cinematic, delay: 0.2, ease: EASE.premium }}
            className="relative"
          >
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-r from-amber-500/20 via-violet-500/20 to-amber-500/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-zinc-900/80 p-3 shadow-2xl backdrop-blur-xl">
                <div className="overflow-hidden rounded-[2rem]">
                  <Image
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80"
                    alt="Premium restaurant menu preview"
                    width={400}
                    height={700}
                    className="w-full object-cover"
                    priority
                  />
                </div>
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-2xl border border-white/10 bg-black/60 px-6 py-3 backdrop-blur-xl">
                  <p className="text-center font-display text-sm font-semibold text-amber-400">
                    Maison Aurum
                  </p>
                  <p className="text-center text-xs text-zinc-400">
                    Scan to view menu
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 border-t border-white/5 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
              Everything you need
            </h2>
            <p className="mt-4 text-zinc-500 max-w-2xl mx-auto">
              Three powerful systems — customer menu, owner dashboard, and super
              admin — built for scale.
            </p>
          </motion.div>

          <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <StaggerItem key={feature.title}>
                  <div className="group h-full rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-all hover:border-amber-500/20 hover:bg-white/[0.04]">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-500/20">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-zinc-500 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Dashboard previews */}
      <section className="relative z-10 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Customer Menu",
                href: ROUTES.menu(DEMO_SLUG),
                desc: "Cinematic food presentation",
                gradient: "from-amber-500/10 to-orange-500/5",
              },
              {
                title: "Owner Dashboard",
                href: ROUTES.owner.root,
                desc: "Simple, touch-friendly controls",
                gradient: "from-emerald-500/10 to-teal-500/5",
              },
              {
                title: "Super Admin",
                href: ROUTES.admin.root,
                desc: "Enterprise SaaS experience",
                gradient: "from-violet-500/10 to-purple-500/5",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={item.href}>
                  <div
                    className={`rounded-2xl border border-white/5 bg-gradient-to-br ${item.gradient} p-8 transition-all hover:border-white/10 hover:scale-[1.02]`}
                  >
                    <h3 className="font-display text-2xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-zinc-500">{item.desc}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm text-amber-400">
                      Open preview <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative z-10 border-t border-white/5 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-white">
              Simple pricing
            </h2>
            <p className="mt-4 text-zinc-500">
              Plans that grow with your restaurant
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border p-8 ${
                  plan.popular
                    ? "border-amber-500/50 bg-amber-500/5 shadow-lg shadow-amber-500/10"
                    : "border-white/5 bg-white/[0.02]"
                }`}
              >
                {plan.popular && (
                  <span className="mb-4 inline-block rounded-full bg-amber-500 px-3 py-0.5 text-xs font-medium text-black">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-2xl font-bold text-white">
                  {plan.name}
                </h3>
                <p className="mt-2 font-display text-4xl font-bold text-amber-400">
                  {plan.price}
                  <span className="text-sm font-normal text-zinc-500">/mo</span>
                </p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-zinc-400">
                      <Check className="h-4 w-4 text-emerald-400" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.popular ? "default" : "secondary"}
                  className="mt-8 w-full"
                >
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-transparent to-violet-500/10 p-12 md:p-16"
          >
            <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
              Ready to impress?
            </h2>
            <p className="mt-4 text-zinc-400 max-w-xl mx-auto">
              Show restaurant owners a premium digital menu experience they
              won&apos;t forget.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href={ROUTES.menu(DEMO_SLUG)}>
                <Button size="lg">
                  Launch Demo Menu
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href={ROUTES.owner.root}>
                <Button variant="secondary" size="lg">
                  Owner Dashboard
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-600">
            © {new Date().getFullYear()} {APP_NAME}. Premium QR Menu SaaS.
          </p>
          <div className="flex gap-6 text-sm text-zinc-500">
            <Link href={ROUTES.menu(DEMO_SLUG)} className="hover:text-white">
              Demo Menu
            </Link>
            <Link href={ROUTES.owner.root} className="hover:text-white">
              Owner
            </Link>
            <Link href={ROUTES.admin.root} className="hover:text-white">
              Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
