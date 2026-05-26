# Nanu's Spot - Restaurant & Lounge Reservation System

A modern, luxury restaurant and lounge reservation system built with React, TypeScript, and Vite. Features an elegant dark UI with gold, black, brown, and cream color scheme, complete with admin dashboard and comprehensive management tools.

## 🌟 Features

### Customer Facing
- **Homepage** - Elegant landing page with luxury design
- **Menu System** - Browse food & drinks categorized by type (Appetizers, Mains, Desserts, Drinks)
- **Reservations** - Book tables or lounge seating with date, time, guest count, and special requests
- **Gallery** - Image showcase of restaurant ambiance and dishes
- **Customer Reviews** - Display of guest testimonials and ratings
- **Contact Page** - Multiple contact methods and inquiry form
- **Responsive Design** - Fully optimized for mobile, tablet, and desktop

### Admin Features
- **Admin Login** - Secure authentication (Demo: admin@nanusspot.com / NanuSpot123!)
- **Admin Dashboard** - Comprehensive management system with three main sections:
  - **Reservations Management** - View, confirm, and cancel bookings
  - **Menu Management** - Add, edit, delete menu items and manage availability
  - **Availability Control** - Manage table and lounge seat availability

### Design Features
- **Luxury Dark Theme** - Black, gold, brown, and cream color palette
- **Smooth Animations** - Fade-in, slide, and glow effects throughout
- **Professional Typography** - Elegant fonts with proper letter spacing
- **Responsive Layout** - Mobile-first approach with adaptive grid layouts
- **Hover Effects** - Interactive elements with smooth transitions
- **Accessibility** - Semantic HTML and keyboard navigation support

## 🛠 Tech Stack

- **Frontend Framework** - React 18.2.0
- **Language** - TypeScript 5.2.2
- **Build Tool** - Vite 5.0.8
- **Routing** - React Router DOM 6.20.0
- **State Management** - Zustand 4.4.0
- **Styling** - CSS3 with CSS Custom Properties

## 📁 Project Structure

```
nanu-spot/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   └── index.ts
│   ├── pages/              # Page components
│   │   ├── Home.tsx
│   │   ├── Menu.tsx
│   │   ├── Reservations.tsx
│   │   ├── Gallery.tsx
│   │   ├── Reviews.tsx
│   │   ├── Contact.tsx
│   │   ├── AdminLogin.tsx
│   │   ├── AdminDashboard.tsx
│   │   └── index.ts
│   ├── store/              # State management
│   │   └── store.ts
│   ├── App.tsx             # Main app component
│   ├── App.css
│   ├── index.css           # Global styles
│   └── main.tsx            # Entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd nanu-spot
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📝 Demo Credentials

**Admin Login:**
- Email: `admin@nanusspot.com`
- Password: `NanuSpot123!`

## 🎨 Design System

### Color Palette
- **Primary Black**: `#0a0a0a`
- **Secondary Black**: `#1a1a1a`
- **Tertiary Black**: `#2a2a2a`
- **Gold**: `#d4af37`
- **Dark Gold**: `#b8860b`
- **Brown**: `#6b4423`
- **Dark Brown**: `#3d2817`
- **Cream**: `#f5f0e8`

### Typography
- Font Family: Segoe UI, Trebuchet MS, Lucida Grande, sans-serif
- Letter Spacing: 0.5px - 2px for elegant appearance

### Animations
- **Fade In** - 0.6s ease-in
- **Slide Up** - 0.6s ease-out
- **Slide Down** - 0.6s ease-out
- **Slide Left** - 0.6s ease-out
- **Slide Right** - 0.6s ease-out
- **Glow** - 2s infinite ease-in-out
- **Pulse** - 2s infinite ease-in-out

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: > 768px

## 🔐 State Management

The application uses Zustand for efficient state management with the following stores:

### Authentication
- Admin login/logout functionality
- Session persistence

### Reservations
- Create, read, update, delete reservations
- Status tracking (pending, confirmed, cancelled)

### Menu
- Menu items management
- Category filtering (appetizers, mains, desserts, drinks)
- Availability tracking

### Availability
- Table availability management
- Lounge seating capacity

## 🎯 Features in Detail

### Reservation System
- Date picker with minimum date validation
- Time selection
- Guest count (1-10)
- Seating type selection (Table or Lounge)
- Special requests field
- Email confirmation
- Admin confirmation workflow

### Menu Management
- Add/edit/delete menu items
- Categorize dishes
- Set pricing
- Toggle availability status
- Image support for each item

### Admin Dashboard
- Tabbed interface for organization
- Real-time data management
- Instant status updates
- Delete confirmations
- Form validation

## 🌐 Page Descriptions

### Home
Landing page featuring:
- Hero section with call-to-action buttons
- About section
- Feature highlights (Expert Chefs, Premium Selection, Elegant Ambiance, Prime Location)
- Call-to-action section

### Menu
Complete menu display with:
- Category-based filtering
- Menu item cards with images
- Price and availability indicators
- Descriptions for each dish

### Reservations
Booking system with:
- Comprehensive form with validation
- Date and time selection
- Guest count options
- Seating type choice
- Special requests field
- Instant confirmation modal

### Gallery
Image showcase with:
- Responsive grid layout
- Modal image viewer
- Featured image highlighting
- Hover effects

### Reviews
Customer testimonials featuring:
- Rating display (5 stars)
- Average rating calculation
- Review cards with guest names and dates
- Load more functionality

### Contact
Multi-channel communication with:
- Contact information cards
- Inquiry form
- Operating hours
- Location details
- Social media links

### Admin Login
Secure authentication with:
- Email/password validation
- Demo credentials display
- Error handling

### Admin Dashboard
Complete management system with:
- Reservation management (confirm, delete)
- Menu item management (add, edit, delete, toggle availability)
- Table availability tracking
- Responsive table layouts
- Confirmation modals

## 🎨 Component Library

### Reusable Components
- **Button** - Primary, secondary, danger, outline variants with sizes
- **Card** - Flexible container with hover effects
- **Modal** - Accessible dialog component with backdrop blur
- **Header** - Sticky navigation with mobile menu
- **Footer** - Multi-section footer with links

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "zustand": "^4.4.0"
}
```

## 🔧 Development

The project uses:
- **TypeScript** for type safety
- **Vite** for fast development and optimized builds
- **React Router** for client-side routing
- **Zustand** for lightweight state management
- **CSS3** with custom properties for theming

## 📄 License

This project is created for demonstration purposes.

## 👨‍💻 Author

Created as a luxury restaurant reservation system showcasing modern web development practices.

---

**Enjoy using Nanu's Spot! 🍽✦**
