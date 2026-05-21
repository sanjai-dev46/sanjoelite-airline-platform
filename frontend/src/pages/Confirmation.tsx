import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { CheckCircle, Download, Mail, Home, Plane } from 'lucide-react';

const Confirmation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingReference = location.state?.bookingReference;
  const flight = location.state?.flight;
  const passengers = location.state?.passengers;
  const totalPrice = location.state?.totalPrice;
  const [showEmail, setShowEmail] = useState(false);

  useEffect(() => {
    // Simulate sending confirmation email
    if (passengers?.[0]?.email) {
      setTimeout(() => {
        setShowEmail(true);
      }, 1000);
    }
  }, [passengers]);

  if (!bookingReference) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <Card>
            <div className="text-center py-12">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                Invalid confirmation
              </h3>
              <Button onClick={() => navigate('/')}>Back to Home</Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Success Message */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <CheckCircle className="w-16 h-16 text-green-500" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Your flight has been successfully booked.
          </p>
        </div>

        {/* Booking Reference Card */}
        <Card className="mb-8 border-2 border-green-500 bg-green-50">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Booking Reference</p>
            <p className="text-4xl font-bold text-gray-900 font-mono mb-2">
              {bookingReference}
            </p>
            <p className="text-sm text-gray-600">
              Keep this reference for check-in and support inquiries
            </p>
            <div className="flex gap-2 justify-center mt-4">
              <Button
                size="small"
                variant="secondary"
                icon={<Download size={16} />}
                onClick={() => window.print()}
              >
                Download
              </Button>
              <Button
                size="small"
                variant="secondary"
                icon={<Mail size={16} />}
                onClick={() => alert('Email sent to: ' + passengers?.[0]?.email)}
              >
                Email
              </Button>
            </div>
          </div>
        </Card>

        {/* Flight Details */}
        {flight && (
          <Card className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Plane size={28} className="text-brand-dark" />
              Flight Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {/* Departure */}
              <div className="text-center md:text-left">
                <p className="text-sm text-gray-600 mb-2">Departure</p>
                <p className="text-3xl font-bold text-gray-900">
                  {flight.departure.code}
                </p>
                <p className="text-lg font-semibold text-gray-700">
                  {flight.departure.time}
                </p>
                <p className="text-sm text-gray-600">
                  {new Date(flight.departure.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              {/* Duration */}
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-4">Duration</p>
                <div className="flex items-center justify-center gap-2">
                  <div className="flex-1 h-1 bg-brand-dark"></div>
                  <Plane size={24} className="text-brand-dark" />
                  <div className="flex-1 h-1 bg-brand-dark"></div>
                </div>
                <p className="text-sm font-semibold text-gray-900 mt-4">
                  {flight.duration}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  {flight.stops === 0
                    ? 'Non-stop'
                    : `${flight.stops} stop${flight.stops !== 1 ? 's' : ''}`}
                </p>
              </div>

              {/* Arrival */}
              <div className="text-center md:text-right">
                <p className="text-sm text-gray-600 mb-2">Arrival</p>
                <p className="text-3xl font-bold text-gray-900">
                  {flight.arrival.code}
                </p>
                <p className="text-lg font-semibold text-gray-700">
                  {flight.arrival.time}
                </p>
                <p className="text-sm text-gray-600">
                  {flight.aircraft}
                </p>
              </div>
            </div>

            {/* Airline Info */}
            <div className="border-t border-gray-200 pt-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Airline</p>
                  <p className="font-semibold text-gray-900">{flight.airline}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Aircraft</p>
                  <p className="font-semibold text-gray-900">{flight.aircraft}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Price (per person)</p>
                  <p className="font-semibold text-gray-900">${flight.price}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Total</p>
                  <p className="font-bold text-brand-dark text-lg">${totalPrice}</p>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Passengers */}
        {passengers && passengers.length > 0 && (
          <Card className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Passengers</h2>

            <div className="space-y-3">
              {passengers.map((passenger: any, index: number) => (
                <div key={passenger.id} className="flex justify-between items-center pb-3 border-b border-gray-200 last:border-b-0">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {index + 1}. {passenger.firstName} {passenger.lastName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {passenger.type === 'adult' ? 'Adult' : 'Child'} •{' '}
                      {passenger.passportNumber || 'No passport'}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
                    Confirmed
                  </span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Next Steps */}
        <Card className="mb-8 bg-blue-50 border-2 border-blue-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            What's Next?
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </span>
              <span>
                Check your email for booking confirmation and flight details
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </span>
              <span>
                Online check-in opens 24 hours before departure
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </span>
              <span>
                Arrive at the airport 2-3 hours before departure
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </span>
              <span>
                Keep your booking reference handy for check-in
              </span>
            </li>
          </ul>
        </Card>

        {/* Confirmation Email Status */}
        {showEmail && (
          <Card className="mb-8 bg-green-50 border-2 border-green-200">
            <div className="flex items-center gap-3">
              <Mail size={24} className="text-green-600" />
              <div>
                <p className="font-semibold text-gray-900">
                  Confirmation email sent
                </p>
                <p className="text-sm text-gray-600">
                  Check your inbox for flight details and booking confirmation
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            fullWidth
            onClick={() => navigate('/bookings')}
            icon={<Plane size={20} />}
            variant="outline"
          >
            View My Bookings
          </Button>
          <Button
            fullWidth
            onClick={() => navigate('/')}
            icon={<Home size={20} />}
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
