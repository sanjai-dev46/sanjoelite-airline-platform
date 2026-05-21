import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { Flight, SearchFilters, Passenger } from '../types';
import { ArrowRight, Users, Plane } from 'lucide-react';

const Booking: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const flight: Flight = location.state?.flight;
  const searchFilters: SearchFilters = location.state?.searchFilters;
  const [step, setStep] = useState<'passengers' | 'review'>('passengers');
  const [passengers, setPassengers] = useState<Partial<Passenger>[]>(
    Array(
      (searchFilters?.passengers.adults || 1) +
        (searchFilters?.passengers.children || 0) +
        (searchFilters?.passengers.infants || 0)
    )
      .fill(null)
      .map((_, i) => ({
        id: `passenger-${i}`,
        firstName: '',
        lastName: '',
        email: i === 0 ? '' : undefined,
        phone: i === 0 ? '' : undefined,
        dateOfBirth: '',
        nationality: '',
        passportNumber: '',
        gender: 'male' as const,
        type: i < (searchFilters?.passengers.adults || 1) ? 'adult' : 'child',
      }))
  );

  if (!flight || !searchFilters) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <Card>
            <div className="text-center py-12">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                Invalid booking session
              </h3>
              <Button onClick={() => navigate('/search')}>Back to Search</Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const totalPassengers = passengers.length;
  const totalPrice = flight.price * totalPassengers;

  const handlePassengerChange = (
    index: number,
    field: keyof Passenger,
    value: any
  ) => {
    const updatedPassengers = [...passengers];
    updatedPassengers[index] = {
      ...updatedPassengers[index],
      [field]: value,
    };
    setPassengers(updatedPassengers);
  };

  const validatePassengers = () => {
    return passengers.every(
      (p) =>
        p.firstName &&
        p.lastName &&
        p.dateOfBirth &&
        p.nationality &&
        (p.type === 'infant' || p.passportNumber)
    );
  };

  const handleProceedToPayment = () => {
    if (!validatePassengers()) {
      alert('Please fill in all required passenger details');
      return;
    }
    navigate('/payment', {
      state: {
        flight,
        searchFilters,
        passengers,
        totalPrice,
      },
    });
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

        {/* Flight Summary Card */}
        <Card className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">
                {new Date(flight.departure.date).toLocaleDateString()}
              </p>
              <h2 className="text-2xl font-bold text-gray-900">
                {flight.airline}
              </h2>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-1">Total Passengers</p>
              <div className="flex items-center justify-end gap-1">
                <Users size={20} className="text-brand-dark" />
                <span className="text-2xl font-bold text-gray-900">
                  {totalPassengers}
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900">
                  {flight.departure.code}
                </p>
                <p className="text-sm text-gray-600">{flight.departure.city}</p>
              </div>
              <div className="flex-1 text-center">
                <Plane size={24} className="mx-auto text-gray-400" />
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-gray-900">
                  {flight.arrival.code}
                </p>
                <p className="text-sm text-gray-600">{flight.arrival.city}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Step Indicator */}
        <div className="flex items-center gap-4 mb-8">
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-white ${
              step === 'passengers' ? 'bg-brand-dark' : 'bg-gray-400'
            }`}
          >
            1
          </div>
          <div className="flex-1 h-1 bg-gray-300"></div>
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-white ${
              step === 'review' ? 'bg-brand-dark' : 'bg-gray-400'
            }`}
          >
            2
          </div>
        </div>

        {/* Passenger Details Form */}
        {step === 'passengers' && (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Passenger Details
            </h2>

            <div className="space-y-6 mb-8">
              {passengers.map((passenger, index) => (
                <Card key={passenger.id}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Passenger {index + 1} - {passenger.type === 'adult' ? 'Adult' : 'Child'}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="First Name *"
                      placeholder="First name"
                      value={passenger.firstName || ''}
                      onChange={(e) =>
                        handlePassengerChange(index, 'firstName', e.target.value)
                      }
                    />
                    <Input
                      label="Last Name *"
                      placeholder="Last name"
                      value={passenger.lastName || ''}
                      onChange={(e) =>
                        handlePassengerChange(index, 'lastName', e.target.value)
                      }
                    />
                    <Input
                      type="date"
                      label="Date of Birth *"
                      value={passenger.dateOfBirth || ''}
                      onChange={(e) =>
                        handlePassengerChange(index, 'dateOfBirth', e.target.value)
                      }
                    />
                    <Input
                      label="Nationality *"
                      placeholder="Country of origin"
                      value={passenger.nationality || ''}
                      onChange={(e) =>
                        handlePassengerChange(index, 'nationality', e.target.value)
                      }
                    />
                    {passenger.type !== 'infant' && (
                      <Input
                        label="Passport Number *"
                        placeholder="Passport number"
                        value={passenger.passportNumber || ''}
                        onChange={(e) =>
                          handlePassengerChange(
                            index,
                            'passportNumber',
                            e.target.value
                          )
                        }
                      />
                    )}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Gender
                      </label>
                      <select
                        value={passenger.gender || 'male'}
                        onChange={(e) =>
                          handlePassengerChange(
                            index,
                            'gender',
                            e.target.value as 'male' | 'female' | 'other'
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-dark"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  {index === 0 && (
                    <>
                      <div className="border-t border-gray-200 mt-4 pt-4">
                        <h4 className="font-semibold text-gray-900 mb-4">
                          Contact Information
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Input
                            type="email"
                            label="Email *"
                            placeholder="your@email.com"
                            value={passenger.email || ''}
                            onChange={(e) =>
                              handlePassengerChange(index, 'email', e.target.value)
                            }
                          />
                          <Input
                            type="tel"
                            label="Phone *"
                            placeholder="+1 (555) 000-0000"
                            value={passenger.phone || ''}
                            onChange={(e) =>
                              handlePassengerChange(index, 'phone', e.target.value)
                            }
                          />
                        </div>
                      </div>
                    </>
                  )}
                </Card>
              ))}
            </div>

            <Button
              fullWidth
              size="large"
              onClick={() => setStep('review')}
              icon={<ArrowRight size={20} />}
            >
              Continue to Review
            </Button>
          </>
        )}

        {/* Review Step */}
        {step === 'review' && (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Review Booking
            </h2>

            {/* Passengers Summary */}
            <Card className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Passengers
              </h3>
              <div className="space-y-3">
                {passengers.map((passenger, _index) => (
                  <div key={passenger.id} className="flex justify-between pb-3 border-b border-gray-200 last:border-b-0">
                    <div>
                      <p className="font-medium text-gray-900">
                        {passenger.firstName} {passenger.lastName}
                      </p>
                      <p className="text-sm text-gray-600">
                        {passenger.type === 'adult' ? 'Adult' : 'Child'}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="small"
                      onClick={() => setStep('passengers')}
                    >
                      Edit
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Pricing Summary */}
            <Card className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Pricing Summary
              </h3>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-700">
                    Flight (${flight.price} × {totalPassengers})
                  </span>
                  <span className="font-semibold text-gray-900">${totalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Taxes & Fees</span>
                  <span className="font-semibold text-gray-900">$0</span>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-4 flex justify-between">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-brand-dark">
                  ${totalPrice}
                </span>
              </div>
            </Card>

            <div className="flex gap-4">
              <Button
                variant="outline"
                fullWidth
                onClick={() => setStep('passengers')}
              >
                Back
              </Button>
              <Button
                fullWidth
                onClick={handleProceedToPayment}
                icon={<ArrowRight size={20} />}
              >
                Proceed to Payment
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Booking;
