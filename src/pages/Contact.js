import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlane, FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaBars, FaTimes, FaUser, FaCog, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaHotel } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Check if user is logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    window.location.href = '/';
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Contact form submitted:', formData);
      setSubmitted(true);
      setLoading(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 2000);
  };

  return (
    <div className="contact-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <FaPlane className="logo-icon" />
            <span>TravelEase</span>
          </Link>
          
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/flights" className="nav-link">Flights</Link>
            <Link to="/hotels" className="nav-link">Hotels</Link>
            <Link to="/packages" className="nav-link">Packages</Link>
            <Link to="/destinations" className="nav-link">Destinations</Link>
            <Link to="/places" className="nav-link">Places</Link>
            
            {user ? (
              <>
                {user.isAdmin && (
                  <Link to="/admin" className="nav-link">
                    <FaCog /> Admin Panel
                  </Link>
                )}
                <Link to="/user" className="nav-link">
                  <FaUser /> My Account
                </Link>
                <button onClick={handleLogout} className="nav-link logout-btn">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/signup" className="nav-link signup-btn">Sign Up</Link>
              </>
            )}
          </div>
          
          <div className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="hero-content">
          <h1>Contact Us</h1>
          <p>Get in touch with our travel experts for personalized assistance</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-container">
              <h2>Send us a Message</h2>
              {submitted ? (
                <div className="success-message">
                  <h3>Thank you for your message!</h3>
                  <p>We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="btn btn-primary">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="booking">Booking Support</option>
                      <option value="custom-package">Custom Package Request</option>
                      <option value="feedback">Feedback</option>
                      <option value="partnership">Partnership</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="5"
                      required
                      placeholder="Tell us about your travel plans or any questions you have..."
                    ></textarea>
                  </div>

                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Information */}
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <div className="info-items">
                <div className="info-item">
                  <FaPhone className="info-icon" />
                  <div>
                    <h3>Phone</h3>
                    <p>+1 (555) 123-4567</p>
                    <p>+1 (555) 987-6543</p>
                  </div>
                </div>

                <div className="info-item">
                  <FaEnvelope className="info-icon" />
                  <div>
                    <h3>Email</h3>
                    <p>info@travelease.com</p>
                    <p>support@travelease.com</p>
                  </div>
                </div>

                <div className="info-item">
                  <FaMapMarkerAlt className="info-icon" />
                  <div>
                    <h3>Address</h3>
                    <p>123 Travel Street</p>
                    <p>Adventure City, AC 12345</p>
                    <p>United States</p>
                  </div>
                </div>

                <div className="info-item">
                  <FaClock className="info-icon" />
                  <div>
                    <h3>Business Hours</h3>
                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p>Saturday: 10:00 AM - 4:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <h3>Follow Us</h3>
                <div className="social-icons">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                    <FaFacebook />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                    <FaTwitter />
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    <FaInstagram />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details Section */}
      <section className="project-details">
        <div className="container">
          <h2>About TravelEase</h2>
          <div className="project-grid">
            <div className="project-info">
              <h3>Our Mission</h3>
              <p>To provide exceptional travel experiences that inspire, connect, and create lasting memories for our customers worldwide.</p>
              
              <h3>What We Offer</h3>
              <ul>
                <li>Comprehensive travel booking platform</li>
                <li>Curated travel packages and experiences</li>
                <li>24/7 customer support</li>
                <li>Competitive pricing and exclusive deals</li>
                <li>Personalized travel recommendations</li>
                <li>Secure payment processing</li>
              </ul>

              <h3>Technology Stack</h3>
              <div className="tech-stack">
                <div className="tech-category">
                  <h4>Frontend</h4>
                  <p>React.js, CSS3, HTML5, JavaScript ES6+</p>
                </div>
                <div className="tech-category">
                  <h4>Backend</h4>
                  <p>Node.js, Express.js, MongoDB</p>
                </div>
                <div className="tech-category">
                  <h4>Features</h4>
                  <p>User Authentication, Payment Processing, Real-time Booking, Admin Panel</p>
                </div>
              </div>
            </div>

            <div className="project-stats">
              <h3>Project Statistics</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <h4>50+</h4>
                  <p>Destinations</p>
                </div>
                <div className="stat-item">
                  <h4>1000+</h4>
                  <p>Happy Customers</p>
                </div>
                <div className="stat-item">
                  <h4>24/7</h4>
                  <p>Support</p>
                </div>
                <div className="stat-item">
                  <h4>4.8★</h4>
                  <p>Average Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>TravelEase</h3>
              <p>Your trusted partner for unforgettable travel experiences.</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/flights">Flights</Link></li>
                <li><Link to="/hotels">Hotels</Link></li>
                <li><Link to="/packages">Packages</Link></li>
                <li><Link to="/destinations">Destinations</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li><Link to="/contact">Contact Us</Link></li>
                <li><Link to="/help">Help Center</Link></li>
                <li><Link to="/terms">Terms & Conditions</Link></li>
                <li><Link to="/privacy">Privacy Policy</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Connect</h4>
              <div className="social-links">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaPlane /></a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaHotel /></a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaMapMarkerAlt /></a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 TravelEase. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact; 