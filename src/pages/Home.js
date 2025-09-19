import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlane, FaHotel, FaMapMarkedAlt, FaGift, FaSearch } from 'react-icons/fa';
import Navigation from '../components/Navigation';
import './Home.css';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [user, setUser] = useState(null);

  // Check if user is logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);



  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80',
      title: 'Discover Amazing Destinations',
      subtitle: 'Explore the world with our curated travel experiences'
    },
    {
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      title: 'Luxury Travel Packages',
      subtitle: 'Premium experiences for the discerning traveler'
    },
    {
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      title: 'Adventure Awaits',
      subtitle: 'Create unforgettable memories with our adventure tours'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const features = [
    {
      icon: <FaPlane />,
      title: 'Flight Booking',
      description: 'Find the best deals on flights worldwide'
    },
    {
      icon: <FaHotel />,
      title: 'Hotel Reservations',
      description: 'Luxury and budget accommodations'
    },
    {
      icon: <FaMapMarkedAlt />,
      title: 'Tour Packages',
      description: 'Curated travel experiences'
    },
    {
      icon: <FaGift />,
      title: 'Special Offers',
      description: 'Exclusive deals and discounts'
    }
  ];

  const popularDestinations = [
    {
      name: 'Bali, Indonesia',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      price: '$899'
    },
    {
      name: 'Santorini, Greece',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      price: '$1299'
    },
    {
      name: 'Maldives',
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      price: '$1599'
    },
    {
      name: 'Swiss Alps',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      price: '$1099'
    }
  ];

  return (
    <div className="home">
      {/* Navigation */}
      <Navigation currentPage="home" />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-slides">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="hero-content">
                <h1>{slide.title}</h1>
                <p>{slide.subtitle}</p>
                <div className="hero-buttons">
                  <Link to="/packages" className="btn btn-primary">Explore Packages</Link>
                  <Link to="/flights" className="btn btn-secondary">Book Flights</Link>
                  <Link to="/hotels" className="btn btn-secondary">Find Hotels</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="hero-dots">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <div className="container">
          <div className="search-box">
            <h2>Find Your Perfect Trip</h2>
            <div className="search-form">
              <div className="search-input">
                <FaSearch className="search-icon" />
                <input type="text" placeholder="Where do you want to go?" />
              </div>
              <div className="search-input">
                <input type="date" placeholder="Check-in" />
              </div>
              <div className="search-input">
                <input type="date" placeholder="Check-out" />
              </div>
              <div className="search-input">
                <select>
                  <option>Travelers</option>
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4+</option>
                </select>
              </div>
              <button className="search-btn">Search</button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="destinations">
        <div className="container">
          <h2 className="section-title">Popular Destinations</h2>
          <div className="destinations-grid">
            {popularDestinations.map((destination, index) => (
              <div key={index} className="destination-card">
                <div className="destination-image">
                  <img src={destination.image} alt={destination.name} />
                  <div className="destination-overlay">
                    <span className="destination-price">From {destination.price}</span>
                  </div>
                </div>
                <div className="destination-content">
                  <h3>{destination.name}</h3>
                  <Link to="/packages" className="btn btn-outline">Explore</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Adventure?</h2>
            <p>Join thousands of travelers who trust us for their dream vacations</p>
            <div className="cta-buttons">
              <Link to="/signup" className="btn btn-primary">Get Started</Link>
              <Link to="/packages" className="btn btn-secondary">View Packages</Link>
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

export default Home; 