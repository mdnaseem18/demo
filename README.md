# InfoTak Solutions — Corporate Website Upgrade

A modernized, corporate-grade web experience for **InfoTak Solutions** (https://www.infotaksolutions.com), redesigned according to high-discipline enterprise standards (Infosys, TCS, Zoho, Thoughtworks style) while strictly preserving 100% of the original content verbatim.

---

## 🚀 Key Improvements

- **Disciplined Enterprise Design System:**
  - High-trust, calm corporate color palette (corporate deep navy `#0A2540`, crisp white, neutral background `#F8F9FA`, and clean `#E3E6EA` structural borders).
  - Strictly eliminated AI visual tropes: no gradients, no glassmorphism, no neon glows, no emojis, no floating blobs, and no oversized card radii.
  - Alternating section backgrounds with clean 12-column grid alignment and maximum 1200px width.
- **Enhanced Scannability for Services:**
  - "Available Options", "What We Provide", and "Flexibility" formatted into structured lists with an interactive expand/collapse on "Learn More", keeping cards scannable while preserving every word of the original text.
- **Professional Stepper:**
  - Process section formatted into a clean horizontal 3-step timeline (`01`, `02`, `03`) with connecting indicators.
- **Interactive, Accessible Contact Form:**
  - Clear labels above fields with visible focus rings, client-side inline validation, helper guidance, and submission state feedback.
- **Enterprise Performance & SEO:**
  - Next.js App Router with Server Components for instant initial paint.
  - JSON-LD Organization Schema, OpenGraph meta tags, canonical URL, sitemap.xml, and robots.txt.
  - Full WCAG AA contrast compliance and keyboard navigation support.
  - `prefers-reduced-motion` accessibility support.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS (custom corporate design tokens)
- **Icons:** Inline SVG line icons & Lucide React
- **Language:** JavaScript / React 18

---

## 💻 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
```bash
npm run build
npm run start
```
