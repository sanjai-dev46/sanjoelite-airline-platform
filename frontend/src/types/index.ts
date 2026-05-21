// Flight Types
export interface Flight {
  id: string;
  airline: string;
  departure: {
    city: string;
    code: string;
    time: string;
    date: string;
    terminal?: string;
  };
  arrival: {
    city: string;
    code: string;
    time: string;
    date: string;
    terminal?: string;
  };
  duration: string;
  stops: number;
  aircraft: string;
  price: number;
  originalPrice?: number;
  available_seats: number;
  amenities: string[];
  rating: number;
  image: string;
}

// User Types
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth?: string;
  nationality?: string;
  passportNumber?: string;
}

// Passenger Types
export interface Passenger {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  nationality: string;
  passportNumber: string;
  gender: 'male' | 'female' | 'other';
  type: 'adult' | 'child' | 'infant';
}

// Booking Types
export interface Booking {
  id: string;
  bookingReference: string;
  flightId: string;
  flight?: Flight;
  userId: string;
  passengers: Passenger[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
  departureDate: string;
  returnDate?: string;
  tripType: 'oneway' | 'roundtrip' | 'multicity';
}

// Search Filters
export interface SearchFilters {
  tripType: 'oneway' | 'roundtrip' | 'multicity';
  departure: string;
  arrival: string;
  departureDate: string;
  returnDate?: string;
  passengers: {
    adults: number;
    children: number;
    infants: number;
  };
  cabinClass: 'economy' | 'business' | 'first';
}

// Payment Types
export interface PaymentDetails {
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

// Notification Types
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}
