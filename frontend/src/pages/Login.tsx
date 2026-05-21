import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { Mail, Lock, LogIn as LogInIcon } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    // Simulate login
    setTimeout(() => {
      // Mock user data
      const userData = {
        id: 'user1',
        name: 'John Doe',
        email: email,
      };

      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', 'mock-token-' + Date.now());

      navigate('/bookings');
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-md mx-auto px-4">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Sign in to access your bookings</p>
        </div>

        {/* Login Card */}
        <Card className="mb-6">
          <form onSubmit={handleLogin}>
            {/* Email */}
            <div className="mb-4">
              <Input
                type="email"
                label="Email Address"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail size={18} />}
                fullWidth
                error={error && !email ? 'Email is required' : undefined}
              />
            </div>

            {/* Password */}
            <div className="mb-6">
              <Input
                type="password"
                label="Password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<Lock size={18} />}
                fullWidth
                error={error && !password ? 'Password is required' : undefined}
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded" />
                <span className="text-sm text-gray-700">Remember me</span>
              </label>
              <a href="#" className="text-sm text-brand-dark hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              fullWidth
              size="large"
              loading={loading}
              icon={!loading && <LogInIcon size={20} />}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </Card>

        {/* Demo Credentials */}
        <Card className="mb-6 bg-blue-50 border-2 border-blue-200">
          <p className="text-sm font-semibold text-gray-900 mb-2">Demo Credentials</p>
          <p className="text-xs text-gray-700 mb-1">
            <span className="font-medium">Email:</span> demo@example.com
          </p>
          <p className="text-xs text-gray-700">
            <span className="font-medium">Password:</span> password123
          </p>
        </Card>

        {/* Sign Up Link */}
        <Card>
          <div className="text-center">
            <p className="text-gray-600 mb-3">Don't have an account?</p>
            <Link to="/register" className="inline-block w-full">
              <Button fullWidth variant="outline">
                Create Account
              </Button>
            </Link>
          </div>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-sm text-brand-dark hover:underline font-medium"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
