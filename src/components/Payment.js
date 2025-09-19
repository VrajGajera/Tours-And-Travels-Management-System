import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCreditCard, FaPaypal, FaGooglePay, FaApplePay, FaLock, FaShieldAlt, FaCheckCircle, FaPlane } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Navigation from './Navigation';
import bookingService from '../services/bookingService';
import './Payment.css';

const Payment = ({ 
  bookingDetails, 
  onSuccess, 
  onCancel, 
  totalAmount,
  bookingType = 'booking'
}) => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    country: ''
  });

  const [errors, setErrors] = useState({});

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: FaCreditCard, color: '#2563eb' },
    { id: 'paypal', name: 'PayPal', icon: FaPaypal, color: '#1d4ed8' },
    { id: 'googlepay', name: 'Google Pay', icon: FaGooglePay, color: '#dc2626' },
    { id: 'applepay', name: 'Apple Pay', icon: FaApplePay, color: '#000000' }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (paymentMethod === 'card') {
      if (!formData.cardNumber) newErrors.cardNumber = 'Card number is required';
      else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
        newErrors.cardNumber = 'Please enter a valid 16-digit card number';
      }

      if (!formData.cardHolder) newErrors.cardHolder = 'Card holder name is required';
      if (!formData.expiryDate) newErrors.expiryDate = 'Expiry date is required';
      if (!formData.cvv) newErrors.cvv = 'CVV is required';
      else if (!/^\d{3,4}$/.test(formData.cvv)) {
        newErrors.cvv = 'Please enter a valid CVV';
      }
    }

    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.address) newErrors.address = 'Address is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.zipCode) newErrors.zipCode = 'ZIP code is required';
    if (!formData.country) newErrors.country = 'Country is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    // Format card number with spaces
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
    }

    // Format expiry date
    if (name === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
    }

    setFormData(prev => ({
      ...prev,
      [name]: formattedValue
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful payment
      const paymentResult = {
        success: true,
        transactionId: 'TXN' + Date.now(),
        amount: bookingDetails?.totalAmount || totalAmount,
        method: paymentMethod,
        timestamp: new Date().toISOString(),
        bookingDetails
      };

      // Save the booking to localStorage
      if (bookingDetails) {
        try {
          const bookingData = {
            type: bookingType,
            title: bookingDetails.title || bookingDetails.name || 'Booking',
            destination: bookingDetails.destination || bookingDetails.to || 'Unknown',
            date: bookingDetails.departure || bookingDetails.checkIn || new Date().toISOString().split('T')[0],
            price: bookingDetails.totalAmount || totalAmount,
            bookingCode: 'BK' + Date.now(),
            details: bookingDetails,
            paymentMethod: paymentMethod,
            transactionId: paymentResult.transactionId
          };
          
          bookingService.addBooking(bookingData);
          console.log('Booking saved successfully:', bookingData);
        } catch (error) {
          console.error('Error saving booking:', error);
        }
      }

      toast.success('Payment successful! Your booking has been confirmed.');
      
      // Call the success callback if provided
      if (onSuccess && typeof onSuccess === 'function') {
        onSuccess(paymentResult);
      } else {
        // Default navigation if no callback provided
        navigate('/user');
      }
      
    } catch (error) {
      console.error('Payment error:', error);
      toast.error('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCancel = () => {
    if (onCancel && typeof onCancel === 'function') {
      onCancel();
    } else {
      navigate(-1); // Go back to previous page
    }
  };

  const formatCurrency = (amount) => {
    if (!amount || isNaN(amount)) return '₹0.00';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  // If no booking details provided, show a message
  if (!bookingDetails && !totalAmount) {
    return (
      <div className="payment-page">
        <Navigation />

        <div className="payment-container">
          <div className="payment-content">
            <div className="payment-form-container">
              <h3>No Booking Details</h3>
              <p>Please select a booking to proceed with payment.</p>
              <button 
                type="button" 
                className="btn-primary" 
                onClick={() => navigate('/hotels')}
              >
                Browse Hotels
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page">
      {/* Navigation */}
      <Navigation />

      <div className="payment-container">
        <div className="payment-header">
          <h2>Complete Your {bookingType} Payment</h2>
          <p>Secure payment powered by industry-standard encryption</p>
        </div>

        <div className="payment-content">
          <div className="payment-summary">
            <h3>Booking Summary</h3>
            <div className="summary-details">
              {bookingDetails && (
                <div className="booking-info">
                  <h4>{bookingDetails.title || bookingDetails.name || 'Booking Details'}</h4>
                  <div className="booking-meta">
                    {bookingDetails.checkIn && <span>Check-in: {bookingDetails.checkIn}</span>}
                    {bookingDetails.checkOut && <span>Check-out: {bookingDetails.checkOut}</span>}
                    {bookingDetails.nights && <span>Nights: {bookingDetails.nights}</span>}
                    {bookingDetails.guests && <span>Guests: {bookingDetails.guests}</span>}
                    {bookingDetails.rooms && <span>Rooms: {bookingDetails.rooms}</span>}
                    {bookingDetails.location && <span>Location: {bookingDetails.location}</span>}
                  </div>
                </div>
              )}
              <div className="price-breakdown">
                <div className="price-item">
                  <span>Subtotal</span>
                  <span>{formatCurrency((bookingDetails?.totalAmount || totalAmount) * 0.9)}</span>
                </div>
                <div className="price-item">
                  <span>Taxes & Fees</span>
                  <span>{formatCurrency((bookingDetails?.totalAmount || totalAmount) * 0.1)}</span>
                </div>
                <div className="price-item total">
                  <span>Total</span>
                  <span>{formatCurrency(bookingDetails?.totalAmount || totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="payment-form-container">
            <div className="payment-methods">
              <h3>Choose Payment Method</h3>
              <div className="method-grid">
                {paymentMethods.map(method => (
                  <div
                    key={method.id}
                    className={`method-option ${paymentMethod === method.id ? 'active' : ''}`}
                    onClick={() => setPaymentMethod(method.id)}
                  >
                    <method.icon style={{ color: method.color }} />
                    <span>{method.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handlePayment} className="payment-form">
              {paymentMethod === 'card' && (
                <div className="card-details">
                  <h3>Card Information</h3>
                  <div className="form-row">
                    <div className="form-group full-width">
                      <label>Card Number</label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder="1234 5678 9012 3456"
                        maxLength="19"
                        className={errors.cardNumber ? 'error' : ''}
                        disabled={isProcessing}
                      />
                      {errors.cardNumber && <span className="error-text">{errors.cardNumber}</span>}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Card Holder</label>
                      <input
                        type="text"
                        name="cardHolder"
                        value={formData.cardHolder}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className={errors.cardHolder ? 'error' : ''}
                        disabled={isProcessing}
                      />
                      {errors.cardHolder && <span className="error-text">{errors.cardHolder}</span>}
                    </div>
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        maxLength="5"
                        className={errors.expiryDate ? 'error' : ''}
                        disabled={isProcessing}
                      />
                      {errors.expiryDate && <span className="error-text">{errors.expiryDate}</span>}
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        maxLength="4"
                        className={errors.cvv ? 'error' : ''}
                        disabled={isProcessing}
                      />
                      {errors.cvv && <span className="error-text">{errors.cvv}</span>}
                    </div>
                  </div>
                </div>
              )}

              <div className="contact-details">
                <h3>Contact Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className={errors.email ? 'error' : ''}
                      disabled={isProcessing}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 123-4567"
                      className={errors.phone ? 'error' : ''}
                      disabled={isProcessing}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group full-width">
                    <label>Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="123 Main Street"
                      className={errors.address ? 'error' : ''}
                      disabled={isProcessing}
                    />
                    {errors.address && <span className="error-text">{errors.address}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="New York"
                      className={errors.city ? 'error' : ''}
                      disabled={isProcessing}
                    />
                    {errors.city && <span className="error-text">{errors.city}</span>}
                  </div>
                  <div className="form-group">
                    <label>ZIP Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      placeholder="10001"
                      className={errors.zipCode ? 'error' : ''}
                      disabled={isProcessing}
                    />
                    {errors.zipCode && <span className="error-text">{errors.zipCode}</span>}
                  </div>
                  <div className="form-group">
                    <label>Country</label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      placeholder="United States"
                      className={errors.country ? 'error' : ''}
                      disabled={isProcessing}
                    />
                    {errors.country && <span className="error-text">{errors.country}</span>}
                  </div>
                </div>
              </div>

              <div className="security-info">
                <div className="security-item">
                  <FaLock />
                  <span>256-bit SSL encryption</span>
                </div>
                <div className="security-item">
                  <FaShieldAlt />
                  <span>PCI DSS compliant</span>
                </div>
                <div className="security-item">
                  <FaCheckCircle />
                  <span>Secure payment processing</span>
                </div>
              </div>

              <div className="payment-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleCancel}
                  disabled={isProcessing}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <div className="spinner"></div>
                      Processing...
                    </>
                  ) : (
                    `Pay ${formatCurrency(bookingDetails?.totalAmount || totalAmount)}`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment; 