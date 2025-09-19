import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaPlane, FaUser, FaCalendar, FaMapMarkedAlt, FaEdit, FaTrash, FaStar } from 'react-icons/fa';
import Navigation from '../components/Navigation';
import bookingService from '../services/bookingService';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);

  // Check if user is authenticated and load data
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser) {
      // Redirect to login if not authenticated
      navigate('/login');
      return;
    }
    const parsedUser = JSON.parse(savedUser);
    setUser(parsedUser);
    
    // Load bookings from localStorage
    const userBookings = bookingService.getBookings();
    setBookings(userBookings);
  }, [navigate]);

  // Show loading or redirect if user not loaded
  if (!user) {
    return <div>Loading...</div>;
  }

  // Dynamic stats based on actual data
  const stats = [
    { label: 'Total Bookings', value: bookings.length.toString(), icon: <FaPlane /> },
    { label: 'Upcoming Trips', value: bookings.filter(b => b.status === 'Confirmed').length.toString(), icon: <FaCalendar /> },
    { label: 'Visited Countries', value: '8', icon: <FaMapMarkedAlt /> },
    { label: 'Loyalty Points', value: (user.loyaltyPoints || 0).toLocaleString(), icon: <FaStar /> }
  ];

  return (
    <div className="dashboard-page">
      {/* Navigation */}
      <Navigation currentPage="dashboard" />

      {/* Dashboard Content */}
      <section className="dashboard-section">
        <div className="dashboard-container">
          {/* Sidebar */}
          <div className="dashboard-sidebar">
            <div className="user-profile">
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt={user.firstName} className="user-avatar" />
              <h3>{user.firstName} {user.lastName}</h3>
              <p>{user.email}</p>
              <span className="member-since">Member since {user.memberSince || 'Recently'}</span>
            </div>

            <nav className="dashboard-nav">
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
                className={`nav-tab ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <FaEdit /> Edit Profile
              </button>
            </nav>

            <div className="logout-section">
              <p className="logout-note">Logout is available in the top navigation</p>
            </div>
          </div>

          {/* Main Content */}
          <div className="dashboard-main">
            {activeTab === 'overview' && (
              <div className="overview-tab">
                <h2>Dashboard Overview</h2>
                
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

                <div className="recent-bookings">
                  <h3>Recent Bookings</h3>
                  <div className="bookings-list">
                    {bookings.slice(0, 3).map((booking) => (
                      <div key={booking.id} className="booking-item">
                        <div className="booking-info">
                          <h4>{booking.type} - {booking.destination}</h4>
                          <p>Date: {booking.date}</p>
                          <span className={`status ${booking.status.toLowerCase()}`}>
                            {booking.status}
                          </span>
                        </div>
                        <div className="booking-price">
                          {booking.price}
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
                        <p><strong>Price:</strong> {booking.price}</p>
                      </div>
                      <div className="booking-actions">
                        <button className="action-btn edit">
                          <FaEdit /> Edit
                        </button>
                        <button className="action-btn delete">
                          <FaTrash /> Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="profile-tab">
                <h2>Edit Profile</h2>
                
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
                    <input type="tel" placeholder="Enter phone number" />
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

export default Dashboard; 