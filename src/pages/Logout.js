import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa';
import './Logout.css';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate logout process
    const timer = setTimeout(() => {
      navigate('/');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="logout-page">
      <div className="logout-container">
        <div className="logout-card">
          <div className="logout-icon">
            <FaSignOutAlt />
          </div>
          <h2>Logging Out...</h2>
          <p>You have been successfully logged out.</p>
          <div className="loading-spinner">
            <div className="spinner"></div>
          </div>
          <p className="redirect-text">Redirecting to home page...</p>
        </div>
      </div>
    </div>
  );
};

export default Logout; 