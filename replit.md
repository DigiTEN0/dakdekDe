# Dakdekker Demo Website Generator

## Project Overview
This is a customizable roofing company website built for quickly creating demos for Dutch roofers. The website features a modern design with a multi-step quote form, WhatsApp integration, Google reviews section, FAQ, and a protected admin dashboard.

## Purpose
Built for a web developer who creates websites for roofers in the Netherlands. The challenge: roofers want to see the finished product before paying. This tool allows rapid creation of professional demo websites by simply changing the business details through an admin dashboard.

## Key Features
- **Modern Dutch Roofing Website**: Professional, high-converting design optimized for the Dutch market
- **Admin Dashboard**: Protected login to bulk-change business details across the entire site
- **Quick Customization**: Change logo, business name, contact info once - updates everywhere
- **Quote Forms**: Multi-step sidebar form + hero banner form for lead generation
- **WhatsApp Integration**: Floating button for instant customer contact
- **Google Reviews**: Social proof section with 5-star reviews
- **FAQ Section**: Common roofing questions and answers
- **Responsive Design**: Mobile-first, works on all devices

## Admin Access
- **URL**: `/admin/login`
- **Email**: info@digiten.nl
- **Password**: digiten339584!

## Tech Stack
- **Frontend**: React + TypeScript + Vite
- **Backend**: Express + Node.js
- **Styling**: Tailwind CSS + Radix UI components
- **Storage**: In-memory (perfect for demos - resets on restart)
- **Session**: Express sessions for admin authentication

## Project Structure
```
├── client/              # Frontend React application
│   ├── src/
│   │   ├── components/  # UI components (hero-form, whatsapp-button, etc.)
│   │   ├── pages/       # Pages (home, admin-login, admin-dashboard)
│   │   └── lib/         # Utilities and API client
├── server/              # Backend Express server
│   ├── index.ts        # Server entry point
│   ├── routes.ts       # API routes
│   └── storage.ts      # In-memory data storage
├── shared/             # Shared types and schemas
└── attached_assets/    # Generated images for the website
```

## How to Use
1. Access the admin dashboard at `/admin/login`
2. Login with the credentials above
3. Upload a logo (PNG/SVG recommended)
4. Update business name, phone, email, WhatsApp number, address
5. Click "Opslaan" (Save)
6. All changes instantly reflect across the entire website

## Customizable Fields
- **Business Name**: Updates header, footer, and all mentions
- **Logo**: Replaces default icon and text in header when uploaded
- **Phone**: Updates all phone links and displays
- **Email**: Updates email links
- **WhatsApp Number**: Updates floating WhatsApp button
- **Address**: Updates contact section

## Recent Changes (October 22, 2025)
- Fixed hero section layout: form now appears beside text (not below)
- Fixed floating button z-index: buttons now properly positioned below header
- Added admin login button to footer
- Increased request size limit to 50MB for logo uploads
- Logo upload now replaces both icon and business name in header
- Configured Vite for Replit environment (allowedHosts, port 5000)
- Using in-memory storage for quick demo creation

## Development
- Run: `npm run dev` (serves on port 5000)
- Build: `npm run build`
- Start production: `npm start`

## Storage Note
This project uses **in-memory storage** intentionally. Data resets when the server restarts, which is perfect for creating multiple quick demos without database management overhead. Each demo is fresh and clean.

## Design Philosophy
- High converting design with clear CTAs
- Dutch language throughout
- Professional yet approachable aesthetic
- Mobile-responsive
- Fast loading times
- Easy navigation
