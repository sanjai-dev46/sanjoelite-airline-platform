# SkyElite - Airline Booking System

A complete, production-quality airline booking application built with React + Vite (frontend) and Node.js + Express (backend).

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### 1. Setup Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on: **http://localhost:5000**

### 2. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: **http://localhost:5174** (or **http://localhost:5173**)

## 📁 Project Structure

### Frontend (`/frontend`)

```
frontend/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Loader.tsx
│   │   ├── FlightCard.tsx
│   │   ├── SearchBar.tsx
│   │   ├── BookingCard.tsx
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── HeroSection.tsx (Legacy)
│   ├── pages/                # Route pages
│   │   ├── Home.tsx          # Landing page with hero & popular flights
│   │   ├── Search.tsx        # Flight search & results page
│   │   ├── FlightDetails.tsx # Flight information page
│   │   ├── Booking.tsx       # Multi-step booking form
│   │   ├── Payment.tsx       # Payment processing page
│   │   ├── Confirmation.tsx  # Booking confirmation
│   │   ├── BookingList.tsx   # User's bookings dashboard
│   │   ├── Login.tsx         # User login page
│   │   └── Register.tsx      # User registration page
│   ├── types/                # TypeScript type definitions
│   │   └── index.ts
│   ├── services/             # API services
│   │   └── api.ts
│   ├── context/              # State management (extensible)
│   ├── utils/                # Utility functions
│   ├── hooks/                # Custom React hooks
│   ├── App.tsx               # Main app with routing
│   ├── main.tsx              # React DOM entry point
│   └── index.css             # Global styles
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json

```

### Backend (`/backend`)

```
backend/
├── server.js                 # Main server file with all routes
├── routes/                   # (Extensible) API route handlers
├── controllers/              # (Extensible) Business logic
├── models/                   # (Extensible) Data models
├── middleware/               # (Extensible) Custom middleware
├── package.json
└── .env (create this file)
```

## 🎨 Features Implemented

### ✅ User Interface
- **Responsive Design** - Mobile, tablet, desktop support
- **Modern UI** - Tailwind CSS + Material-UI components
- **Professional Colors** - Dark blue (#202A36) brand color with gray accents
- **Smooth Animations** - Hover effects, transitions, loading states
- **Accessible Components** - ARIA labels, semantic HTML, keyboard navigation

### ✅ Pages & Components

1. **Home Page** (`/`)
   - Video hero section with overlaid content
   - Call-to-action buttons
   - "Why Choose Us" feature cards
   - Popular flights grid
   - Newsletter subscription section
   - Integrated search bar

2. **Search Flights** (`/search`)
   - Advanced search form with:
     - Trip type (round-trip, one-way)
     - Departure/arrival cities
     - Passenger count (adults, children, infants)
     - Cabin class selection
     - Date picker
   - Search results with:
     - Flight cards with details
     - Multiple sort options (price, duration, rating)
     - Filter capabilities
   - Responsive flight listing

3. **Flight Details** (`/flight-details`)
   - Detailed flight information
   - Aircraft & route information
   - Price breakdown
   - Amenities listing
   - Customer ratings
   - Passenger count summary
   - Booking CTA

4. **Booking Flow** (Multi-step)
   - Step 1: **Passenger Details** (`/booking`)
     - Passenger information forms
     - Contact details collection
     - Type selection (adult/child/infant)
   - Step 2: **Review & Confirm**
     - Booking summary
     - Passenger list review
     - Pricing breakdown
   
5. **Payment** (`/payment`)
   - Credit card form
   - Billing address collection
   - Real-time formatting (card number, expiry)
   - Order summary panel
   - Security indicators
   - Payment processing simulation

6. **Confirmation** (`/confirmation`)
   - Success message
   - Booking reference display
   - Flight details recap
   - Passenger list
   - Next steps guide
   - Download/Email options

7. **My Bookings** (`/bookings`)
   - User dashboard (requires login)
   - Booking list with filters:
     - All bookings
     - Upcoming flights
     - Past flights
     - Cancelled bookings
   - Booking cards with:
     - Status indicators
     - Quick actions (View, Cancel)
     - Price and date info

8. **Authentication**
   - **Login** (`/login`)
     - Email/password form
     - Demo credentials
     - Remember me checkbox
     - Forgot password link
   - **Register** (`/register`)
     - Full registration form
     - Terms & conditions
     - Validation

9. **Navigation**
   - **Navbar** - Sticky header with:
     - Logo/branding
     - Navigation links
     - Mobile responsive menu
     - User account menu (when logged in)
     - Logout button
   - **Footer** - Comprehensive with:
     - Brand info
     - Quick links
     - Support links
     - Contact information
     - Social media links
     - Copyright

### ✅ Components (Reusable)

| Component | Purpose | Props |
|-----------|---------|-------|
| **Button** | Primary CTA element | variant, size, loading, fullWidth, icon |
| **Input** | Form input fields | label, error, helperText, icon, fullWidth |
| **Card** | Content container | children, hover, onClick, className |
| **Modal** | Dialog/popup overlay | isOpen, onClose, title, children, size, footer |
| **Loader** | Loading spinner | size, fullScreen |
| **FlightCard** | Flight result item | flight, onSelect, actionText |
| **SearchBar** | Flight search form | onSearch, loading |
| **BookingCard** | Booking summary item | booking, onView, onCancel |

### ✅ Backend API Endpoints

#### Health Check
- `GET /api/health` - Server status

#### Flights
- `GET /api/flights` - Get all flights
- `GET /api/flights/:id` - Get flight details
- `POST /api/flights/search` - Search flights by criteria
- `GET /api/flights/popular` - Get popular flights

#### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/:id` - Get booking details
- `GET /api/bookings/user/:userId` - Get user's bookings
- `PATCH /api/bookings/:id` - Update booking
- `POST /api/bookings/:id/cancel` - Cancel booking

#### Users
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/:id` - Get user profile
- `PATCH /api/users/:id` - Update user profile

#### Payments
- `POST /api/payments` - Process payment
- `GET /api/payments/:transactionId/verify` - Verify payment

## 🛠 Technology Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Vite** - Build tool & dev server
- **Lucide React** - Icon library
- **Material-UI** - Component library

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **CORS** - Cross-origin support
- **dotenv** - Environment variables

## 🔐 Authentication

### Demo Credentials
```
Email: demo@example.com
Password: password123
```

**Note:** Authentication is currently mocked. For production:
- Implement JWT tokens
- Hash passwords with bcryptjs
- Use MongoDB/Database for persistent storage
- Add proper error handling

## 🧪 Testing the Application

1. **Open Frontend**: http://localhost:5174
2. **Test Home Page**: 
   - See hero section with video background
   - Scroll to search bar
   - Click "Explore Flights" button
3. **Search for Flights**:
   - Fill search form
   - Click "Search Flights"
   - View results with sorting
4. **Book a Flight**:
   - Select a flight
   - View details
   - Enter passenger information
   - Review booking
   - Process payment
   - See confirmation
5. **View My Bookings**:
   - Login with demo credentials
   - Go to "My Bookings"
   - View booking history

## 📱 Responsive Design

All pages are fully responsive:
- **Mobile** (< 640px) - Single column, stacked layout
- **Tablet** (640px - 1024px) - Two column, optimized grid
- **Desktop** (> 1024px) - Full multi-column layout

## 🎯 Design System

### Colors
- **Primary**: #202A36 (Dark Blue)
- **Primary Hover**: #1a2229 (Darker Blue)
- **Secondary**: Gray scale
- **Accent**: Green (success), Red (error), Yellow (warning)

### Typography
- **Font**: Inter, sans-serif
- **Sizes**: Small (sm), Base (md), Large (lg), Extra-large (xl)
- **Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)

### Spacing
- Consistent 8px-based spacing system
- Padding, margin, gap using Tailwind utilities
- Proper component alignment with flexbox/grid

## 🚀 Production Deployment

### Frontend
```bash
npm run build
# Output in /dist directory
# Deploy to Vercel, Netlify, AWS S3, etc.
```

### Backend
```bash
npm start
# Runs on specified PORT environment variable
# Deploy to Heroku, AWS EC2, DigitalOcean, etc.
```

## 📋 File Changes Summary

### New Files Created
1. **Component Files** (9 components)
   - Button, Input, Card, Modal, Loader, FlightCard, SearchBar, BookingCard, Navbar, Footer

2. **Page Files** (9 pages)
   - Home, Search, FlightDetails, Booking, Payment, Confirmation, BookingList, Login, Register

3. **Supporting Files**
   - types/index.ts - TypeScript definitions
   - services/api.ts - API client service
   - Updated App.tsx with routing

4. **Backend Enhancement**
   - Completely rewritten server.js with full API routes
   - Added flight, booking, user, and payment endpoints

### Modified Files
1. **frontend/src/App.tsx**
   - Added React Router setup
   - Imported all pages
   - Created route structure

2. **backend/server.js**
   - Added comprehensive API endpoints
   - Implemented mock data
   - Added proper error handling

## 🔄 Data Flow

```
User Opens App
    ↓
Home Page (Search Bar)
    ↓
Search Results Page
    ↓
Select Flight → Flight Details Page
    ↓
Proceed to Booking → Booking Page (Passenger Info)
    ↓
Review & Continue → Payment Page
    ↓
Process Payment → Confirmation Page
    ↓
View Bookings → My Bookings Page (after login)
```

## 🎓 Learning Resources

### React
- https://react.dev
- https://reactrouter.org

### Tailwind CSS
- https://tailwindcss.com
- https://ui.shadcn.com

### TypeScript
- https://www.typescriptlang.org
- https://www.typescriptlang.org/docs

### Vite
- https://vitejs.dev

## 📞 Support

For issues or questions:
1. Check the browser console for errors (F12)
2. Check the backend console for API errors
3. Verify both servers are running
4. Clear browser cache and reload

## ✨ Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Real payment processing (Stripe/PayPal)
- [ ] Email notifications
- [ ] SMS alerts
- [ ] Loyalty program
- [ ] Seat selection map
- [ ] Baggage management
- [ ] Travel insurance
- [ ] Dynamic pricing
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Progressive Web App (PWA)
- [ ] Advanced search filters
- [ ] User profiles & saved flights
- [ ] Admin dashboard

## 📄 License

This project is created for educational purposes.

---

**Enjoy your SkyElite booking experience! ✈️**
