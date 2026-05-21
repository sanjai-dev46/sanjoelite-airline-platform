import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import FlightCard from '../components/FlightCard';
import Loader from '../components/Loader';
import Card from '../components/Card';
import { flightService } from '../services/api';
import { Flight, SearchFilters } from '../types';
import { ArrowRight, DollarSign, Clock } from 'lucide-react';

const Search: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [sortBy, setSortBy] = useState<'price' | 'duration' | 'rating'>('price');
  const [searchFilters, setSearchFilters] = useState<SearchFilters | null>(
    location.state?.searchFilters || null
  );

  useEffect(() => {
    if (location.state?.searchFilters) {
      setSearchFilters(location.state.searchFilters);
      performSearch(location.state.searchFilters);
    }
  }, [location.state]);

  const performSearch = async (filters: SearchFilters) => {
    setLoading(true);
    setHasSearched(true);
    try {
      const response = await flightService.searchFlights(filters);
      if (response.success && response.data) {
        // Mock data if needed - in production this would come from backend
        const mockFlights: Flight[] = [
          {
            id: '1',
            airline: 'Sky Air',
            departure: {
              city: filters.departure,
              code: filters.departure.substring(0, 3).toUpperCase(),
              time: '08:00',
              date: filters.departureDate,
              terminal: 'A',
            },
            arrival: {
              city: filters.arrival,
              code: filters.arrival.substring(0, 3).toUpperCase(),
              time: '12:30',
              date: filters.departureDate,
              terminal: 'B',
            },
            duration: '4h 30m',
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
              city: filters.departure,
              code: filters.departure.substring(0, 3).toUpperCase(),
              time: '10:15',
              date: filters.departureDate,
              terminal: 'A',
            },
            arrival: {
              city: filters.arrival,
              code: filters.arrival.substring(0, 3).toUpperCase(),
              time: '14:45',
              date: filters.departureDate,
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
              city: filters.departure,
              code: filters.departure.substring(0, 3).toUpperCase(),
              time: '14:00',
              date: filters.departureDate,
              terminal: 'C',
            },
            arrival: {
              city: filters.arrival,
              code: filters.arrival.substring(0, 3).toUpperCase(),
              time: '18:30',
              date: filters.departureDate,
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

        setFlights(mockFlights);
      }
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (filters: SearchFilters) => {
    setSearchFilters(filters);
    performSearch(filters);
  };

  const handleFlightSelect = (flight: Flight) => {
    navigate(`/flights/${flight.id}`, { state: { flight, searchFilters } });
  };

  const sortedFlights = [...flights].sort((a, b) => {
    switch (sortBy) {
      case 'price':
        return a.price - b.price;
      case 'duration':
        const aDuration = parseInt(a.duration);
        const bDuration = parseInt(b.duration);
        return aDuration - bDuration;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>

        {hasSearched && (
          <>
            {/* Results Summary */}
            {searchFilters && (
              <Card className="mb-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      {searchFilters.departure} <ArrowRight className="inline mx-2" />{' '}
                      {searchFilters.arrival}
                    </h2>
                    <p className="text-gray-600">
                      {flights.length} flights found for{' '}
                      {new Date(searchFilters.departureDate).toLocaleDateString()} •{' '}
                      {searchFilters.passengers.adults +
                        searchFilters.passengers.children +
                        searchFilters.passengers.infants}{' '}
                      passenger
                      {searchFilters.passengers.adults +
                        searchFilters.passengers.children +
                        searchFilters.passengers.infants !==
                      1
                        ? 's'
                        : ''}
                    </p>
                  </div>

                  {/* Sort Options */}
                  <div className="flex gap-2">
                    {[
                      { label: 'Price', value: 'price' as const, icon: DollarSign },
                      { label: 'Duration', value: 'duration' as const, icon: Clock },
                      {
                        label: 'Rating',
                        value: 'rating' as const,
                        icon: (props: any) => (
                          <svg
                            {...props}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ),
                      },
                    ].map(({ label, value, icon: Icon }: { label: string; value: 'price' | 'duration' | 'rating'; icon: any }) => (
                      <button
                        key={value}
                        onClick={() => setSortBy(value)}
                        className={`flex items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                          sortBy === value
                            ? 'bg-brand-dark text-white'
                            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <Icon size={16} />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </Card>
            )}

            {/* Loading State */}
            {loading && <Loader fullScreen={false} size="large" />}

            {/* Flights List */}
            {!loading && (
              <>
                {sortedFlights.length > 0 ? (
                  <div className="space-y-4">
                    {sortedFlights.map((flight) => (
                      <FlightCard
                        key={flight.id}
                        flight={flight}
                        onSelect={handleFlightSelect}
                        actionText="Book"
                      />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <div className="text-center py-12">
                      <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                        No flights found
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Try adjusting your search filters to find available flights.
                      </p>
                    </div>
                  </Card>
                )}
              </>
            )}
          </>
        )}

        {!hasSearched && (
          <Card>
            <div className="text-center py-12">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                Search for flights
              </h3>
              <p className="text-gray-600">
                Use the search bar above to find and compare available flights.
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Search;
