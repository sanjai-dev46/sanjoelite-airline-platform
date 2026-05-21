import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import Loader from '../components/Loader';
import { flightService } from '../services/api';
import { Flight, SearchFilters } from '../types';
import {
  Plane,
  Wifi,
  Utensils,
  Tv,
  Award,
  ArrowRight,
} from 'lucide-react';

const FlightDetails: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { flightId } = useParams();
  const [flight, setFlight] = useState<Flight | null>(location.state?.flight || null);
  const [loading, setLoading] = useState(!location.state?.flight && !!flightId);
  const searchFilters: SearchFilters | undefined = location.state?.searchFilters;

  useEffect(() => {
    if (flight || !flightId) {
      return;
    }

    const loadFlight = async () => {
      setLoading(true);
      const response = await flightService.getFlightById(flightId);
      if (response.success && response.data) {
        setFlight(response.data);
      }
      setLoading(false);
    };

    loadFlight();
  }, [flight, flightId]);


  if (loading) {
    return <Loader fullScreen={false} size="large" />;
  }

  if (!flight) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <Card>
            <div className="text-center py-12">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                No flight selected
              </h3>
              <p className="text-gray-600 mb-4">
                Please select a flight from the search results.
              </p>
              <Button onClick={() => navigate('/search')}>Back to Search</Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const amenityIcons: Record<string, React.ReactNode> = {
    WiFi: <Wifi size={20} />,
    Meals: <Utensils size={20} />,
    Entertainment: <Tv size={20} />,
    'Premium Meals': <Utensils size={20} />,
    'Priority Boarding': <Award size={20} />,
  };

  const handleProceedToBooking = () => {
    navigate('/booking', {
      state: {
        flight,
        searchFilters,
      },
    });
  };

  const totalPassengers =
    (searchFilters?.passengers.adults || 1) +
    (searchFilters?.passengers.children || 0) +
    (searchFilters?.passengers.infants || 0);
  const totalPrice = flight.price * totalPassengers;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => navigate('/search')}
          >
            ← Back to Search
          </Button>
        </div>

        {/* Flight Info Card */}
        <Card className="mb-8">
          <div className="flex flex-col md:flex-row gap-6 mb-6">
            {/* Image */}
            <div className="md:w-1/3">
              <img
                src={flight.image}
                alt={flight.airline}
                className="w-full h-48 md:h-64 object-cover rounded-lg"
              />
            </div>

            {/* Details */}
            <div className="md:w-2/3">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {flight.airline}
              </h1>

              {/* Route */}
              <div className="flex items-center gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-600">Departure</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {flight.departure.code}
                  </p>
                  <p className="text-sm text-gray-600">{flight.departure.city}</p>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-center gap-2 text-gray-400 mb-2">
                    <Plane size={20} />
                  </div>
                  <p className="text-center text-sm text-gray-600">{flight.duration}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Arrival</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {flight.arrival.code}
                  </p>
                  <p className="text-sm text-gray-600">{flight.arrival.city}</p>
                </div>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                <div>
                  <p className="text-sm text-gray-600">Aircraft</p>
                  <p className="font-semibold text-gray-900">{flight.aircraft}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="font-semibold text-gray-900">{flight.duration}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Stops</p>
                  <p className="font-semibold text-gray-900">
                    {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop(s)`}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Available Seats</p>
                  <p className="font-semibold text-gray-900">
                    {flight.available_seats} seats
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="border-t border-gray-200 pt-6">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-600">Price per Passenger</p>
                <p className="text-2xl font-bold text-brand-dark">${flight.price}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Passengers</p>
                <p className="text-2xl font-bold text-gray-900">{totalPassengers}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Total Price</p>
                <p className="text-2xl font-bold text-brand-dark">${totalPrice}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Amenities Card */}
        {flight.amenities.length > 0 && (
          <Card className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Amenities Included
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {flight.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="text-brand-dark">
                    {amenityIcons[amenity] || <Award size={20} />}
                  </div>
                  <span className="text-gray-700">{amenity}</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Rating Card */}
        <Card className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Customer Rating</p>
              <p className="text-4xl font-bold text-brand-dark">
                {flight.rating.toFixed(1)}
              </p>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-6 h-6 ${
                    i < Math.round(flight.rating) ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
        </Card>

        {/* Booking Summary and CTA */}
        <Card>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total for {totalPassengers} passenger(s)</p>
              <p className="text-3xl font-bold text-brand-dark">${totalPrice}</p>
            </div>
            <Button
              size="large"
              onClick={handleProceedToBooking}
              icon={<ArrowRight size={20} />}
            >
              Proceed to Booking
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default FlightDetails;
