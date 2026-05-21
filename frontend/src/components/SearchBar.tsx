import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import Input from './Input';
import Button from './Button';
import { SearchFilters } from '../types';

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
  loading?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, loading = false }) => {
  const [tripType, setTripType] = useState<'oneway' | 'roundtrip'>('roundtrip');
  const [departure, setDeparture] = useState('');
  const [arrival, setArrival] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [cabinClass, setCabinClass] = useState<'economy' | 'business' | 'first'>('economy');

  const handleSearch = () => {
    if (!departure || !arrival || !departureDate) {
      alert('Please fill in all required fields');
      return;
    }

    onSearch({
      tripType: tripType as 'oneway' | 'roundtrip' | 'multicity',
      departure,
      arrival,
      departureDate,
      returnDate: tripType === 'roundtrip' ? returnDate : undefined,
      passengers: { adults, children, infants },
      cabinClass,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
      {/* Trip Type Selection */}
      <div className="flex gap-4 mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            value="roundtrip"
            checked={tripType === 'roundtrip'}
            onChange={(e) => setTripType(e.target.value as 'oneway' | 'roundtrip')}
            className="w-4 h-4"
          />
          <span className="text-gray-700">Round Trip</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            value="oneway"
            checked={tripType === 'oneway'}
            onChange={(e) => setTripType(e.target.value as 'oneway' | 'roundtrip')}
            className="w-4 h-4"
          />
          <span className="text-gray-700">One Way</span>
        </label>
      </div>

      {/* Search Inputs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {/* Departure */}
        <Input
          label="From"
          placeholder="Departure city"
          value={departure}
          onChange={(e) => setDeparture(e.target.value)}
          icon={<MapPin size={18} />}
        />

        {/* Arrival */}
        <Input
          label="To"
          placeholder="Arrival city"
          value={arrival}
          onChange={(e) => setArrival(e.target.value)}
          icon={<MapPin size={18} />}
        />

        {/* Departure Date */}
        <Input
          type="date"
          label="Depart"
          value={departureDate}
          onChange={(e) => setDepartureDate(e.target.value)}
          icon={<Calendar size={18} />}
        />

        {/* Return Date */}
        {tripType === 'roundtrip' && (
          <Input
            type="date"
            label="Return"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            icon={<Calendar size={18} />}
          />
        )}

        {/* Passengers */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Passengers
          </label>
          <div className="flex items-center gap-2 border border-gray-300 rounded-lg p-2">
            <Users size={18} className="text-gray-400" />
            <span className="text-sm font-medium">{adults + children + infants}</span>
          </div>
        </div>
      </div>

      {/* Passengers Breakdown and Cabin Class */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Adults
          </label>
          <input
            type="number"
            min="1"
            value={adults}
            onChange={(e) => setAdults(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-dark"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Children
          </label>
          <input
            type="number"
            min="0"
            value={children}
            onChange={(e) => setChildren(Math.max(0, parseInt(e.target.value) || 0))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-dark"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Infants
          </label>
          <input
            type="number"
            min="0"
            value={infants}
            onChange={(e) => setInfants(Math.max(0, parseInt(e.target.value) || 0))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-dark"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Class
          </label>
          <select
            value={cabinClass}
            onChange={(e) =>
              setCabinClass(e.target.value as 'economy' | 'business' | 'first')
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-dark"
          >
            <option value="economy">Economy</option>
            <option value="business">Business</option>
            <option value="first">First</option>
          </select>
        </div>
      </div>

      {/* Search Button */}
      <Button
        onClick={handleSearch}
        loading={loading}
        fullWidth
        size="large"
        icon={<Search size={20} />}
      >
        Search Flights
      </Button>
    </div>
  );
};

export default SearchBar;
