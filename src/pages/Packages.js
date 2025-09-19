import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlane, FaHotel, FaMapMarkedAlt, FaStar, FaClock, FaUsers, FaSearch, FaHeart } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Navigation from '../components/Navigation';
import Payment from '../components/Payment';
import './Packages.css';

const Packages = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showPayment, setShowPayment] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [user, setUser] = useState(null);

  // Check if user is logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);



  const packages = [
    {
      id: 1,
      name: 'Bali Paradise Package',
      destination: 'Bali, Indonesia',
      duration: '7 Days / 6 Nights',
      price: 1299,
      originalPrice: 1599,
      rating: 4.8,
      reviews: 245,
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'beach',
      description: 'Experience the perfect blend of culture, adventure, and relaxation in beautiful Bali.',
      highlights: ['Hotel Accommodation', 'Airport Transfers', 'Daily Breakfast', 'Guided Tours', 'Spa Session']
    },
    {
      id: 2,
      name: 'European Adventure',
      destination: 'Europe',
      duration: '14 Days / 13 Nights',
      price: 2499,
      originalPrice: 2999,
      rating: 4.6,
      reviews: 189,
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'cultural',
      description: 'Explore the rich history and culture of Europe\'s most iconic cities.',
      highlights: ['Multi-City Tour', 'Hotel Accommodation', 'Train Passes', 'Museum Tickets', 'Local Guide']
    },
    {
      id: 3,
      name: 'Swiss Alps Adventure',
      destination: 'Swiss Alps',
      duration: '5 Days / 4 Nights',
      price: 1899,
      originalPrice: 2199,
      rating: 4.9,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'adventure',
      description: 'Thrilling mountain adventures and breathtaking alpine scenery.',
      highlights: ['Mountain Hiking', 'Cable Car Passes', 'Alpine Lodge', 'Equipment Rental', 'Expert Guide']
    },
    {
      id: 4,
      name: 'Maldives Luxury Escape',
      destination: 'Maldives',
      duration: '6 Days / 5 Nights',
      price: 3499,
      originalPrice: 3999,
      rating: 4.7,
      reviews: 98,
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'luxury',
      description: 'Ultimate luxury experience in overwater bungalows with pristine beaches.',
      highlights: ['Overwater Villa', 'All-Inclusive Meals', 'Water Sports', 'Spa Treatments', 'Private Transfer']
    },
    {
      id: 5,
      name: 'Tokyo Discovery',
      destination: 'Tokyo, Japan',
      duration: '8 Days / 7 Nights',
      price: 1799,
      originalPrice: 2099,
      rating: 4.5,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'cultural',
      description: 'Immerse yourself in the fascinating culture and technology of Tokyo.',
      highlights: ['Hotel in Shibuya', 'JR Pass', 'Temple Visits', 'Sushi Making Class', 'Local Guide']
    },
    {
      id: 6,
      name: 'Santorini Sunset',
      destination: 'Santorini, Greece',
      duration: '5 Days / 4 Nights',
      price: 1599,
      originalPrice: 1899,
      rating: 4.8,
      reviews: 167,
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'beach',
      description: 'Romantic getaway to the stunning white-washed buildings and blue domes.',
      highlights: ['Cave Hotel', 'Sunset Cruise', 'Wine Tasting', 'Island Tour', 'Airport Transfer']
    }
  ];

  const categories = [
    { id: 'all', name: 'All Packages' },
    { id: 'beach', name: 'Beach Getaways' },
    { id: 'cultural', name: 'Cultural Tours' },
    { id: 'adventure', name: 'Adventure' },
    { id: 'luxury', name: 'Luxury Escapes' }
  ];

  const filteredPackages = selectedCategory === 'all' 
    ? packages 
    : packages.filter(pkg => pkg.category === selectedCategory);

  const handleBooking = (pkg) => {
    setBookingDetails({
      title: pkg.name,
      destination: pkg.destination,
      duration: pkg.duration,
      price: pkg.price,
      originalPrice: pkg.originalPrice,
      description: pkg.description,
      highlights: pkg.highlights,
      totalAmount: pkg.price
    });
    
    setShowPayment(true);
  };

  const handlePaymentSuccess = (paymentResult) => {
    toast.success('Package booking confirmed! Check your email for details.');
    setShowPayment(false);
    setBookingDetails(null);
    // Navigate to user panel to see the booking
    window.location.href = '/user';
  };

  const handlePaymentCancel = () => {
    setShowPayment(false);
    setBookingDetails(null);
  };

  if (showPayment && bookingDetails) {
    return (
      <Payment
        bookingDetails={bookingDetails}
        onSuccess={handlePaymentSuccess}
        onCancel={handlePaymentCancel}
        totalAmount={bookingDetails.totalAmount}
        bookingType="Package"
      />
    );
  }

  return (
    <div className="packages-page">
      {/* Navigation */}
      <Navigation currentPage="packages" />

      {/* Hero Section */}
      <section className="packages-hero">
        <div className="hero-content">
          <h1>Amazing Travel Packages</h1>
          <p>Discover curated experiences designed for unforgettable memories</p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="search-filter-section">
        <div className="container">
          <div className="search-box">
            <div className="search-input large-search-input">
              <FaSearch className="search-icon" />
              <input type="text" placeholder="Search packages..." />
            </div>
            <button className="search-btn small-search-btn">Search</button>
          </div>
          
          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="packages-section">
        <div className="container">
          <div className="packages-header">
            <h2>Featured Packages</h2>
            <p>Handpicked experiences for every type of traveler</p>
          </div>

          <div className="packages-grid">
            {filteredPackages.map((pkg) => (
              <div key={pkg.id} className="package-card">
                <div className="package-image">
                  <img src={pkg.image} alt={pkg.name} />
                  <div className="package-overlay">
                    <button className="favorite-btn">
                      <FaHeart />
                    </button>
                    <div className="package-badge">
                      <span className="discount">
                        {Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)}% OFF
                      </span>
                    </div>
                  </div>
                </div>

                <div className="package-content">
                  <div className="package-header">
                    <h3>{pkg.name}</h3>
                    <div className="package-rating">
                      <FaStar className="star" />
                      <span>{pkg.rating}</span>
                      <span className="reviews">({pkg.reviews} reviews)</span>
                    </div>
                  </div>

                  <div className="package-details">
                    <div className="detail-item">
                      <FaMapMarkedAlt />
                      <span>{pkg.destination}</span>
                    </div>
                    <div className="detail-item">
                      <FaClock />
                      <span>{pkg.duration}</span>
                    </div>
                  </div>

                  <p className="package-description">{pkg.description}</p>

                  <div className="package-highlights">
                    <h4>Highlights:</h4>
                    <ul>
                      {pkg.highlights.slice(0, 3).map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="package-footer">
                    <div className="price-info">
                      <span className="current-price">₹{(pkg.price * 83).toLocaleString('en-IN')}</span>
                      <span className="original-price">₹{(pkg.originalPrice * 83).toLocaleString('en-IN')}</span>
                    </div>
                    <button 
                      className="book-package-btn"
                      onClick={() => handleBooking(pkg)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>Why Choose Our Packages?</h2>
          <div className="features-grid">
            <div className="feature">
              <FaHotel className="feature-icon" />
              <h3>Quality Accommodation</h3>
              <p>Carefully selected hotels and resorts for your comfort</p>
            </div>
            <div className="feature">
              <FaUsers className="feature-icon" />
              <h3>Expert Guides</h3>
              <p>Professional local guides to enhance your experience</p>
            </div>
            <div className="feature">
              <FaPlane className="feature-icon" />
              <h3>Flexible Booking</h3>
              <p>Easy cancellation and modification options</p>
            </div>
            <div className="feature">
              <FaStar className="feature-icon" />
              <h3>Best Value</h3>
              <p>Competitive prices with premium experiences</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Journey?</h2>
            <p>Contact our travel experts for personalized recommendations</p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary">Contact Us</Link>
              <Link to="/destinations" className="btn btn-secondary">Explore More</Link>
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
                <li><Link to="/packages">Packages</Link></li>
                <li><Link to="/destinations">Destinations</Link></li>
                <li><Link to="/places">Places</Link></li>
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
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaMapMarkedAlt /></a>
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

export default Packages; 