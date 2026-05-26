# Nanu's Spot - Project Guidelines

## Project Overview
Nanu's Spot is a modern React Restaurant & Lounge Reservation System featuring:
- Luxury dark UI with black, gold, brown, and cream color scheme
- Complete customer-facing features (menu, reservations, gallery, reviews, contact)
- Full admin dashboard for reservation, menu, and availability management
- Responsive design with smooth animations
- TypeScript for type safety
- Zustand for state management

## Project Structure
- `src/components/` - Reusable UI components (Header, Footer, Button, Card, Modal)
- `src/pages/` - Page components for each route
- `src/store/` - Zustand store for state management
- `src/App.tsx` - Main application component with routing
- Global styles in `src/index.css`

## Setup Instructions

### Installation
1. Navigate to the project folder
2. Run `npm install` to install all dependencies
3. Run `npm run dev` to start the development server
4. Open `http://localhost:3000` in your browser

### Build & Deployment
- Development: `npm run dev`
- Production build: `npm run build`
- Preview build: `npm run preview`

## Key Technologies
- React 18.2.0 with TypeScript
- Vite 5.0.8 for fast builds
- React Router 6.20.0 for routing
- Zustand 4.4.0 for state management
- Pure CSS3 with custom properties

## Admin Access
**Demo Credentials:**
- Email: `admin@nanusspot.com`
- Password: `NanuSpot123!`

Admin features accessible at `/admin-login` and `/admin-dashboard`

## Color Theme
- Primary: Black (#0a0a0a)
- Accent: Gold (#d4af37)
- Secondary: Brown (#6b4423)
- Text: Cream (#f5f0e8)

## Development Guidelines
- All components use TypeScript for type safety
- CSS uses CSS-in-JS with CSS custom properties for theming
- Responsive design with mobile-first approach
- Smooth animations for enhanced UX
- Modular component structure for reusability

## Features
- ✓ Homepage with hero section
- ✓ Dynamic menu system with categories
- ✓ Complete reservation booking system
- ✓ Image gallery with modal viewer
- ✓ Customer reviews section
- ✓ Contact form and information
- ✓ Admin login page
- ✓ Admin dashboard with management tools
- ✓ Responsive mobile design
- ✓ Smooth animations throughout
