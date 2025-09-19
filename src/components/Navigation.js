import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaPlane, FaUser, FaCog, FaBars, FaTimes, FaSignOutAlt } from 'react-icons/fa';
import './Navigation.css';

const Navigation = ({ currentPage = '' }) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Check if user is logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    navigate('/');
  };

  const getUserInitials = (firstName, lastName) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  };

  const getUserAvatar = () => {
    if (user?.avatar) {
      return user.avatar;
    }
    // Generate a colored avatar with initials
    const initials = getUserInitials(user?.firstName, user?.lastName);
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
    const color = colors[user?.id % colors.length] || colors[0];
    return `https://via.placeholder.com/40x40/${color.replace('#', '')}/ffffff?text=${initials}`;
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <FaPlane className="logo-icon" />
          <span>TravelEase</span>
        </Link>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}>
            Home
          </Link>
          <Link to="/flights" className={`nav-link ${currentPage === 'flights' ? 'active' : ''}`}>
            Flights
          </Link>
          <Link to="/hotels" className={`nav-link ${currentPage === 'hotels' ? 'active' : ''}`}>
            Hotels
          </Link>
          <Link to="/packages" className={`nav-link ${currentPage === 'packages' ? 'active' : ''}`}>
            Packages
          </Link>
          <Link to="/destinations" className={`nav-link ${currentPage === 'destinations' ? 'active' : ''}`}>
            Destinations
          </Link>
          <Link to="/places" className={`nav-link ${currentPage === 'places' ? 'active' : ''}`}>
            Places
          </Link>
          
          {user ? (
            <div className="user-nav-section">
              {user.isAdmin && (
                <Link to="/admin" className="nav-link admin-link">
                  <FaCog /> Admin Panel
                </Link>
              )}
              
              <div className="user-profile-nav">
                <img 
                  src={getUserAvatar()} 
                  alt={`${user.firstName || user.name || 'User'} ${user.lastName || ''}`}
                  className="user-avatar-nav"
                  onError={(e) => {
                    const initials = getUserInitials(user.firstName || user.name, user.lastName);
                    e.target.src = `https://via.placeholder.com/40x40/667eea/ffffff?text=${initials}`;
                  }}
                />
                <div className="user-info">
                  <span className="user-name">
                    {user.firstName || user.name || 'User'} {user.lastName || ''}
                  </span>
                  <span className="user-email">{user.email}</span>
                </div>
                <div className="user-dropdown">
                  <Link to="/dashboard" className="dropdown-item">
                    <FaUser /> Dashboard
                  </Link>
                  <Link to="/user" className="dropdown-item">
                    <FaUser /> My Account
                  </Link>
                  <button onClick={handleLogout} className="dropdown-item logout-item">
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="auth-nav-section">
              <Link to="/login" className={`nav-link ${currentPage === 'login' ? 'active' : ''}`}>
                Login
              </Link>
              <Link to="/signup" className={`nav-link signup-btn ${currentPage === 'signup' ? 'active' : ''}`}>
                Sign Up
              </Link>
            </div>
          )}
        </div>
        
        <div className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </nav>
  );
};

export default Navigation; 