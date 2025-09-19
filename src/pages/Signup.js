import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaUser } from 'react-icons/fa';
import Navigation from '../components/Navigation';
import './Signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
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

    // Real-time email validation
    if (name === 'email' && value && /\S+@\S+\.\S+/.test(value)) {
      const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const emailExists = existingUsers.find(user => user.email.toLowerCase() === value.toLowerCase());
      if (emailExists) {
        setErrors({
          ...errors,
          email: 'An account with this email already exists. Please login instead.'
        });
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (formData.lastName.trim().length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    } else {
      // Check if email already exists
      const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const emailExists = existingUsers.find(user => user.email.toLowerCase() === formData.email.toLowerCase());
      if (emailExists) {
        newErrors.email = 'An account with this email already exists. Please login instead.';
      }
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Simulate successful registration
        const mockUser = {
          id: Date.now(),
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password, // Store password for verification
          isAdmin: false,
          membershipTier: 'Bronze',
          loyaltyPoints: 100,
          memberSince: new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long' 
          })
        };
        
        // Store user data in localStorage for login verification
        const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        
        console.log('🔍 Debug: Existing users before signup:', existingUsers);
        
        // Check if email already exists
        const emailExists = existingUsers.find(user => user.email.toLowerCase() === formData.email.toLowerCase());
        if (emailExists) {
          console.log('❌ Debug: Email already exists:', emailExists);
          alert('❌ An account with this email already exists. Please use a different email or try logging in.');
          setLoading(false);
          return;
        }
        
        // Add new user to registered users
        existingUsers.push(mockUser);
        localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));
        
        console.log('✅ Debug: User added successfully:', mockUser);
        console.log('✅ Debug: All registered users after signup:', existingUsers);
        
        console.log('Account created successfully!', mockUser);
        
        // Show success message and redirect to login
        alert(`🎉 Account created successfully!\n\nWelcome ${mockUser.firstName} ${mockUser.lastName}!\n\nPlease login with your email and password to access your dashboard.`);
        
        // Redirect to login page
        setTimeout(() => {
          navigate('/login');
        }, 100);
      } catch (error) {
        console.error('Signup error:', error);
        // toast.error('Registration failed. Please try again.');
      } finally {
        setLoading(false);
      }
    } else {
      // toast.error('Please fix the errors in the form');
    }
  };

  const handleSocialSignup = (provider) => {
    // toast.info(`${provider} signup coming soon!`);
  };

  return (
    <div className="signup-page">
      {/* Navigation */}
      <Navigation currentPage="signup" />

      {/* Signup Section */}
      <section className="signup-section">
        <div className="signup-container">
          <div className="signup-card">
            <div className="signup-header">
              <h2>Create Account</h2>
              <p>Join us and start your travel journey today</p>
            </div>

            <form className="signup-form" onSubmit={handleSubmit}>
              <div className="name-group">
                <div className="form-group">
                  <div className="input-wrapper">
                    <FaUser className="input-icon" />
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={errors.firstName ? 'error' : ''}
                      disabled={loading}
                    />
                  </div>
                  {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                </div>

                <div className="form-group">
                  <div className="input-wrapper">
                    <FaUser className="input-icon" />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={errors.lastName ? 'error' : ''}
                      disabled={loading}
                    />
                  </div>
                  {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                </div>
              </div>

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
                {errors.email && errors.email.includes('already exists') && (
                  <div className="email-exists-help">
                    <p>💡 <strong>Already have an account?</strong></p>
                    <Link to="/login" className="login-link">Click here to login instead</Link>
                  </div>
                )}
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

              <div className="form-group">
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={errors.confirmPassword ? 'error' : ''}
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    disabled={loading}
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>

              <div className="form-options">
                <label className="checkbox-wrapper">
                  <input type="checkbox" required disabled={loading} />
                  <span className="checkmark"></span>
                  I agree to the <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link>
                </label>
              </div>

              <button type="submit" className="signup-btn" disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
              
              <div className="signup-note">
                <p>📝 After creating your account, you'll be redirected to the login page to access your dashboard.</p>
              </div>
            </form>

            <div className="divider">
              <span>or</span>
            </div>

            <div className="social-signup">
              <button 
                type="button"
                className="social-btn google"
                onClick={() => handleSocialSignup('Google')}
                disabled={loading}
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" />
                Continue with Google
              </button>
              <button 
                type="button"
                className="social-btn facebook"
                onClick={() => handleSocialSignup('Facebook')}
                disabled={loading}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Continue with Facebook
              </button>
            </div>

            <div className="login-link">
              <p>
                Already have an account?{' '}
                <Link to="/login">Sign in here</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Signup; 