import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Star, Zap, Shield, Users } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import Button from '../components/Button';
import Card from '../components/Card';
import Loader from '../components/Loader';
import { flightService } from '../services/api';
import { Flight, SearchFilters } from '../types';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [popularFlights, setPopularFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPopularFlights = async () => {
      try {
        const response = await flightService.getPopularFlights();
        if (response.success && response.data) {
          setPopularFlights(response.data);
        }
      } catch (error) {
        console.error('Failed to fetch flights:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPopularFlights();
  }, []);

  const handleSearch = (filters: SearchFilters) => {
    navigate('/search', { state: { searchFilters: filters } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4"
          />
          <div className="absolute inset-0 bg-white/10 pointer-events-none"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <span className="text-sm font-semibold text-gray-600 tracking-widest uppercase mb-4">
            Premium Travel Experience
          </span>

          <div className="flex flex-col items-center mb-6">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-normal text-gray-400 leading-none tracking-tighter">
              Premium.
            </h1>
            <h1
              className="text-6xl md:text-7xl lg:text-8xl font-normal leading-none tracking-tighter"
              style={{ color: '#202A36', marginTop: '-12px' }}
            >
              Accessible.
            </h1>
          </div>

          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl leading-relaxed">
            Find and book flights from your favorite airlines with exclusive deals and benefits.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button
              size="large"
              variant="secondary"
              onClick={() => navigate('/search')}
              icon={<Play size={20} />}
            >
              Explore Flights
            </Button>
            <Button
              size="large"
              onClick={() => {
                const searchElement = document.getElementById('search-bar');
                searchElement?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Book Now
            </Button>
          </div>
        </div>
      </section>

      {/* Search Bar Section */}
      <section
        id="search-bar"
        className="relative z-20 -mt-32 mb-16 max-w-6xl mx-auto px-4"
      >
        <SearchBar onSearch={handleSearch} />
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Why Choose SanjoElite?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Zap className="w-8 h-8 text-brand-dark" />,
              title: 'Lightning Fast',
              description: 'Search and book flights in seconds with our optimized platform.',
            },
            {
              icon: <Shield className="w-8 h-8 text-brand-dark" />,
              title: 'Secure & Safe',
              description: 'Your data is protected with industry-leading security measures.',
            },
            {
              icon: <Users className="w-8 h-8 text-brand-dark" />,
              title: 'Best Support',
              description: '24/7 customer support to help you with any questions.',
            },
          ].map((item, index) => (
            <Card key={index}>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Popular Flights Section */}
      {popularFlights.length > 0 && (
        <section className="py-16 bg-white max-w-7xl mx-auto px-4 w-full">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Popular Routes</h2>

          {loading ? (
            <Loader fullScreen={false} size="large" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularFlights.slice(0, 3).map((flight) => (
                <Card key={flight.id} hover>
                  <img
                    src={flight.image}
                    alt={flight.airline}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {flight.airline}
                  </h3>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl text-gray-900 font-bold">
                      {flight.departure.code}
                    </span>
                    <span className="text-gray-400">→</span>
                    <span className="text-2xl text-gray-900 font-bold">
                      {flight.arrival.code}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-500">From</p>
                      <p className="font-semibold text-gray-900">${flight.price}</p>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star size={16} fill="currentColor" />
                      <span className="text-sm font-medium text-gray-900">
                        {flight.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <Button
                    fullWidth
                    onClick={() => navigate('/search')}
                  >
                    View Details
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Newsletter Section */}
      <section className="py-16 bg-brand-dark text-white max-w-7xl mx-auto px-4 w-full rounded-lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="mb-6 text-gray-300">
            Get the latest deals and flight updates delivered to your inbox.
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button variant="secondary">Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
