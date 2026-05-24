# MenuVault — Premium QR Restaurant Digital Menu SaaS

A production-ready premium digital menu platform for restaurants with three integrated systems:

1. **Customer QR Menu** — Cinematic food presentation with glassmorphism UI
2. **Restaurant Owner Dashboard** — Simple, touch-friendly menu controls
3. **Super Admin Dashboard** — Enterprise SaaS management experience

## Tech Stack

- Next.js 15+ App Router
- React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion
- Firebase (Auth, Firestore, Storage) — ready to configure
- QR Code generation (qrcode.react)
- Recharts (admin analytics)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Routes

| Route | Description |
|-------|-------------|
| `/` | SaaS landing page |
| `/menu/maison-aurum` | Demo customer menu |
| `/menu/maison-aurum/scan` | QR scan simulation |
| `/owner` | Restaurant owner dashboard |
| `/owner/menu` | Menu price & availability controls |
| `/owner/qr` | QR code preview |
| `/owner/support` | WhatsApp support |
| `/admin` | Super admin dashboard |

## Firebase Setup

1. Copy `.env.example` to `.env.local`
2. Add your Firebase project credentials
3. Deploy Firestore rules for the `restaurants` collection

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/
│   ├── ui/           # Shared UI library
│   ├── menu/         # Customer menu components
│   ├── owner/        # Owner dashboard components
│   ├── admin/        # Admin dashboard components
│   └── animations/   # Framer Motion system
├── constants/        # Routes, animations, app config
├── data/             # Demo restaurant content
├── hooks/            # Reusable React hooks
├── lib/
│   ├── firebase/     # Firebase integration
│   └── utils.ts      # Utilities (cn, formatPrice)
└── types/            # TypeScript definitions
```

## Demo Restaurant

**Maison Aurum** — Contemporary European fine dining in Mumbai with 16 menu items across 5 categories.
