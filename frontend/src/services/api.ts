import { Flight, Booking, SearchFilters, ApiResponse } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

// Helper function for API calls
async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || 'An error occurred',
        error: data.error,
      };
    }

    return {
      success: true,
      message: data.message || 'Success',
      data: data.data,
    };
  } catch (error) {
    return {
      success: false,
      message: 'Network error',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

// Flight Services
export const flightService = {
  // Get all flights with optional filters
  getFlights: async (filters?: Partial<SearchFilters>) => {
    let query = '';
    if (filters) {
      query = new URLSearchParams(
        Object.entries(filters)
          .filter(([_, value]) => value !== undefined && value !== null)
          .map(([key, value]) => [key, String(value)])
      ).toString();
    }
    return apiCall<Flight[]>(`/flights${query ? `?${query}` : ''}`);
  },

  // Get flight by ID
  getFlightById: async (flightId: string) => {
    return apiCall<Flight>(`/flights/${flightId}`);
  },

  // Search flights
  searchFlights: async (filters: SearchFilters) => {
    return apiCall<Flight[]>('/flights/search', {
      method: 'POST',
      body: JSON.stringify(filters),
    });
  },

  // Get popular flights (home page)
  getPopularFlights: async () => {
    return apiCall<Flight[]>('/flights/popular');
  },
};

// Booking Services
export const bookingService = {
  // Create a new booking
  createBooking: async (booking: Partial<Booking>) => {
    return apiCall<Booking>('/bookings', {
      method: 'POST',
      body: JSON.stringify(booking),
    });
  },

  // Get booking details
  getBooking: async (bookingId: string) => {
    return apiCall<Booking>(`/bookings/${bookingId}`);
  },

  // Get user bookings
  getUserBookings: async (userId: string) => {
    return apiCall<Booking[]>(`/bookings/user/${userId}`);
  },

  // Update booking
  updateBooking: async (bookingId: string, updates: Partial<Booking>) => {
    return apiCall<Booking>(`/bookings/${bookingId}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  },

  // Cancel booking
  cancelBooking: async (bookingId: string) => {
    return apiCall<Booking>(`/bookings/${bookingId}/cancel`, {
      method: 'POST',
    });
  },
};

// User Services
export const userService = {
  // Register user
  register: async (email: string, password: string, name: string) => {
    return apiCall<any>('/users/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });
  },

  // Login user
  login: async (email: string, password: string) => {
    return apiCall<any>('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  // Get user profile
  getProfile: async (userId: string) => {
    return apiCall<any>(`/users/${userId}`);
  },

  // Update user profile
  updateProfile: async (userId: string, updates: any) => {
    return apiCall<any>(`/users/${userId}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  },

  // Logout
  logout: async () => {
    return apiCall<any>('/users/logout', {
      method: 'POST',
    });
  },
};

// Payment Services
export const paymentService = {
  // Process payment
  processPayment: async (bookingId: string, paymentDetails: any) => {
    return apiCall<any>('/payments', {
      method: 'POST',
      body: JSON.stringify({ bookingId, ...paymentDetails }),
    });
  },

  // Verify payment
  verifyPayment: async (transactionId: string) => {
    return apiCall<any>(`/payments/${transactionId}/verify`);
  },
};

// Health check
export const healthCheck = async () => {
  return apiCall<any>('/health');
};
