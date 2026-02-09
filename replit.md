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

## Brand Design - High-Tech Laboratory Aesthetic

### Design Philosophy
- **Aesthetic**: High-Tech Laboratory / Dark Space
- **Always dark mode** - no light/dark toggle, theme forced in layout.tsx
- **Sharp Industrial Geometry**: No border-radius (0px everywhere), no default box-shadows
- **Glass morphism**: backdrop-filter blur(25px) on cards and navbar
- **Luminous depth**: 0.5px hairline borders with Cold Blue glow on hover

### Color Palette
- **Obsidian Blue-Black**: #05070A (primary background, deep blue-black)
- **Space White**: #FFFFFF (headings, primary text)
- **Body Text**: #E0E0E0 (paragraph text, readable on dark bg)
- **Space Secondary**: #888888 (labels, meta text)
- **Hairline Border**: rgba(255, 255, 255, 0.125) (all borders, 0.5px)
- **Cold Blue**: #007AFF (single accent color for active states, CTAs, highlights)
- **Surface Glass**: rgba(10, 10, 10, 0.7) (card/panel backgrounds with blur)

### Typography
- **Headings**: Inter (bold, +3px letter-spacing on H1/H2, line-height 1.6)
- **Body Text**: Inter (regular, 16px, line-height 1.7, color #E0E0E0)
- **Technical Text**: JetBrains Mono (navigation, buttons, tags, HUD readouts, Cold Blue for highlights)

### Design Elements
- **Grain Texture**: 2% opacity SVG noise overlay on body (fixed position)
- **Grid Pattern**: 20px gaps, 5% opacity white lines on dark background
- **Glass Cards**: Semi-transparent bg with 25px backdrop blur, hairline borders
- **Luminous Hover**: box-shadow: 0 0 5px rgba(0, 122, 255, 0.25) on hover
- **HUD Readouts**: Monospace micro-text (9px) in section corners (SYS.REF, LAT/LNG, etc.)
- **Corner Brackets**: Cold Blue viewfinder-style decorations on cards
- **Wireframe Cards**: Glass bg, hairline borders, top-left corner block, top-right serial number
- **Crosshair Dividers**: (+) symbols at section intersections
- **HUD Navigation**: Bracket-wrapped links, Beijing time clock, SYSTEM ONLINE status
- **Atmospheric Gradient**: radial-gradient(circle at center, #007AFF10, transparent 70%) behind hero images
- **Premium Spacing**: 150px between major sections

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
    globals.css - Global styles (High-Tech Lab Aesthetic)
  components/
    ui/ - Primitive components (Button, Card, Container, Section, etc.)
    nav/ - Navigation components (HUD-style Navbar, MobileMenu)
    footer/ - Footer component
    hero/ - Hero section (with atmospheric gradient)
    brand/ - Brand components (Logo, Wordmark)
    features/ - Feature grid (glass cards)
    sections/ - Reusable sections (TrustedBy, UseCases, CaseStudies)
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
- HUD-style navigation with Beijing time clock and system status
- Glass morphism cards and panels
- Responsive design with premium whitespace (150px sections)
- SEO optimized
- Contact form with validation
- All marketing pages implemented
- Grain texture overlay (2% opacity)
- Atmospheric radial gradient lighting effects

## Development
- Dev server runs on port 5000
- Use `npm run dev` to start development server
- Use `npm run build` to build for production

## Design Rules (ENFORCED)
- NO border-radius anywhere (except rounded-full for status dots)
- Default box-shadow is none; ONLY use glow on hover: 0 0 5px rgba(0,122,255,0.25)
- NO white backgrounds - use transparent, glass (rgba(10,10,10,0.7)), or #05070A
- NO dark: Tailwind classes - always dark, theme forced in layout.tsx
- Single accent: Cold Blue #007AFF only
- All borders: 0.5px solid rgba(255,255,255,0.125) (hairline)
- Body text: #E0E0E0 (not pure white, not gray)
- Headings: #FFFFFF pure white
- H1/H2: letter-spacing 3px, line-height 1.6
- Section spacing: 150px top and bottom
- All transitions: duration-300 ease
- Navbar: Beijing time (BJ), not UTC

## Recent Changes
- Feb 09, 2026: High-Tech Laboratory Aesthetic Upgrade
  - **Background**: Changed from #000000 to obsidian blue-black #05070A
  - **Grain Texture**: Added 2% opacity SVG noise overlay on body::before
  - **Grid**: Changed from 40px/30% to 20px/5% opacity for subtlety
  - **Borders**: All borders now 0.5px hairline rgba(255,255,255,0.125)
  - **Hover Effects**: Added luminous glow box-shadow: 0 0 5px rgba(0,122,255,0.25)
  - **Glass Effects**: All cards and navbar use backdrop-filter blur(25px)
  - **Typography**: Body text updated to #E0E0E0 for readability
  - **Spacing**: All major sections now 150px padding top/bottom
  - **Navbar Clock**: Changed from UTC to Beijing time (BJ)
  - **Hero Image**: Generated new cinematic robotic actuator render
  - **Atmospheric Gradient**: Added radial Cold Blue gradient behind hero image
  - **HUD Readouts**: Added micro-technical readouts in section corners
  - **Updated**: 30+ files (globals.css, tailwind.config.ts, all components and pages)

- Feb 09, 2026: Dark Space Aesthetic (superseded by High-Tech Lab)
- Feb 09, 2026: Wireframe Card Styling, HUD Navigation, Sitemap Update
