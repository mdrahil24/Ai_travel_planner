# 🌍 RoamAI — AI Travel Planner

A production-ready **AI Travel Planner** built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Shadcn UI, OpenAI GPT-4o, Google Maps API, and Supabase.

---

## 🌟 Key Features

- 📍 **Landing Page**: Modern hero section, search bar, features grid, and popular destination carousels.
- 🔒 **Supabase Auth**: SSR-compatible authentication supporting Google OAuth & Email/Password login.
- 📊 **User Dashboard**: Manage, filter, search, and delete saved trip itineraries.
- 🧙‍♂️ **4-Step Trip Wizard**: Custom travel preferences (destination, dates, budget tier, companion type, travel style, interests).
- 🤖 **AI Itinerary Generator**: OpenAI GPT-4o powered endpoint returning detailed day-by-day itineraries, hotels, and restaurant recommendations.
- 🗺️ **Google Maps Integration**: Interactive destination map pinned with daily activities and locations.
- 💬 **AI Travel Assistant Widget**: Floating chat widget available across all pages to answer local travel questions.
- 🌦️ **Weather Forecast Widget**: 5-day temperature & weather condition forecast with °C / °F toggle.
- 💰 **Budget Calculator & Currency Converter**: Interactive expense manager and real-time multi-currency converter.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Lucide React, Framer Motion
- **UI Components**: Radix UI / Shadcn UI Primitives (`cva`, `tailwind-merge`)
- **Backend & API**: Next.js API Routes (`/api/generate-trip`)
- **AI Service**: OpenAI API (`gpt-4o`)
- **Database & Auth**: Supabase (PostgreSQL) + `@supabase/ssr`

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables Setup

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
OPENAI_API_KEY=your-openai-api-key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production

```bash
npm run build
```
