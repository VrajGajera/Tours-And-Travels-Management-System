import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import Navigation from '../components/Navigation';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  // Check if user is already logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);



  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      try {
        // Clear any existing user data first
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Get registered users from localStorage
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        
        // Debug: Log registered users
        console.log('🔍 Debug: Registered users:', registeredUsers);
        console.log('🔍 Debug: Trying to login with email:', formData.email);
        console.log('🔍 Debug: Trying to login with password:', formData.password);
        
        // Check for admin login (special accounts)
        let mockUser;
        if (formData.email === 'john@example.com' && formData.password === 'password123') {
          mockUser = {
            id: 1,
            firstName: 'John',
            lastName: 'Doe',
            email: formData.email,
            isAdmin: true,
            membershipTier: 'Platinum',
            loyaltyPoints: 5000
          };
        } else if (formData.email === 'jane@example.com' && formData.password === 'password123') {
          mockUser = {
            id: 2,
            firstName: 'Jane',
            lastName: 'Smith',
            email: formData.email,
            isAdmin: false,
            membershipTier: 'Gold',
            loyaltyPoints: 2450
          };
        } else {
          // Check if user exists in registered users
          const foundUser = registeredUsers.find(user => 
            user.email.toLowerCase() === formData.email.toLowerCase()
          );
          
          console.log('🔍 Debug: Found user:', foundUser);
          
          if (!foundUser) {
            console.log('❌ Debug: Email not found in registered users');
            alert('❌ Email not found. Please check your email or sign up for a new account.');
            setLoading(false);
            return;
          }
          
          // Check if password matches
          console.log('🔍 Debug: Checking password match...');
          console.log('🔍 Debug: Stored password:', foundUser.password);
          console.log('🔍 Debug: Entered password:', formData.password);
          
          if (foundUser.password !== formData.password) {
            console.log('❌ Debug: Password does not match');
            alert('❌ Incorrect password. Please check your password and try again.');
            setLoading(false);
            return;
          }
          
          console.log('✅ Debug: Login successful!');
          
          // Use the registered user data
          mockUser = {
            ...foundUser,
            password: undefined // Remove password from session data
          };
        }
        
        // Store user data locally
        localStorage.setItem('user', JSON.stringify(mockUser));
        localStorage.setItem('token', 'mock-token-' + Date.now());
        
        console.log('Login successful!');
        alert('Login successful!');
        
        // Redirect based on user role
        if (mockUser.isAdmin) {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      } catch (error) {
        console.error('Login error:', error);
        // toast.error('Login failed. Please try again.');
      } finally {
        setLoading(false);
      }
    } else {
      // toast.error('Please fix the errors in the form');
    }
  };

  const handleSocialLogin = (provider) => {
    // toast.info(`${provider} login coming soon!`);
  };

  return (
    <div className="login-page">
      {/* Navigation */}
      <Navigation currentPage="login" />

      {/* Login Section */}
      <section className="login-section">
        <div className="login-container">
          <div className="login-card">
            <div className="login-header">
              <h2>Welcome Back</h2>
              <p>Sign in to your account to continue your journey</p>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <div className="input-wrapper">
                  <FaEnvelope className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={errors.email ? 'error' : ''}
                    disabled={loading}
                  />
                </div>
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={errors.password ? 'error' : ''}
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>

              <div className="form-options">
                <label className="checkbox-wrapper">
                  <input type="checkbox" disabled={loading} />
                  <span className="checkmark"></span>
                  Remember me
                </label>
                <Link to="/forgot-password" className="forgot-password">
                  Forgot password?
                </Link>
              </div>

              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>

            <div className="divider">
              <span>or</span>
            </div>

            <div className="social-login">
              <button 
                type="button"
                className="social-btn google"
                onClick={() => handleSocialLogin('Google')}
                disabled={loading}
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" />
                Continue with Google
              </button>
              <button 
                type="button"
                className="social-btn facebook"
                onClick={() => handleSocialLogin('Facebook')}
                disabled={loading}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Continue with Facebook
              </button>
            </div>

            <div className="signup-link">
              <p>
                Don't have an account?{' '}
                <Link to="/signup">Sign up here</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login; 