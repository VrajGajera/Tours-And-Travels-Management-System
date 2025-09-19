import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPlane, FaMapMarkedAlt, FaStar, FaClock, FaUsers, FaHeart } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Navigation from '../components/Navigation';
import Payment from '../components/Payment';
import './Destinations.css';

const Destinations = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [showPayment, setShowPayment] = useState(false);
  // const [selectedDestination, setSelectedDestination] = useState(null);
  const [bookingDetails, setBookingDetails] = useState(null);

  const destinations = [
    {
      id: 1,
      name: 'Bali, Indonesia',
      region: 'Asia',
      description: 'Tropical paradise with rich culture and stunning beaches',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.8,
      reviews: 1245,
      bestTime: 'April - October',
      avgPrice: '$899',
      highlights: ['Beaches', 'Temples', 'Culture', 'Adventure']
    },
    {
      id: 2,
      name: 'Santorini, Greece',
      region: 'Europe',
      description: 'Iconic white-washed buildings and breathtaking sunsets',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.9,
      reviews: 892,
      bestTime: 'June - September',
      avgPrice: '$1299',
      highlights: ['Sunsets', 'Wine', 'Islands', 'Romance']
    },
    {
      id: 3,
      name: 'Maldives',
      region: 'Asia',
      description: 'Crystal clear waters and overwater luxury',
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.7,
      reviews: 567,
      bestTime: 'November - April',
      avgPrice: '$1599',
      highlights: ['Luxury', 'Beaches', 'Diving', 'Relaxation']
    },
    {
      id: 4,
      name: 'Swiss Alps',
      region: 'Europe',
      description: 'Majestic mountains and alpine adventures',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.6,
      reviews: 734,
      bestTime: 'December - March',
      avgPrice: '$1099',
      highlights: ['Mountains', 'Skiing', 'Hiking', 'Nature']
    },
    {
      id: 5,
      name: 'Tokyo, Japan',
      region: 'Asia',
      description: 'Modern metropolis with ancient traditions',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.5,
      reviews: 1103,
      bestTime: 'March - May',
      avgPrice: '$1199',
      highlights: ['Culture', 'Technology', 'Food', 'Shopping']
    },
    {
      id: 6,
      name: 'New York City',
      region: 'North America',
      description: 'The city that never sleeps',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.4,
      reviews: 1456,
      bestTime: 'September - November',
      avgPrice: '$999',
      highlights: ['City Life', 'Culture', 'Shopping', 'Entertainment']
    }
  ];

  const regions = [
    { id: 'all', name: 'All Regions' },
    { id: 'Asia', name: 'Asia' },
    { id: 'Europe', name: 'Europe' },
    { id: 'North America', name: 'North America' },
    { id: 'Africa', name: 'Africa' },
    { id: 'South America', name: 'South America' }
  ];

  const filteredDestinations = selectedRegion === 'all' 
    ? destinations 
    : destinations.filter(dest => dest.region === selectedRegion);

  const handleBooking = (destination) => {
    // setSelectedDestination(destination);
    
    setBookingDetails({
      title: destination.name,
      region: destination.region,
      description: destination.description,
      bestTime: destination.bestTime,
      avgPrice: destination.avgPrice,
      highlights: destination.highlights,
      totalAmount: parseInt(destination.avgPrice.replace('$', '')) * 83
    });
    
    setShowPayment(true);
  };

  const handlePaymentSuccess = (paymentResult) => {
    toast.success('Destination booking confirmed! Check your email for details.');
    setShowPayment(false);
    // setSelectedDestination(null);
    setBookingDetails(null);
  };

  const handlePaymentCancel = () => {
    setShowPayment(false);
    // setSelectedDestination(null);
    setBookingDetails(null);
  };

  if (showPayment && bookingDetails) {
    return (
              <Payment
          bookingDetails={bookingDetails}
          onSuccess={handlePaymentSuccess}
          onCancel={handlePaymentCancel}
          totalAmount={bookingDetails.totalAmount}
          bookingType="Destination"
        />
    );
  }

  return (
    <div className="destinations-page">
      {/* Navigation */}
      <Navigation currentPage="destinations" />

      {/* Hero Section */}
      <section className="destinations-hero">
        <div className="hero-content">
          <h1>Explore Amazing Destinations</h1>
          <p>Discover the world's most beautiful places</p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="filter-section">
        <div className="container">
          <div className="region-filters">
            {regions.map((region) => (
              <button
                key={region.id}
                className={`region-btn ${selectedRegion === region.id ? 'active' : ''}`}
                onClick={() => setSelectedRegion(region.id)}
              >
                {region.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="destinations-section">
        <div className="container">
          <div className="destinations-grid">
            {filteredDestinations.map((destination) => (
              <div key={destination.id} className="destination-card">
                <div className="destination-image">
                  <img src={destination.image} alt={destination.name} />
                  <div className="destination-overlay">
                    <button className="favorite-btn">
                      <FaHeart />
                    </button>
                    <div className="destination-badge">
                      <span>{destination.region}</span>
                    </div>
                  </div>
                </div>

                <div className="destination-content">
                  <div className="destination-header">
                    <h3>{destination.name}</h3>
                    <div className="destination-rating">
                      <FaStar className="star" />
                      <span>{destination.rating}</span>
                      <span className="reviews">({destination.reviews} reviews)</span>
                    </div>
                  </div>

                  <p className="destination-description">{destination.description}</p>

                  <div className="destination-details">
                    <div className="detail-item">
                      <FaClock />
                      <span>Best Time: {destination.bestTime}</span>
                    </div>
                    <div className="detail-item">
                      <FaUsers />
                      <span>From ₹{parseInt(destination.avgPrice.replace('$','')) * 83}</span>
                    </div>
                  </div>

                  <div className="destination-highlights">
                    {destination.highlights.map((highlight, index) => (
                      <span key={index} className="highlight-tag">{highlight}</span>
                    ))}
                  </div>

                  <div className="destination-footer">
                    <Link to={`/packages?destination=${destination.name}`} className="explore-btn">
                      Explore Packages
                    </Link>
                    <button 
                      className="book-btn"
                      onClick={() => handleBooking(destination)}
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
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaPlane /></a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaMapMarkedAlt /></a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaStar /></a>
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

export default Destinations; 