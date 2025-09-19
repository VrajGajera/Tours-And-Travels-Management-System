import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPlane, FaMapMarkedAlt, FaStar, FaClock, FaUsers, FaHeart, FaCamera } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Payment from '../components/Payment';
import Navigation from '../components/Navigation';
import './Places.css';

const Places = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showPayment, setShowPayment] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  const places = [
    {
      id: 1,
      name: 'Eiffel Tower',
      location: 'Paris, France',
      category: 'landmark',
      description: 'Iconic iron lattice tower on the Champ de Mars in Paris',
      image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.7,
      reviews: 2341,
      bestTime: 'Sunset',
      entryFee: '$25',
      highlights: ['Views', 'Architecture', 'History', 'Photography']
    },
    {
      id: 2,
      name: 'Taj Mahal',
      location: 'Agra, India',
      category: 'landmark',
      description: 'White marble mausoleum and UNESCO World Heritage site',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.9,
      reviews: 1892,
      bestTime: 'Sunrise',
      entryFee: '$15',
      highlights: ['Architecture', 'History', 'Culture', 'Romance']
    },
    {
      id: 3,
      name: 'Central Park',
      location: 'New York City, USA',
      category: 'nature',
      description: 'Urban oasis with walking trails, lakes, and cultural attractions',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.6,
      reviews: 3456,
      bestTime: 'Morning',
      entryFee: 'Free',
      highlights: ['Nature', 'Recreation', 'Culture', 'Relaxation']
    },
    {
      id: 4,
      name: 'Shibuya Crossing',
      location: 'Tokyo, Japan',
      category: 'urban',
      description: 'World\'s busiest pedestrian crossing and symbol of modern Tokyo',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.4,
      reviews: 1234,
      bestTime: 'Evening',
      entryFee: 'Free',
      highlights: ['Urban Life', 'Technology', 'Culture', 'Photography']
    },
    {
      id: 5,
      name: 'Machu Picchu',
      location: 'Peru',
      category: 'landmark',
      description: 'Ancient Incan citadel set high in the Andes Mountains',
      image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.8,
      reviews: 987,
      bestTime: 'Sunrise',
      entryFee: '$45',
      highlights: ['History', 'Adventure', 'Nature', 'Culture']
    },
    {
      id: 6,
      name: 'Santorini Sunset',
      location: 'Santorini, Greece',
      category: 'nature',
      description: 'Breathtaking sunset views over the Aegean Sea',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.9,
      reviews: 1456,
      bestTime: 'Sunset',
      entryFee: 'Free',
      highlights: ['Sunset', 'Romance', 'Photography', 'Relaxation']
    }
  ];

  const categories = [
    { id: 'all', name: 'All Places' },
    { id: 'landmark', name: 'Landmarks' },
    { id: 'nature', name: 'Nature' },
    { id: 'urban', name: 'Urban' },
    { id: 'cultural', name: 'Cultural' }
  ];

  const filteredPlaces = selectedCategory === 'all' 
    ? places 
    : places.filter(place => place.category === selectedCategory);

  const handleBooking = (place) => {
    const entryFee = place.entryFee === 'Free' ? 0 : parseInt(place.entryFee.replace('$', ''));
    
    setBookingDetails({
      title: place.name,
      location: place.location,
      category: place.category,
      description: place.description,
      bestTime: place.bestTime,
      entryFee: place.entryFee,
      highlights: place.highlights,
      totalAmount: entryFee + 50 // Adding service fee
    });
    
    setShowPayment(true);
  };

  const handlePaymentSuccess = (paymentResult) => {
    toast.success('Place booking confirmed! Check your email for details.');
    setShowPayment(false);
    setBookingDetails(null);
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
        bookingType="Place"
      />
    );
  }

  return (
    <div className="places-page">
      <Navigation />

      {/* Hero Section */}
      <section className="places-hero">
        <div className="hero-content">
          <h1>Discover Amazing Places</h1>
          <p>Explore the world's most incredible destinations and landmarks</p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="filter-section">
        <div className="container">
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

      {/* Places Grid */}
      <section className="places-section">
        <div className="container">
          <div className="places-grid">
            {filteredPlaces.map((place) => (
              <div key={place.id} className="place-card">
                <div className="place-image">
                  <img src={place.image} alt={place.name} />
                  <div className="place-overlay">
                    <button className="favorite-btn">
                      <FaHeart />
                    </button>
                    <div className="place-badge">
                      <span>{place.category}</span>
                    </div>
                  </div>
                </div>

                <div className="place-content">
                  <div className="place-header">
                    <h3>{place.name}</h3>
                    <div className="place-rating">
                      <FaStar className="star" />
                      <span>{place.rating}</span>
                      <span className="reviews">({place.reviews} reviews)</span>
                    </div>
                  </div>

                  <div className="place-location">
                    <FaMapMarkedAlt />
                    <span>{place.location}</span>
                  </div>

                  <p className="place-description">{place.description}</p>

                  <div className="place-details">
                    <div className="detail-item">
                      <FaClock />
                      <span>Best Time: {place.bestTime}</span>
                    </div>
                    <div className="detail-item">
                      <FaUsers />
                      <span>Entry: {place.entryFee === 'Free' ? 'Free' : `₹${parseInt(place.entryFee.replace('$','')) * 83}`}</span>
                    </div>
                  </div>

                  <div className="place-highlights">
                    {place.highlights.map((highlight, index) => (
                      <span key={index} className="highlight-tag">{highlight}</span>
                    ))}
                  </div>

                  <div className="place-footer">
                    <Link to={`/packages?place=${place.name}`} className="explore-btn">
                      Plan Visit
                    </Link>
                    <button 
                      className="book-btn"
                      onClick={() => handleBooking(place)}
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
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaPlane /></a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaCamera /></a>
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

export default Places; 