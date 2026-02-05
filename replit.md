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

## Brand Design - Industrial Minimalism
- **Style**: Modern Minimalist + Hardcore Industrial Engineering
- **Aesthetic**: Engineering Precision, Laboratory/Factory vibes

### Color Palette
- **Lab White**: #F8FAFC (main background with engineering grid)
- **Carbon Black**: #171717 (hero sections, high contrast areas)
- **Safety Orange**: #F97316 (primary accent, CTAs, active states)
- **Laser Blue**: #2563EB (secondary accent, sparingly used)
- **Border Gray**: #E2E8F0 (1px crisp borders)
- **Muted Gray**: #94A3B8 (secondary text)

### Typography
- **Headings**: Inter (bold, tight letter-spacing)
- **Body Text**: Inter (regular, readable)
- **Technical Text**: JetBrains Mono (navigation, buttons, tags, numbers, dates)

### Design Elements
- **Engineering Grid**: Subtle 40px graph-paper pattern on backgrounds (20-30% opacity)
- **Corner Brackets**: Camera viewfinder-style decorations (⌜ ⌝ ⌞ ⌟) on cards
- **Crosshair Dividers**: (+) symbols at section intersections
- **1px Borders**: Crisp, technical border treatment
- **Navigation Style**: [ HOME ] bracket-wrapped links in monospace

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

## Implementation Status

### Completed ✅
- Complete Next.js 14 project structure with App Router
- All UI primitive components (Button, Container, Section, Badge, Card, Marquee, Stat)
- Brand components (Wordmark, LogoMark, IntelligenceLine animation)
- Navigation (Navbar, MobileMenu) and Footer
- All marketing pages (Home, About, Solutions, Products, Careers, Contact, Blog)
- Legal pages (Privacy, Terms)
- Contact form with validation
- Tailwind CSS with custom brand colors
- Dark mode support with next-themes
- SEO configuration (sitemap, robots.txt)
- i18n locale files for EN/ZH
- Development workflow on port 5000

### Language Switching Implementation ✅
- **Requirement**: Display ONLY selected language (not both simultaneously)
- **Implementation**: ClientLayout manages locale state with i18n and localStorage
- **Components**: Hero, FeatureGrid, UseCases accept locale prop and render only selected language
- **Pages**: All marketing pages use useTranslation hook to get current language
- **Status**: Fully functional - language switching works correctly

### Known Issues (Fixed)
- ~~Invalid hook call errors in browser console related to locale context~~ ✅ Fixed
- ~~Hydration mismatch warnings between server and client~~ ✅ Fixed
- ~~Locale switching requires further refinement~~ ✅ Fixed
- ~~Framer Motion animations causing render blocking~~ ✅ Removed from Hero component

### Next Steps for Enhancement
1. Add more content and imagery to pages
2. Re-add framer-motion animations in a non-blocking way
3. Implement blog functionality with dynamic routes
4. Add career application form

## Recent Changes
- Feb 05, 2026: Sharp Industrial Geometry Enforcement
  - **Global border-radius override**: All borderRadius set to 0px in Tailwind config
  - **Exception**: Only `rounded-full` (9999px) preserved for status dots
  - **Shadows eliminated**: All box-shadow values set to `none` globally
  - **Border-only depth**: Replaced shadows with 1px solid borders (#E2E8F0 light / #334155 dark)
  - **Updated all pages**: Contact, About, Blog, Products, Solutions, Careers
  - **Updated components**: VideoShowcase, ContactForm, LanguageToggle, FeatureGrid

- Feb 05, 2026: Industrial Minimalism Design Pivot
  - **Complete design system overhaul** implementing "Industrial Minimalism" aesthetic
  - **Color System**: Updated to Lab White/Carbon Black with Safety Orange accents
  - **Typography**: Implemented Inter + JetBrains Mono font system
  - **Hero Section**: Carbon black background with white text and orange CTA
  - **Engineering Blueprint Grid**: 
    - Primary 40px grid at 8% opacity
    - Secondary 10px fine grid at 3% opacity
    - Coordinate labels (X:0.000 Y:0.000 Z:0.000) for CAD feel
  - **Tech Decorations**: 
    - Corner brackets on Hero, cards, and sections
    - Crosshair markers (+) at section corners
    - TechnicalDivider component with `// SECTION 01` labels
    - BlueprintFrame and CornerMarkers utility components
  - **Navigation**: Updated to monospace [ BRACKET ] style links
  - **All Components Updated**: Navbar, Footer, Hero, TrustedBy, UseCases, FeatureGrid, Button, Badge, Card, Section, CrosshairDivider

- Feb 05, 2026: SEO optimization for homepage
  - **Title**: Updated to "Foresee Robotics - AI Powered Industrial Robots & Visual Inspection Systems"
  - **Description**: Updated to focus on embodied AI solutions for automotive manufacturing
  - **Keywords**: Added industry-specific keywords (Embodied AI, Industrial Robotics, Visual Inspection, etc.)
  - **Social Media**: Synced OpenGraph and Twitter card metadata for consistent sharing

- Nov 18, 2025: Content updates and video deployment fix
  - **Office Locations**: Added Chongqing office to contact page
    - Contact page now shows: Suzhou, Hangzhou, and Chongqing
  - **Product Categories**: Fixed ironing robot application name
    - Changed "Automotive Seat Inspection Application" to "Automotive Seat Ironing Application"
    - Updated both EN and ZH translations
  - **Video Deployment**: Fixed video playback on production site
    - Removed video files from .gitignore to allow deployment
    - Enhanced VideoShowcase component with loading states and error handling
    - Created CDN deployment guide for future optimization
    - Videos: seat-fly-scan.mp4 (150MB), ironing-robot.mp4 (81MB), brake-disc-inspection.mp4 (32MB)

- Oct 27, 2025: Logo and language switching updates
  - **Logo Update**: Replaced custom LogoMark component with actual company logo
    - Added logo.png to public directory
    - Updated Navbar and Footer components to use real logo image
    - Logo displays correctly with Next.js Image component optimization
  - Language switching fully implemented
    - Changed from bilingual simultaneous display to language switching
    - Fixed ClientLayout to properly manage locale state
    - Removed LocaleProvider component (caused render props error)
    - Removed framer-motion animations from Hero (was blocking render)
    - All marketing pages converted to client components with useTranslation hook
    - Language preference persists in localStorage
