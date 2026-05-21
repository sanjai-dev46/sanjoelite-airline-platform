import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { Mail, Lock, User, UserPlus } from 'lucide-react';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';
    if (!agreeToTerms)
      newErrors.terms = 'You must agree to the terms and conditions';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    // Simulate registration
    setTimeout(() => {
      const userData = {
        id: 'user' + Date.now(),
        name: formData.firstName + ' ' + formData.lastName,
        email: formData.email,
      };

      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', 'mock-token-' + Date.now());

      navigate('/bookings');
      setLoading(false);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-md mx-auto px-4">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create Account
          </h1>
          <p className="text-gray-600">Join SanjoElite for exclusive deals</p>
        </div>

        {/* Register Card */}
        <Card className="mb-6">
          <form onSubmit={handleRegister}>
            {/* First Name & Last Name */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <Input
                label="First Name"
                placeholder="John"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                error={errors.firstName}
                icon={<User size={18} />}
              />
              <Input
                label="Last Name"
                placeholder="Doe"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                error={errors.lastName}
                icon={<User size={18} />}
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <Input
                type="email"
                label="Email Address"
                placeholder="your@email.com"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                icon={<Mail size={18} />}
                fullWidth
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <Input
                type="password"
                label="Password"
                placeholder="••••••••"
                name="password"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                icon={<Lock size={18} />}
                fullWidth
                helperText="At least 6 characters"
              />
            </div>

            {/* Confirm Password */}
            <div className="mb-6">
              <Input
                type="password"
                label="Confirm Password"
                placeholder="••••••••"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                icon={<Lock size={18} />}
                fullWidth
              />
            </div>

            {/* Terms & Conditions */}
            <div className="mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeToTerms}
                  onChange={(e) => setAgreeToTerms(e.target.checked)}
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm text-gray-700">
                  I agree to the{' '}
                  <a href="#" className="text-brand-dark hover:underline font-medium">
                    Terms and Conditions
                  </a>
                  {' '}and{' '}
                  <a href="#" className="text-brand-dark hover:underline font-medium">
                    Privacy Policy
                  </a>
                </span>
              </label>
              {errors.terms && (
                <p className="text-xs text-red-600 mt-1">{errors.terms}</p>
              )}
            </div>

            {/* Register Button */}
            <Button
              type="submit"
              fullWidth
              size="large"
              loading={loading}
              icon={!loading && <UserPlus size={20} />}
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>
        </Card>

        {/* Sign In Link */}
        <Card>
          <div className="text-center">
            <p className="text-gray-600 mb-3">Already have an account?</p>
            <Link to="/login" className="inline-block w-full">
              <Button fullWidth variant="outline">
                Sign In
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

export default Register;
