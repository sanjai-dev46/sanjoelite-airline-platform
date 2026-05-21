import React from 'react';
import { Flight } from '../types';
import Card from './Card';
import Button from './Button';
import { Plane, Clock, Users } from 'lucide-react';

interface FlightCardProps {
  flight: Flight;
  onSelect: (flight: Flight) => void;
  actionText?: string;
}

const FlightCard: React.FC<FlightCardProps> = ({
  flight,
  onSelect,
  actionText = 'Select',
}) => {
  const calculateArrivalTime = () => {
    const departTime = new Date(`2000-01-01 ${flight.departure.time}`);
    const duration = flight.duration;
    const [hours, minutes] = duration.split('h ').map((x) => parseInt(x));
    const arrivalTime = new Date(
      departTime.getTime() + hours * 3600000 + (minutes || 0) * 60000
    );
    return arrivalTime.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const hasDiscount = flight.originalPrice && flight.originalPrice > flight.price;

  return (
    <Card hover className="overflow-hidden">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Flight Image */}
        <div className="md:w-24 md:h-24 rounded-lg overflow-hidden flex-shrink-0">
          <img
            src={flight.image}
            alt={flight.airline}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Flight Details */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-semibold text-gray-900">{flight.airline}</h3>
              <p className="text-sm text-gray-500">{flight.aircraft}</p>
            </div>
            <div className="text-right">
              {hasDiscount && (
                <p className="text-xs text-red-600 line-through">
                  ${flight.originalPrice}
                </p>
              )}
              <p className="text-2xl font-bold text-brand-dark">${flight.price}</p>
              <p className="text-xs text-gray-500">per person</p>
            </div>
          </div>

          {/* Route and Time */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex-1">
              <p className="text-lg font-semibold text-gray-900">
                {flight.departure.time}
              </p>
              <p className="text-sm text-gray-600">{flight.departure.code}</p>
            </div>

            <div className="flex-1 text-center px-4">
              <p className="text-xs text-gray-500 mb-1">{flight.duration}</p>
              <div className="flex items-center justify-center gap-2">
                <Plane className="w-4 h-4 text-gray-400" />
                {flight.stops === 0 ? (
                  <span className="text-xs text-green-600 font-medium">
                    Non-stop
                  </span>
                ) : (
                  <span className="text-xs text-gray-600">
                    {flight.stops} stop{flight.stops !== 1 ? 's' : ''}
                  </span>
                )}
              </div>
            </div>

            <div className="flex-1 text-right">
              <p className="text-lg font-semibold text-gray-900">
                {calculateArrivalTime()}
              </p>
              <p className="text-sm text-gray-600">{flight.arrival.code}</p>
            </div>
          </div>

          {/* Amenities and Info */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4 text-gray-400" />
                <span className="text-xs text-gray-600">
                  {flight.available_seats} seats
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-xs text-gray-600">
                  {flight.rating.toFixed(1)}★
                </span>
              </div>
            </div>
            <Button size="small" onClick={() => onSelect(flight)}>
              {actionText}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default FlightCard;
