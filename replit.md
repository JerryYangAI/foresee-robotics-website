# Foresee Embodied Intelligence Website

## Project Overview
A bilingual (EN/ZH) corporate website for Foresee Embodied Intelligence Co., Ltd. (知来具身智能科技有限公司), showcasing embodied AI robotics solutions for automotive manufacturing. Built with Next.js 14, TypeScript, and Tailwind CSS. Design aesthetic: "DJI-Inspired Professional" - clean, modern dark theme.

## Brand Identity
- **English Name**: Foresee Embodied Intelligence Co., Ltd.
- **Chinese Name**: 知来具身智能科技有限公司
- **Brand Name**: Foresee Robotics / Foresee AI
- **Slogan**: 
  - EN: "Foresee the Future, Act with Intelligence"
  - ZH: "预见未来，智行当下"

## Brand Design - DJI-Inspired Professional Aesthetic

### Design Philosophy
- **Aesthetic**: Clean, modern, premium dark theme inspired by DJI.com
- **Always dark mode** - no light/dark toggle, theme forced in layout.tsx
- **Rounded corners**: Cards use rounded-xl, buttons use rounded-lg
- **Clean surfaces**: Solid dark backgrounds, no glass morphism needed
- **Subtle depth**: Clean shadows on hover, no glow effects

### Color Palette
- **Background**: #111111 (main background)
- **Surface/Cards**: #1a1a1a (card backgrounds)
- **Space White**: #FFFFFF (headings, primary text)
- **Body Text**: #a1a1aa (paragraph text, zinc-400 equivalent)
- **Secondary Text**: #71717a (labels, meta text, zinc-500)
- **Border**: rgba(255, 255, 255, 0.08) (subtle borders)
- **Accent Blue**: #007AFF (single accent color for CTAs, active states)

### Typography
- **Headings**: Inter (bold, normal letter-spacing, line-height 1.2-1.4)
- **Body Text**: Inter (regular, 16px, line-height 1.7, color #a1a1aa)
- **Technical Text**: JetBrains Mono (only for specific technical elements, not navigation)

### Design Elements
- **Clean Cards**: Solid bg #1a1a1a, rounded-xl, subtle border, shadow-lg on hover
- **Clean Buttons**: rounded-lg, solid colors, subtle hover transitions
- **Simple Dividers**: Thin horizontal lines, no crosshairs or symbols
- **Professional Navigation**: Sans-serif links, subtle Beijing time clock, rounded language toggle
- **Hero**: Clean layout with product image, no grid overlays or HUD elements
- **Section Spacing**: py-20 md:py-28 (80-112px)

### Design Rules (ENFORCED)
- Background #111111 everywhere (not #05070A)
- Cards use #1a1a1a background with rounded-xl corners
- Borders use rgba(255,255,255,0.08) for subtle separation
- Border-radius enabled: sm(6px), md(8px), lg(12px), xl(16px)
- NO grid overlays, grain textures, HUD readouts, or crosshair decorators
- NO bracket wrappers around navigation links or text
- Body text #a1a1aa, headings #ffffff, secondary text #71717a
- Section spacing py-20 md:py-28 (not 150px inline styles)
- Single accent color #007AFF for CTAs and active states
- Clean hover effects with subtle shadows, no blue glow boxes
- Navbar: Beijing time using toLocaleString('en-GB', { timeZone: 'Asia/Shanghai' })

## Tech Stack
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- i18next (internationalization)
- next-themes (forced dark)
- React Hook Form + Zod (form validation)
- next-seo & next-sitemap (SEO)

## Project Structure
```
src/
  app/
    (marketing)/ - Main marketing pages (Home, About, Solutions, Products, Careers, Contact, Blog)
    (legal)/ - Privacy & Terms pages
    layout.tsx - Root layout (forced dark theme)
    globals.css - Global styles (DJI-Inspired Professional)
  components/
    ui/ - Primitive components (Button, Card, Container, Section, Badge, Stat, CrosshairDivider)
    nav/ - Navigation (Navbar, MobileMenu)
    footer/ - Footer component
    hero/ - Hero section with product image
    brand/ - Brand components (Logo, Wordmark)
    features/ - Feature grid
    sections/ - Reusable sections (TrustedBy, UseCases, CaseStudies)
    forms/ - Contact form
  lib/
    i18n/ - Internationalization setup
    seo.ts - SEO configuration
    utils.ts - Utility functions
  data/ - Static data (navigation, features, jobs, etc.)
  styles/ - Theme CSS
public/
  logo.png - Company logo
  hero-product.png - Hero product image (yellow robot arm inspecting car seat)
```

## Features
- Bilingual support (English/Chinese) with language toggle
- Always-dark theme (no toggle)
- Clean navbar with Beijing time clock and language switcher
- Professional card-based layouts with rounded corners
- Responsive design
- SEO optimized
- Contact form with validation
- All marketing pages implemented

## Contact Information
- Email: xiongxiao@foreseerobotics.com, jianglang@foreseerobotics.com, xujiayi@foreseerobotics.com
- Recruitment: liuhuan@foreseerobotics.com
- Phone: 185 2345 8776

## Development
- Dev server runs on port 5000
- Use `npm run dev` to start development server
- Use `npm run build` to build for production

## Recent Changes
- Feb 09, 2026: DJI-Inspired Professional Redesign
  - Complete UI overhaul from "High-Tech Laboratory" to clean DJI-inspired look
  - Background changed from #05070A to #111111
  - Removed all HUD readouts, grid overlays, grain textures, crosshair dividers, corner brackets
  - Added proper border-radius (rounded-xl cards, rounded-lg buttons)
  - Navbar simplified: removed brackets, system status, monospace fonts
  - Typography cleaned up: normal letter-spacing, sans-serif navigation
  - Section spacing reduced from 150px to py-20 md:py-28
  - Updated 20+ files across components and pages
  - Fixed Beijing time clock to use toLocaleString with Asia/Shanghai timezone
  - Hero image replaced with actual product photo (hero-product.png)
