const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Sanjo Backend is running!' });
});

// ============ FLIGHTS API ============
const flightsData = [
  {
    id: '1',
    airline: 'Sky Air',
    departure: {
      city: 'New York',
      code: 'JFK',
      time: '08:00',
      date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      terminal: 'A',
    },
    arrival: {
      city: 'Los Angeles',
      code: 'LAX',
      time: '12:30',
      date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      terminal: 'B',
    },
    duration: '5h 30m',
    stops: 0,
    aircraft: 'Boeing 787',
    price: 299,
    originalPrice: 399,
    available_seats: 12,
    amenities: ['WiFi', 'Meals', 'Entertainment'],
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=400&h=300&fit=crop',
  },
  {
    id: '2',
    airline: 'Elite Airways',
    departure: {
      city: 'New York',
      code: 'JFK',
      time: '10:15',
      date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      terminal: 'A',
    },
    arrival: {
      city: 'Los Angeles',
      code: 'LAX',
      time: '14:45',
      date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      terminal: 'B',
    },
    duration: '4h 30m',
    stops: 1,
    aircraft: 'Airbus A320',
    price: 199,
    available_seats: 25,
    amenities: ['WiFi', 'Snacks'],
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=400&h=300&fit=crop',
  },
  {
    id: '3',
    airline: 'Premium Jet',
    departure: {
      city: 'New York',
      code: 'JFK',
      time: '14:00',
      date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      terminal: 'C',
    },
    arrival: {
      city: 'Los Angeles',
      code: 'LAX',
      time: '18:30',
      date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      terminal: 'A',
    },
    duration: '4h 30m',
    stops: 0,
    aircraft: 'Boeing 737',
    price: 349,
    available_seats: 5,
    amenities: ['WiFi', 'Premium Meals', 'Entertainment', 'Priority Boarding'],
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=400&h=300&fit=crop',
  },
];

// Get all flights
app.get('/api/flights', (req, res) => {
  res.json({ success: true, data: flightsData });
});

// Get flight by ID
app.get('/api/flights/:id', (req, res) => {
  const flight = flightsData.find(f => f.id === req.params.id);
  if (!flight) {
    return res.status(404).json({ success: false, message: 'Flight not found' });
  }
  res.json({ success: true, data: flight });
});

// Search flights
app.post('/api/flights/search', (req, res) => {
  const { departure, arrival, departureDate } = req.body;
  
  if (!departure || !arrival || !departureDate) {
    return res.status(400).json({ 
      success: false, 
      message: 'Missing required search parameters' 
    });
  }

  // Return mock search results
  res.json({ 
    success: true, 
    data: flightsData,
    message: `Found ${flightsData.length} flights` 
  });
});

// Get popular flights
app.get('/api/flights/popular', (req, res) => {
  res.json({ success: true, data: flightsData.slice(0, 3) });
});

// ============ BOOKINGS API ============
let bookingsData = [];

// Create booking
app.post('/api/bookings', (req, res) => {
  const {
    flightId,
    flight,
    passengers,
    totalPrice,
    userId,
    departureDate,
    returnDate,
    tripType,
  } = req.body;

  if (!flightId || !passengers || !totalPrice) {
    return res.status(400).json({ 
      success: false, 
      message: 'Missing required booking information' 
    });
  }

  const booking = {
    id: 'BOOK' + Date.now(),
    bookingReference: 'SKY' + Date.now(),
    flightId,
    flight,
    userId: userId || 'guest',
    passengers,
    totalPrice,
    status: 'pending',
    createdAt: new Date().toISOString(),
    departureDate: departureDate || flight?.departure?.date || new Date().toISOString(),
    returnDate,
    tripType: tripType || 'oneway',
  };

  bookingsData.push(booking);

  res.json({ 
    success: true, 
    message: 'Booking created successfully',
    data: booking 
  });
});

// Get booking by ID
app.get('/api/bookings/:id', (req, res) => {
  const booking = bookingsData.find(b => b.id === req.params.id);
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }
  res.json({ success: true, data: booking });
});

// Get user bookings
app.get('/api/bookings/user/:userId', (req, res) => {
  const userBookings = bookingsData.filter(b => b.userId === req.params.userId);
  res.json({ success: true, data: userBookings });
});

// Update booking
app.patch('/api/bookings/:id', (req, res) => {
  const booking = bookingsData.find(b => b.id === req.params.id);
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }
  
  const updatedBooking = { ...booking, ...req.body };
  bookingsData = bookingsData.map(b => b.id === req.params.id ? updatedBooking : b);
  
  res.json({ success: true, data: updatedBooking });
});

// Cancel booking
app.post('/api/bookings/:id/cancel', (req, res) => {
  const booking = bookingsData.find(b => b.id === req.params.id);
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }

  booking.status = 'cancelled';
  res.json({ success: true, message: 'Booking cancelled', data: booking });
});

// ============ USERS API ============
let usersData = [
  {
    id: 'user1',
    email: 'demo@example.com',
    password: 'password123',
    name: 'John Doe',
  },
];

// Register user
app.post('/api/users/register', (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ 
      success: false, 
      message: 'Missing required fields' 
    });
  }

  // Check if user exists
  if (usersData.find(u => u.email === email)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email already registered' 
    });
  }

  const user = {
    id: 'user' + Date.now(),
    email,
    password, // In production, this should be hashed
    name,
  };

  usersData.push(user);

  res.json({ 
    success: true, 
    message: 'User registered successfully',
    data: { id: user.id, email: user.email, name: user.name } 
  });
});

// Login user
app.post('/api/users/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email and password required' 
    });
  }

  const user = usersData.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ 
      success: false, 
      message: 'Invalid credentials' 
    });
  }

  res.json({ 
    success: true, 
    message: 'Login successful',
    data: { 
      id: user.id, 
      email: user.email, 
      name: user.name,
      token: 'mock-token-' + Date.now()
    } 
  });
});

// Get user profile
app.get('/api/users/:id', (req, res) => {
  const user = usersData.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }
  
  res.json({ 
    success: true, 
    data: { id: user.id, email: user.email, name: user.name } 
  });
});

// Update user profile
app.patch('/api/users/:id', (req, res) => {
  const user = usersData.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  const updatedUser = { ...user, ...req.body };
  usersData = usersData.map(u => u.id === req.params.id ? updatedUser : u);

  res.json({ 
    success: true, 
    data: { id: updatedUser.id, email: updatedUser.email, name: updatedUser.name } 
  });
});

// ============ PAYMENTS API ============
app.post('/api/payments', (req, res) => {
  const { bookingId, cardNumber, amount } = req.body;

  if (!bookingId || !cardNumber || !amount) {
    return res.status(400).json({ 
      success: false, 
      message: 'Missing payment information' 
    });
  }

  // Simulate payment processing
  const payment = {
    id: 'PAY' + Date.now(),
    bookingId,
    amount,
    status: 'completed',
    transactionId: 'TXN' + Date.now(),
    createdAt: new Date().toISOString(),
  };

  const booking = bookingsData.find(b => b.id === bookingId);
  if (booking) {
    booking.status = 'confirmed';
    booking.paymentId = payment.id;
    booking.transactionId = payment.transactionId;
  }

  res.json({ 
    success: true, 
    message: 'Payment processed successfully',
    data: payment 
  });
});

// Verify payment
app.get('/api/payments/:transactionId/verify', (req, res) => {
  res.json({ 
    success: true, 
    data: { 
      transactionId: req.params.transactionId, 
      status: 'verified' 
    } 
  });
});

// ============ ERROR HANDLER ============
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ 
    success: false, 
    message: 'Internal server error',
    error: err.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Sanjo Backend Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
  console.log(`\nAvailable endpoints:`);
  console.log(`  GET    /api/health`);
  console.log(`  GET    /api/flights`);
  console.log(`  POST   /api/flights/search`);
  console.log(`  POST   /api/bookings`);
  console.log(`  GET    /api/bookings/:id`);
  console.log(`  POST   /api/users/register`);
  console.log(`  POST   /api/users/login`);
  console.log(`  POST   /api/payments`);
});

module.exports = app;
