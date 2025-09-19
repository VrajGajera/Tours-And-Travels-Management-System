import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaPlane, FaUser, FaCalendar, FaMapMarkedAlt, 
  FaEdit, FaTrash, FaHeart, FaStar, FaCreditCard,
  FaHistory, FaCog, FaBell, FaGift, FaTicketAlt, FaHotel
} from 'react-icons/fa';
import Navigation from '../components/Navigation';
import bookingService from '../services/bookingService';
import './UserPanel.css';

const UserPanel = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState(() => {
    // Get user from localStorage or use default
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      return {
        ...parsedUser,
        phone: parsedUser.phone || '+1 (555) 123-4567',
        avatar: parsedUser.avatar || 'https://via.placeholder.com/80x80/667eea/ffffff?text=U'
      };
    }
    return {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1 (555) 123-4567',
      membershipTier: 'Gold',
      loyaltyPoints: 2450,
      memberSince: 'January 2024',
      avatar: 'https://via.placeholder.com/80x80/667eea/ffffff?text=JD'
    };
  });

  const [bookings, setBookings] = useState([]);

  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      type: 'Destination',
      name: 'Tokyo, Japan',
      image: 'https://via.placeholder.com/300x200/667eea/ffffff?text=Tokyo',
      price: 'From $1200'
    },
    {
      id: 2,
      type: 'Hotel',
      name: 'Ritz Paris',
      image: 'https://via.placeholder.com/300x200/28a745/ffffff?text=Ritz',
      price: 'From $800/night'
    }
  ]);

  const [reviews, setReviews] = useState([
    {
      id: 1,
      destination: 'Bali, Indonesia',
      rating: 5,
      comment: 'Amazing experience! The beaches were beautiful and the culture was fascinating.',
      date: '2024-02-15'
    },
    {
      id: 2,
      destination: 'Paris, France',
      rating: 4,
      comment: 'Great city with amazing food and architecture. Highly recommended!',
      date: '2024-01-20'
    }
  ]);

  // Load bookings from localStorage
  useEffect(() => {
    const loadBookings = () => {
      const userBookings = bookingService.getBookings();
      setBookings(userBookings);
    };

    loadBookings();
    
    // Listen for storage changes to update bookings in real-time
    const handleStorageChange = (e) => {
      if (e.key === 'userBookings') {
        loadBookings();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const stats = [
    { label: 'Total Bookings', value: bookings.length, icon: <FaPlane /> },
    { label: 'Upcoming Trips', value: bookings.filter(b => b.status === 'Confirmed').length, icon: <FaCalendar /> },
    { label: 'Visited Countries', value: '8', icon: <FaMapMarkedAlt /> },
    { label: 'Loyalty Points', value: user.loyaltyPoints.toLocaleString(), icon: <FaStar /> }
  ];

  const handleBookingAction = (bookingId, action) => {
    if (action === 'delete') {
      try {
        bookingService.deleteBooking(bookingId);
        setBookings(bookingService.getBookings());
      } catch (error) {
        console.error('Error deleting booking:', error);
      }
    } else if (action === 'edit') {
      // Handle edit action
      // TODO: Implement edit functionality
    }
  };

  const handleWishlistAction = (itemId, action) => {
    if (action === 'remove') {
      setWishlist(wishlist.filter(item => item.id !== itemId));
    }
  };

  return (
    <div className="user-panel">
      {/* Navigation */}
      <Navigation />

      {/* User Panel Content */}
      <section className="user-section">
        <div className="user-container">
          {/* Sidebar */}
          <div className="user-sidebar">
            <div className="user-profile">
              <img 
                src={user.avatar} 
                alt={user.firstName} 
                className="user-avatar"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/80x80/667eea/ffffff?text=U';
                }}
              />
              <h3>{user.firstName} {user.lastName}</h3>
              <p>{user.email}</p>
              <div className="membership-info">
                <span className={`tier-badge ${user.membershipTier.toLowerCase()}`}>
                  {user.membershipTier}
                </span>
                <p className="points-info">{user.loyaltyPoints} points</p>
              </div>
              <span className="member-since">Member since {user.memberSince}</span>
            </div>

            <nav className="user-nav">
              <button 
                className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                <FaUser /> Overview
              </button>
              <button 
                className={`nav-tab ${activeTab === 'bookings' ? 'active' : ''}`}
                onClick={() => setActiveTab('bookings')}
              >
                <FaPlane /> My Bookings
              </button>
              <button 
                className={`nav-tab ${activeTab === 'wishlist' ? 'active' : ''}`}
                onClick={() => setActiveTab('wishlist')}
              >
                <FaHeart /> Wishlist
              </button>
              <button 
                className={`nav-tab ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                <FaStar /> My Reviews
              </button>
              <button 
                className={`nav-tab ${activeTab === 'loyalty' ? 'active' : ''}`}
                onClick={() => setActiveTab('loyalty')}
              >
                <FaGift /> Loyalty Program
              </button>
              <button 
                className={`nav-tab ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <FaCog /> Settings
              </button>
            </nav>

            <div className="logout-section">
              <Link to="/logout" className="logout-btn">
                <FaHistory /> Logout
              </Link>
            </div>
          </div>

          {/* Main Content */}
          <div className="user-main">
            {activeTab === 'overview' && (
              <div className="overview-tab">
                <h2>Welcome back, {user.firstName}!</h2>
                
                <div className="stats-grid">
                  {stats.map((stat, index) => (
                    <div key={index} className="stat-card">
                      <div className="stat-icon">{stat.icon}</div>
                      <div className="stat-content">
                        <h3>{stat.value}</h3>
                        <p>{stat.label}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="quick-actions">
                  <h3>Quick Actions</h3>
                  <div className="actions-grid">
                    <Link to="/flights" className="action-card">
                      <FaPlane />
                      <span>Book Flight</span>
                    </Link>
                    <Link to="/hotels" className="action-card">
                      <FaHotel />
                      <span>Book Hotel</span>
                    </Link>
                    <Link to="/packages" className="action-card">
                      <FaTicketAlt />
                      <span>Travel Package</span>
                    </Link>
                    <Link to="/destinations" className="action-card">
                      <FaMapMarkedAlt />
                      <span>Explore Destinations</span>
                    </Link>
                  </div>
                </div>

                <div className="recent-bookings">
                  <h3>Recent Bookings</h3>
                  <div className="bookings-list">
                    {bookings.slice(0, 3).map((booking) => (
                      <div key={booking.id} className="booking-item">
                        <div className="booking-info">
                          <h4>{booking.type} - {booking.destination}</h4>
                          <p>Date: {booking.date}</p>
                          <p>Code: {booking.bookingCode}</p>
                          <span className={`status ${booking.status.toLowerCase()}`}>
                            {booking.status}
                          </span>
                        </div>
                        <div className="booking-price">
                          ${booking.price}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="bookings-tab">
                <h2>My Bookings</h2>
                
                {bookings.length === 0 && (
                  <div className="no-bookings">
                    <p>No bookings found. Start by booking a flight, hotel, or package!</p>
                    <div className="quick-actions">
                      <Link to="/flights" className="btn btn-primary">Book a Flight</Link>
                      <Link to="/hotels" className="btn btn-secondary">Book a Hotel</Link>
                      <Link to="/packages" className="btn btn-secondary">Book a Package</Link>
                    </div>
                  </div>
                )}
                
                <div className="bookings-grid">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="booking-card">
                      <div className="booking-header">
                        <h3>{booking.type}</h3>
                        <span className={`status ${booking.status.toLowerCase()}`}>
                          {booking.status}
                        </span>
                      </div>
                      <div className="booking-details">
                        <p><strong>Destination:</strong> {booking.destination}</p>
                        <p><strong>Date:</strong> {booking.date}</p>
                        <p><strong>Booking Code:</strong> {booking.bookingCode}</p>
                        <p><strong>Price:</strong> ${booking.price}</p>
                      </div>
                      <div className="booking-actions">
                        <button className="action-btn view">
                          <FaEdit /> View Details
                        </button>
                        <button className="action-btn edit">
                          <FaEdit /> Modify
                        </button>
                        <button 
                          className="action-btn cancel"
                          onClick={() => handleBookingAction(booking.id, 'delete')}
                        >
                          <FaTrash /> Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="wishlist-tab">
                <h2>My Wishlist</h2>
                
                <div className="wishlist-grid">
                  {wishlist.map((item) => (
                    <div key={item.id} className="wishlist-card">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="wishlist-image"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/300x200/667eea/ffffff?text=Image';
                        }}
                      />
                      <div className="wishlist-content">
                        <h3>{item.name}</h3>
                        <p className="item-type">{item.type}</p>
                        <p className="item-price">{item.price}</p>
                        <div className="wishlist-actions">
                          <button className="action-btn book">
                            Book Now
                          </button>
                          <button 
                            className="action-btn remove"
                            onClick={() => handleWishlistAction(item.id, 'remove')}
                          >
                            <FaTrash /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="reviews-tab">
                <h2>My Reviews</h2>
                
                <div className="reviews-grid">
                  {reviews.map((review) => (
                    <div key={review.id} className="review-card">
                      <div className="review-header">
                        <h3>{review.destination}</h3>
                        <div className="rating">
                          {[...Array(5)].map((_, i) => (
                            <FaStar 
                              key={i} 
                              className={i < review.rating ? 'star filled' : 'star'} 
                            />
                          ))}
                        </div>
                      </div>
                      <p className="review-comment">{review.comment}</p>
                      <span className="review-date">{review.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'loyalty' && (
              <div className="loyalty-tab">
                <h2>Loyalty Program</h2>
                
                <div className="loyalty-overview">
                  <div className="loyalty-card">
                    <h3>Current Status</h3>
                    <div className="tier-info">
                      <span className={`tier-badge large ${user.membershipTier.toLowerCase()}`}>
                        {user.membershipTier}
                      </span>
                      <p>You have {user.loyaltyPoints} points</p>
                    </div>
                  </div>
                  
                  <div className="loyalty-benefits">
                    <h3>Your Benefits</h3>
                    <ul>
                      <li>Priority booking</li>
                      <li>Free seat selection</li>
                      <li>Lounge access</li>
                      <li>Extra baggage allowance</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="profile-tab">
                <h2>Account Settings</h2>
                
                <form className="profile-form">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" defaultValue={user.firstName} />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" defaultValue={user.lastName} />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" defaultValue={user.email} />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input type="tel" defaultValue={user.phone} />
                  </div>
                  <div className="form-group">
                    <label>Address</label>
                    <textarea placeholder="Enter your address"></textarea>
                  </div>
                  <button type="submit" className="save-btn">
                    Save Changes
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default UserPanel; 