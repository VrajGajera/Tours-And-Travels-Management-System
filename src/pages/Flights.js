import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPlane, FaSearch, FaCalendarAlt, FaMapMarkerAlt, FaUser, FaStar, FaClock, FaDollarSign } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Navigation from '../components/Navigation';
import Payment from '../components/Payment';
import './Flights.css';

const Flights = () => {
  const [searchForm, setSearchForm] = useState({
    from: '',
    to: '',
    departure: '',
    return: '',
    passengers: '1',
    class: 'Economy'
  });

  const [showPayment, setShowPayment] = useState(false);
  // const [selectedFlight, setSelectedFlight] = useState(null);
  const [bookingDetails, setBookingDetails] = useState(null);
  
  const [flights] = useState([
    {
      id: 1,
      airline: 'Emirates',
      flightNumber: 'EK123',
      from: 'New York',
      to: 'London',
      departure: '10:30 AM',
      arrival: '10:30 PM',
      duration: '7h 30m',
      price: 899,
      stops: 'Direct',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 2,
      airline: 'British Airways',
      flightNumber: 'BA456',
      from: 'London',
      to: 'Paris',
      departure: '2:15 PM',
      arrival: '5:30 PM',
      duration: '1h 15m',
      price: 299,
      stops: 'Direct',
      rating: 4.2,
      image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 3,
      airline: 'Lufthansa',
      flightNumber: 'LH789',
      from: 'Paris',
      to: 'Tokyo',
      departure: '11:45 AM',
      arrival: '7:30 AM',
      duration: '11h 45m',
      price: 1299,
      stops: '1 Stop',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 4,
      airline: 'Singapore Airlines',
      flightNumber: 'SQ321',
      from: 'Tokyo',
      to: 'Singapore',
      departure: '9:20 AM',
      arrival: '4:45 PM',
      duration: '7h 25m',
      price: 599,
      stops: 'Direct',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    }
  ]);
  const [filteredFlights, setFilteredFlights] = useState(flights);
  const [searchPerformed, setSearchPerformed] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchPerformed(true);
    const from = searchForm.from.trim().toLowerCase();
    const to = searchForm.to.trim().toLowerCase();
    const flightClass = searchForm.class.trim().toLowerCase();
    const filtered = flights.filter(flight =>
      flight.from.toLowerCase().includes(from) &&
      flight.to.toLowerCase().includes(to) &&
      (flightClass === 'economy' || flightClass === '' || (flight.class ? flight.class.toLowerCase() === flightClass : true))
    );
    if (filtered.length === 0) {
      // Add a placeholder flight if no real flights match
      setFilteredFlights([
        {
          id: 'virtual',
          airline: 'Imagination Air',
          flightNumber: 'IA123',
          from: searchForm.from || 'Any City',
          to: searchForm.to || 'Any City',
          departure: searchForm.departure || '10:00 AM',
          arrival: searchForm.return || '2:00 PM',
          duration: '4h 00m',
          price: 999,
          stops: 'Direct',
          rating: 4.5,
          class: searchForm.class,
          image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
          isVirtual: true
        }
      ]);
    } else {
      setFilteredFlights(filtered);
    }
  };

  const handleInputChange = (e) => {
    setSearchForm({
      ...searchForm,
      [e.target.name]: e.target.value
    });
  };

  const handleBooking = (flight) => {
    // setSelectedFlight(flight);
    const totalAmount = flight.price * parseInt(searchForm.passengers);
    
    setBookingDetails({
      title: `${flight.airline} - ${flight.flightNumber}`,
      from: flight.from,
      to: flight.to,
      departure: searchForm.departure,
      return: searchForm.return,
      passengers: parseInt(searchForm.passengers),
      class: searchForm.class,
      departureTime: flight.departure,
      arrivalTime: flight.arrival,
      duration: flight.duration,
      pricePerPassenger: flight.price,
      totalAmount: totalAmount
    });
    
    setShowPayment(true);
  };

  const handlePaymentSuccess = (paymentResult) => {
    toast.success('Flight booking confirmed! Check your email for details.');
    setShowPayment(false);
    setBookingDetails(null);
    // Navigate to user panel to see the booking
    window.location.href = '/user';
  };

  const handlePaymentCancel = () => {
    setShowPayment(false);
    // setSelectedFlight(null);
    setBookingDetails(null);
  };

  if (showPayment && bookingDetails) {
    return (
              <Payment
          bookingDetails={bookingDetails}
          onSuccess={handlePaymentSuccess}
          onCancel={handlePaymentCancel}
          totalAmount={bookingDetails.totalAmount}
          bookingType="Flight"
        />
    );
  }

  return (
    <div className="flights-page">
      {/* Navigation */}
      <Navigation currentPage="flights" />

      {/* Hero Section */}
      <section className="flights-hero">
        <div className="hero-content">
          <h1>Find Your Perfect Flight</h1>
          <p>Search and book flights to destinations worldwide</p>
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <div className="container">
          <form className="search-form horizontal-search-form" onSubmit={handleSearch}>
            <div className="horizontal-search-row">
              <div className="search-group">
                <FaMapMarkerAlt className="search-icon" />
                <input
                  type="text"
                  name="from"
                  placeholder="From"
                  value={searchForm.from}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="search-group">
                <FaMapMarkerAlt className="search-icon" />
                <input
                  type="text"
                  name="to"
                  placeholder="To"
                  value={searchForm.to}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="search-group">
                <FaCalendarAlt className="search-icon" />
                <input
                  type="date"
                  name="departure"
                  value={searchForm.departure}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="search-group">
                <FaCalendarAlt className="search-icon" />
                <input
                  type="date"
                  name="return"
                  value={searchForm.return}
                  onChange={handleInputChange}
                />
              </div>
              <div className="search-group">
                <FaUser className="search-icon" />
                <select
                  name="passengers"
                  value={searchForm.passengers}
                  onChange={handleInputChange}
                >
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="3">3 Passengers</option>
                  <option value="4">4 Passengers</option>
                  <option value="5">5+ Passengers</option>
                </select>
              </div>
              <div className="search-group">
                <select
                  name="class"
                  value={searchForm.class}
                  onChange={handleInputChange}
                >
                  <option value="Economy">Economy</option>
                  <option value="Business">Business</option>
                  <option value="First">First Class</option>
                </select>
              </div>
              <button type="submit" className="search-btn">
                <FaSearch /> Search Flights
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Flights Results */}
      <section className="flights-results">
        <div className="container">
          <div className="results-header">
            <h2>Available Flights</h2>
            <div className="filters">
              <select>
                <option>Sort by: Price</option>
                <option>Sort by: Duration</option>
                <option>Sort by: Departure Time</option>
              </select>
            </div>
          </div>

          <div className="flights-grid">
            {(searchPerformed ? filteredFlights : flights).length === 0 ? (
              <div style={{textAlign: 'center', color: '#888', fontSize: '1.2rem', margin: '2rem 0'}}>
                No flights found matching your search.
              </div>
            ) : (
              (searchPerformed ? filteredFlights : flights).map((flight) => (
                <div key={flight.id} className="flight-card">
                  <div className="flight-header">
                    <div className="airline-info">
                      <img src={flight.image} alt={flight.airline} className="airline-logo" />
                      <div>
                        <h3>{flight.airline}</h3>
                        <p>{flight.flightNumber}</p>
                      </div>
                    </div>
                    <div className="flight-rating">
                      <FaStar className="star" />
                      <span>{flight.rating}</span>
                    </div>
                  </div>

                  <div className="flight-route">
                    <div className="route-info">
                      <div className="departure">
                        <h4>{flight.departure}</h4>
                        <p>{flight.from}</p>
                      </div>
                      <div className="flight-duration">
                        <div className="duration-line">
                          <FaPlane className="plane-icon" />
                        </div>
                        <p>{flight.duration}</p>
                        <span className="stops">{flight.stops}</span>
                      </div>
                      <div className="arrival">
                        <h4>{flight.arrival}</h4>
                        <p>{flight.to}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flight-footer">
                    <div className="price-info">
                      <span className="price">₹{(flight.price * 83).toLocaleString('en-IN')}</span>
                      <span className="per-person">per person</span>
                    </div>
                    <button 
                    className="book-btn"
                    onClick={() => handleBooking(flight)}
                  >
                    Book Now
                  </button>
                  </div>
                  {flight.isVirtual && (
                    <div style={{color: '#3498db', fontWeight: 'bold', marginBottom: '0.5rem'}}>This is a sample flight for your search.</div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>Why Book with Us?</h2>
          <div className="features-grid">
            <div className="feature">
              <FaDollarSign className="feature-icon" />
              <h3>Best Prices</h3>
              <p>Guaranteed lowest prices on flights worldwide</p>
            </div>
            <div className="feature">
              <FaClock className="feature-icon" />
              <h3>24/7 Support</h3>
              <p>Round-the-clock customer support for your peace of mind</p>
            </div>
            <div className="feature">
              <FaPlane className="feature-icon" />
              <h3>Flexible Booking</h3>
              <p>Easy cancellation and modification options</p>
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
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaPlane /></a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaUser /></a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaSearch /></a>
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

export default Flights; 