import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import BookingCard from '../components/BookingCard';
import Loader from '../components/Loader';
import { Booking } from '../types';
import { Plus } from 'lucide-react';

const BookingList: React.FC = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past' | 'cancelled'>('all');
  const isLoggedIn = !!localStorage.getItem('user');

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    // Simulate fetching bookings
    const mockBookings: Booking[] = [
      {
        id: '1',
        bookingReference: 'SKY20260521001',
        flightId: '1',
        userId: 'user1',
        passengers: [
          {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@example.com',
            phone: '+1 (555) 000-0000',
            dateOfBirth: '1990-01-01',
            nationality: 'USA',
            passportNumber: 'A12345678',
            gender: 'male',
            type: 'adult',
          },
        ],
        totalPrice: 299,
        status: 'confirmed',
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        departureDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        tripType: 'oneway',
        flight: {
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
          available_seats: 12,
          amenities: ['WiFi', 'Meals'],
          rating: 4.5,
          image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=400&h=300&fit=crop',
        },
      },
      {
        id: '2',
        bookingReference: 'SKY20260510002',
        flightId: '2',
        userId: 'user1',
        passengers: [
          {
            firstName: 'Jane',
            lastName: 'Smith',
            email: 'jane@example.com',
            phone: '+1 (555) 000-0001',
            dateOfBirth: '1992-05-15',
            nationality: 'Canada',
            passportNumber: 'B87654321',
            gender: 'female',
            type: 'adult',
          },
        ],
        totalPrice: 399,
        status: 'confirmed',
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        departureDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        tripType: 'roundtrip',
      },
    ];

    setTimeout(() => {
      const savedBookings: Booking[] = JSON.parse(
        localStorage.getItem('bookings') || '[]'
      );
      const savedIds = new Set(savedBookings.map((booking) => booking.id));
      const demoBookings = mockBookings.filter((booking) => !savedIds.has(booking.id));

      setBookings([...savedBookings, ...demoBookings]);
      setLoading(false);
    }, 1000);
  }, [isLoggedIn, navigate]);

  const filteredBookings = bookings.filter((booking) => {
    const departDate = new Date(booking.departureDate);
    const now = new Date();

    switch (filter) {
      case 'upcoming':
        return departDate > now && booking.status !== 'cancelled';
      case 'past':
        return departDate <= now && booking.status !== 'cancelled';
      case 'cancelled':
        return booking.status === 'cancelled';
      default:
        return true;
    }
  });

  const handleViewDetails = (booking: Booking) => {
    navigate('/confirmation', {
      state: {
        bookingReference: booking.bookingReference,
        booking,
        flight: booking.flight,
        passengers: booking.passengers,
        totalPrice: booking.totalPrice,
      },
    });
  };

  const handleCancelBooking = (bookingId: string) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      const updatedBookings = bookings.map((b) =>
        b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
      );
      setBookings(updatedBookings);
      localStorage.setItem(
        'bookings',
        JSON.stringify(
          updatedBookings.filter((booking) => !['1', '2'].includes(booking.id))
        )
      );
    }
  };

  if (!isLoggedIn) {
    return null;
  }

  if (loading) {
    return <Loader fullScreen={false} size="large" />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-gray-900">My Bookings</h1>
          <Button
            onClick={() => navigate('/search')}
            icon={<Plus size={20} />}
          >
            New Booking
          </Button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {[
            { label: 'All', value: 'all' as const },
            { label: 'Upcoming', value: 'upcoming' as const },
            { label: 'Past', value: 'past' as const },
            { label: 'Cancelled', value: 'cancelled' as const },
          ].map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === value
                  ? 'bg-brand-dark text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Bookings Grid */}
        {filteredBookings.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onView={() => handleViewDetails(booking)}
                onCancel={() => handleCancelBooking(booking.id)}
              />
            ))}
          </div>
        ) : (
          <Card>
            <div className="text-center py-12">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                No bookings found
              </h3>
              <p className="text-gray-600 mb-6">
                You haven't made any bookings yet. Start exploring flights today!
              </p>
              <Button onClick={() => navigate('/search')}>
                Search Flights
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default BookingList;
