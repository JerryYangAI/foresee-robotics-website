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

## Brand Design - Dark Space Aesthetic

### Design Philosophy
- **Aesthetic**: Dark Space / Industrial Void
- **Always dark mode** - no light/dark toggle
- **Sharp Industrial Geometry**: No border-radius (0px everywhere), no box-shadows
- **Wireframe cards**: Transparent backgrounds, 1px borders, corner blocks, serial numbers

### Color Palette
- **Space Black**: #000000 (primary background, pure black)
- **Space White**: #FFFFFF (primary text)
- **Space Secondary**: #888888 (secondary text, muted elements)
- **Space Border**: #333333 (all borders, 1px solid)
- **Cold Blue**: #007AFF (single accent color for active states, CTAs)
- **Surface**: #0A0A0A (subtle card/section differentiation)

### Typography
- **Headings**: Inter (bold, +3px letter-spacing on H1/H2, line-height 1.6)
- **Body Text**: Inter (regular, line-height 1.7, color #888888)
- **Technical Text**: JetBrains Mono (navigation, buttons, tags, numbers, dates)

### Design Elements
- **Engineering Grid**: 40px graph-paper pattern on dark background (~30% opacity, #333 lines)
- **Corner Brackets**: Blue (#007AFF) viewfinder-style decorations on cards
- **Wireframe Cards**: Transparent bg, #333 borders, top-left 10x10px corner block, top-right serial number
- **Crosshair Dividers**: (+) symbols at section intersections
- **HUD Navigation**: Bracket-wrapped links, UTC clock, SYSTEM ONLINE status
- **Premium Spacing**: Large padding (py-32 md:py-48) between sections

## Tech Stack
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- i18next (internationalization)
- next-themes (forced dark)
- React Hook Form + Zod (form validation)
- next-seo & next-sitemap (SEO)

## Project Structure
```
src/
  app/
    (marketing)/ - Main marketing pages
    (legal)/ - Privacy & Terms pages
    layout.tsx - Root layout (forced dark theme)
    globals.css - Global styles (Dark Space Aesthetic)
  components/
    ui/ - Primitive components (Button, Card, etc.)
    nav/ - Navigation components (HUD-style Navbar)
    footer/ - Footer component
    hero/ - Hero section
    brand/ - Brand components (Logo, Wordmark)
    features/ - Feature grid (wireframe cards)
    sections/ - Reusable sections
    forms/ - Contact form
  lib/
    i18n/ - Internationalization setup
    seo.ts - SEO configuration
    utils.ts - Utility functions
  data/ - Static data (navigation, features, jobs, etc.)
  styles/ - Theme CSS (space variables)
```

## Features
- Bilingual support (English/Chinese)
- Always-dark theme (no toggle)
- HUD-style navigation with UTC clock and system status
- Responsive design with premium whitespace
- SEO optimized
- Contact form with validation
- All marketing pages implemented

## Development
- Dev server runs on port 5000
- Use `npm run dev` to start development server
- Use `npm run build` to build for production

## Implementation Status

### Completed
- Complete Next.js 14 project structure with App Router
- All UI primitive components (Button, Container, Section, Badge, Card, Stat)
- Brand components (Wordmark, LogoMark)
- HUD Navigation (Navbar with clock/status) and Footer
- All marketing pages (Home, About, Solutions, Products, Careers, Contact, Blog)
- Legal pages (Privacy, Terms)
- Contact form with validation
- Dark Space Aesthetic CSS system
- SEO configuration (sitemap, robots.txt)
- i18n locale files for EN/ZH
- Language switching (display only selected language)

### Design Rules (ENFORCED)
- NO border-radius anywhere (except rounded-full for status dots)
- NO box-shadow anywhere (use 1px solid borders)
- NO white backgrounds (use transparent or #0A0A0A surface)
- NO dark: Tailwind classes (always dark, forced theme)
- Single accent: Cold Blue #007AFF only
- All borders: 1px solid #333333
- H1/H2: letter-spacing 3px, line-height 1.6

## Recent Changes
- Feb 09, 2026: Dark Space Aesthetic Implementation
  - **Complete visual overhaul** from Industrial Minimalism to Dark Space
  - **Background**: Pure #000000 black across all pages
  - **Text**: #FFFFFF primary, #888888 secondary
  - **Accent**: Single Cold Blue #007AFF (replaced Safety Orange + Laser Blue)
  - **Borders**: All #333333, 1px solid
  - **Typography**: H1/H2 letter-spacing +3px, all headings line-height 1.6
  - **Spacing**: Doubled section padding for premium whitespace
  - **Removed**: ThemeToggle, dark: prefixed classes, light mode
  - **Updated**: 22+ files (globals.css, tailwind.config.ts, all components and pages)

- Feb 09, 2026: Wireframe Card Styling
  - Unified Core Capabilities and Use Cases cards
  - Transparent backgrounds, #333 borders
  - Top-left 10x10px corner blocks, top-right Mono serial numbers
  - Flat hover: border color change only (Cold Blue / Laser Blue)

- Feb 09, 2026: HUD Header Navigation
  - Semi-transparent backdrop-blur navbar
  - UTC system clock (updates every second)
  - SYSTEM ONLINE status indicator with pulsing green dot
  - Bracket-wrapped navigation links

- Feb 09, 2026: Sitemap Update
  - Updated all 9 URLs with correct lastmod dates and priorities
