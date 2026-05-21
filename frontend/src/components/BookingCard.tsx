import React from 'react';
import { Booking } from '../types';
import Card from './Card';
import Button from './Button';
import { Users, DollarSign, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface BookingCardProps {
  booking: Booking;
  onView?: () => void;
  onCancel?: () => void;
}

const BookingCard: React.FC<BookingCardProps> = ({ booking, onView, onCancel }) => {
  const statusStyles = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  const statusIcons = {
    pending: <Clock size={16} />,
    confirmed: <CheckCircle size={16} />,
    cancelled: <AlertCircle size={16} />,
  };

  const departDate = new Date(booking.departureDate);
  const isUpcoming = departDate > new Date();

  return (
    <Card>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs text-gray-500 mb-1">Booking Reference</p>
          <p className="text-lg font-bold text-gray-900">{booking.bookingReference}</p>
        </div>
        <span
          className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
            statusStyles[booking.status]
          }`}
        >
          {statusIcons[booking.status]}
          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
        </span>
      </div>

      {/* Flight Info */}
      {booking.flight && (
        <div className="mb-4 pb-4 border-b border-gray-200">
          <p className="text-sm font-medium text-gray-700 mb-2">Flight Details</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-gray-900">{booking.flight.airline}</p>
              <p className="text-sm text-gray-600">
                {booking.flight.departure.code} → {booking.flight.arrival.code}
              </p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-gray-900">{booking.flight.departure.time}</p>
              <p className="text-sm text-gray-600">
                {departDate.toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Booking Info Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-500 mb-1">Passengers</p>
          <div className="flex items-center gap-1">
            <Users size={16} className="text-gray-400" />
            <p className="font-semibold text-gray-900">{booking.passengers.length}</p>
          </div>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Total Price</p>
          <div className="flex items-center gap-1">
            <DollarSign size={16} className="text-gray-400" />
            <p className="font-semibold text-gray-900">${booking.totalPrice}</p>
          </div>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Trip Type</p>
          <p className="font-semibold text-gray-900 capitalize">{booking.tripType}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Booked On</p>
          <p className="font-semibold text-gray-900">
            {new Date(booking.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t border-gray-200">
        {onView && (
          <Button variant="outline" size="small" onClick={onView} fullWidth>
            View Details
          </Button>
        )}
        {onCancel && isUpcoming && booking.status !== 'cancelled' && (
          <Button variant="danger" size="small" onClick={onCancel} fullWidth>
            Cancel
          </Button>
        )}
      </div>
    </Card>
  );
};

export default BookingCard;
