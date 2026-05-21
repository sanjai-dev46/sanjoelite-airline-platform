import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { Flight, Passenger, SearchFilters } from '../types';
import { CreditCard, Lock, ArrowRight } from 'lucide-react';
import { bookingService, paymentService } from '../services/api';

const Payment: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const flight: Flight = location.state?.flight;
  const passengers: Passenger[] = location.state?.passengers;
  const totalPrice = location.state?.totalPrice;
  const searchFilters: SearchFilters = location.state?.searchFilters;

  const [cardData, setCardData] = useState({
    cardHolder: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });
  const [billingAddress, setBillingAddress] = useState({
    address: '',
    city: '',
    state: '',
    zip: '',
    country: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!flight || !passengers || !totalPrice) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <Card>
            <div className="text-center py-12">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                Invalid payment session
              </h3>
              <Button onClick={() => navigate('/search')}>Back to Search</Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const handlePayment = async () => {
    setError('');

    if (
      !cardData.cardHolder ||
      !cardData.cardNumber ||
      !cardData.expiryDate ||
      !cardData.cvv ||
      !billingAddress.address ||
      !billingAddress.city ||
      !billingAddress.state ||
      !billingAddress.zip ||
      !billingAddress.country
    ) {
      setError('Please fill in all payment and billing details');
      return;
    }

    setLoading(true);
    try {
      const storedUser = localStorage.getItem('user');
      const user = storedUser ? JSON.parse(storedUser) : null;
      const completedPassengers = passengers as Passenger[];

      const bookingResponse = await bookingService.createBooking({
        flightId: flight.id,
        flight,
        userId: user?.id || 'guest',
        passengers: completedPassengers,
        totalPrice,
        status: 'pending',
        departureDate: flight.departure.date,
        returnDate: searchFilters?.returnDate,
        tripType: searchFilters?.tripType || 'oneway',
      });

      if (!bookingResponse.success || !bookingResponse.data) {
        throw new Error(bookingResponse.message || 'Could not create booking');
      }

      const paymentResponse = await paymentService.processPayment(
        bookingResponse.data.id,
        {
          ...cardData,
          cardNumber: cardData.cardNumber.replace(/\s/g, ''),
          amount: totalPrice,
          billingAddress,
        }
      );

      if (!paymentResponse.success || !paymentResponse.data) {
        throw new Error(paymentResponse.message || 'Payment could not be processed');
      }

      const confirmedBooking = {
        ...bookingResponse.data,
        flight,
        status: 'confirmed' as const,
      };
      const savedBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
      localStorage.setItem(
        'bookings',
        JSON.stringify([confirmedBooking, ...savedBookings])
      );

      navigate('/confirmation', {
        state: {
          bookingReference: bookingResponse.data.bookingReference,
          booking: confirmedBooking,
          payment: paymentResponse.data,
          flight,
          passengers: completedPassengers,
          totalPrice,
          searchFilters,
        },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'cardNumber') {
      formattedValue = value
        .replace(/\s/g, '')
        .replace(/(\d{4})/g, '$1 ')
        .trim();
    } else if (name === 'expiryDate') {
      formattedValue = value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '$1/$2')
        .slice(0, 5);
    } else if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3);
    }

    setCardData((prev) => ({
      ...prev,
      [name]: formattedValue,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => navigate(-1)}
          >
            ← Back
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Payment Information
            </h2>

            {/* Card Details */}
            <Card className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <CreditCard size={24} className="text-brand-dark" />
                Card Details
              </h3>

              <div className="space-y-4">
                <Input
                  label="Card Holder Name *"
                  placeholder="John Doe"
                  value={cardData.cardHolder}
                  onChange={(e) =>
                    setCardData((prev) => ({
                      ...prev,
                      cardHolder: e.target.value,
                    }))
                  }
                  fullWidth
                />

                <Input
                  label="Card Number *"
                  placeholder="1234 5678 9012 3456"
                  name="cardNumber"
                  value={cardData.cardNumber}
                  onChange={handleCardChange}
                  fullWidth
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Expiry Date *"
                    placeholder="MM/YY"
                    name="expiryDate"
                    value={cardData.expiryDate}
                    onChange={handleCardChange}
                  />
                  <Input
                    label="CVV *"
                    placeholder="123"
                    name="cvv"
                    value={cardData.cvv}
                    onChange={handleCardChange}
                  />
                </div>
              </div>
            </Card>

            {error && (
              <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Billing Address */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Billing Address
              </h3>

              <div className="space-y-4">
                <Input
                  label="Street Address *"
                  placeholder="123 Main St"
                  value={billingAddress.address}
                  onChange={(e) =>
                    setBillingAddress((prev) => ({
                      ...prev,
                      address: e.target.value,
                    }))
                  }
                  fullWidth
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="City *"
                    placeholder="City"
                    value={billingAddress.city}
                    onChange={(e) =>
                      setBillingAddress((prev) => ({
                        ...prev,
                        city: e.target.value,
                      }))
                    }
                  />
                  <Input
                    label="State *"
                    placeholder="State"
                    value={billingAddress.state}
                    onChange={(e) =>
                      setBillingAddress((prev) => ({
                        ...prev,
                        state: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="ZIP Code *"
                    placeholder="12345"
                    value={billingAddress.zip}
                    onChange={(e) =>
                      setBillingAddress((prev) => ({
                        ...prev,
                        zip: e.target.value,
                      }))
                    }
                  />
                  <Input
                    label="Country *"
                    placeholder="Country"
                    value={billingAddress.country}
                    onChange={(e) =>
                      setBillingAddress((prev) => ({
                        ...prev,
                        country: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Order Summary - Sticky */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Order Summary
              </h3>

              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                {/* Flight Summary */}
                <div>
                  <p className="text-sm text-gray-600 mb-1">Flight</p>
                  <p className="font-semibold text-gray-900">
                    {flight.departure.code} → {flight.arrival.code}
                  </p>
                  <p className="text-xs text-gray-600">
                    {new Date(flight.departure.date).toLocaleDateString()}
                  </p>
                </div>

                {/* Passengers */}
                <div>
                  <p className="text-sm text-gray-600 mb-1">Passengers</p>
                  <p className="font-semibold text-gray-900">{passengers.length}</p>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      Flight × {passengers.length}
                    </span>
                    <span className="text-gray-900">
                      ${flight.price * passengers.length}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Taxes & Fees</span>
                    <span className="text-gray-900">$0</span>
                  </div>
                </div>
              </div>

              {/* Total */}
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Total</span>
                  <span className="text-2xl font-bold text-brand-dark">
                    ${totalPrice}
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  This amount will be charged to your card.
                </p>
              </div>

              {/* Security Badge */}
              <div className="flex items-center justify-center gap-2 mb-6 p-3 bg-green-50 rounded-lg">
                <Lock size={18} className="text-green-600" />
                <span className="text-xs text-green-600 font-medium">
                  Secure & Encrypted
                </span>
              </div>

              {/* Pay Button */}
              <Button
                fullWidth
                size="large"
                loading={loading}
                onClick={handlePayment}
                icon={!loading && <ArrowRight size={20} />}
              >
                {loading ? 'Processing...' : 'Complete Payment'}
              </Button>

              <p className="text-xs text-gray-500 text-center mt-4">
                By completing this purchase, you agree to our terms and conditions.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
