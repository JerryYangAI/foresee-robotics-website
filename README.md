# Foresee Embodied Intelligence Corporate Website

A bilingual (English/Chinese) corporate website for Foresee Embodied Intelligence Co., Ltd., built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Bilingual Support**: Full i18next integration with English and Chinese locales
- **Dark/Light Mode**: Theme switching with next-themes and localStorage persistence
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Performance Optimized**: 
  - Lazy loading for components
  - Image optimization with next/image
  - Motion-reduced media queries
  - Lighthouse score 95+ target
- **Accessibility**: 
  - Semantic HTML
  - ARIA labels
  - Keyboard navigation
  - Focus states with visible rings
  - Color contrast >= 4.5:1
- **SEO Optimized**: 
  - Per-locale meta titles and descriptions
  - Open Graph images
  - XML sitemaps
  - Robots.txt
- **Analytics**: Vercel Analytics integration (minimal cookie footprint)
- **Contact Form**: react-hook-form + zod validation

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: react-hook-form + zod
- **i18n**: react-i18next
- **Theme**: next-themes
- **Analytics**: @vercel/analytics

## Project Structure

```
├── src/
│   ├── app/               # Next.js app directory
│   │   ├── (legal)/       # Legal pages (privacy, terms)
│   │   ├── (marketing)/   # Marketing pages
│   │   ├── api/           # API routes (OG image)
│   │   └── layout.tsx     # Root layout
│   ├── components/        # React components
│   │   ├── animations/    # Animation components
│   │   ├── features/      # Feature sections
│   │   ├── forms/         # Form components
│   │   ├── hero/          # Hero section
│   │   ├── nav/           # Navigation
│   │   ├── sections/      # Page sections
│   │   └── ui/            # UI primitives
│   ├── data/              # Static data files
│   ├── lib/               # Utility functions
│   └── styles/            # Global styles
├── public/
│   ├── locales/           # i18n translation files
│   │   ├── en/
│   │   └── zh/
│   ├── favicon.svg        # Favicon (light mode)
│   └── favicon-dark.svg   # Favicon (dark mode)
└── next.config.js         # Next.js configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd foresee-embodied-intelligence
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:5000](http://localhost:5000) with your browser to see the result.

### Environment Variables

Create a `.env.local` file in the root directory:

```env
SITE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Available Scripts

```bash
# Development
npm run dev          # Start development server on port 5000

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler check

# Sitemap
npm run postbuild    # Generate sitemap (runs automatically after build)
```

## Deployment

### Replit Deployment

This project is optimized for Replit deployment:

1. Click the "Run" button in Replit
2. The development server will start automatically on port 5000
3. For production deployment, use Replit's deployment features

### Vercel Deployment

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

Or manually:

```bash
npm run build
npm run start
```

## Internationalization

The website supports English and Chinese with automatic locale detection and localStorage persistence.

### Adding Translations

1. Edit locale files in `public/locales/[lang]/common.json`
2. Use the `useTranslation` hook in components:

```tsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();
  return <h1>{t('hero.title')}</h1>;
}
```

### Changing Language

Users can switch languages using the language toggle in the navigation bar. The preference is saved to localStorage.

## Theming

The website supports light and dark modes with system preference detection.

### Customizing Colors

Brand colors are defined in `tailwind.config.ts`:

```ts
colors: {
  brand: {
    deep: '#002B5B',    // Deep Space Blue
    blue: '#005C99',     // Brand Blue
    silver: '#BFC7CF',   // Metal Silver
    amber: '#FFA552',    // Amber
    black: '#0A0A0A',    // Brand Black
  }
}
```

## Performance & Accessibility

### Performance Optimizations

- Lazy loading for heavy components
- next/image for automatic image optimization
- Minimal bundle size with tree-shaking
- Edge runtime for OG image generation
- prefers-reduced-motion media queries

### Accessibility Features

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus visible states with rings
- Color contrast ratio >= 4.5:1
- Skip to main content link

## Analytics & Privacy

The website uses Vercel Analytics with minimal tracking:

- No invasive cookies
- Privacy-focused analytics
- GDPR compliant
- Users can opt out via browser settings

See [Privacy Policy](/privacy) for details.

## License

© 2025 Foresee Embodied Intelligence Co., Ltd. All rights reserved.

## Contact

- Website: https://foresee-ai.com
- Email: contact@foresee-ai.com
- Location: Shanghai, China

---

**Foresee the Future, Act with Intelligence** / **预见未来，智行当下**
