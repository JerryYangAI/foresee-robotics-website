# Foresee Embodied Intelligence Website

## Project Overview
A sophisticated bilingual Next.js 14 company website for Foresee Embodied Intelligence Co., Ltd. (知来具身智能科技有限公司), featuring custom branding, animations, and comprehensive marketing pages.

## Brand Identity
- **English Name**: Foresee Embodied Intelligence Co., Ltd.
- **Chinese Name**: 知来具身智能科技有限公司
- **Brand Name**: Foresee Robotics / Foresee AI
- **Slogan**: 
  - EN: "Foresee the Future, Act with Intelligence"
  - ZH: "预见未来，智行当下"

## Brand Design
- **The Line of Intelligence**: A single flexible line rising from bottom-left to top-right, evolving into a geometric 'core' (embodied node)
- **Style**: Minimal, geometric, Bytedance/OpenAI vibe
- **Colors**:
  - Deep Space Blue: #002B5B
  - Metal Silver: #BFC7CF
  - Amber: #FFA552
  - White: #FFFFFF
  - Ink Black: #111111

## Tech Stack
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- i18next (internationalization)
- next-themes (dark mode)
- React Hook Form + Zod (form validation)
- next-seo & next-sitemap (SEO)

## Project Structure
```
src/
  app/
    (marketing)/ - Main marketing pages
    (legal)/ - Privacy & Terms pages
    layout.tsx - Root layout
    globals.css - Global styles
  components/
    ui/ - Primitive components (Button, Card, etc.)
    nav/ - Navigation components
    footer/ - Footer component
    hero/ - Hero section
    brand/ - Brand components (Logo, Wordmark)
    features/ - Feature grid
    sections/ - Reusable sections
    forms/ - Contact form
    animations/ - IntelligenceLine animation
  lib/
    i18n/ - Internationalization setup
    seo.ts - SEO configuration
    utils.ts - Utility functions
  data/ - Static data (navigation, features, jobs, etc.)
  styles/ - Theme CSS
```

## Features
- Bilingual support (English/Chinese)
- Dark mode with next-themes
- Animated "Intelligence Line" SVG
- Responsive design
- SEO optimized
- Contact form with validation
- All marketing pages implemented

## Development
- Dev server runs on port 5000
- Use `npm run dev` to start development server
- Use `npm run build` to build for production

## Recent Changes
- Initial project scaffold completed (Oct 27, 2025)
- All marketing pages implemented
- Custom brand components and animations created
- SEO and sitemap configured
