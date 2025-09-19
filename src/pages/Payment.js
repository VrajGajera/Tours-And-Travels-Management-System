import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Payment = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to home page since Payment is a component, not a page
    navigate('/');
  }, [navigate]);

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      fontSize: '1.2rem'
    }}>
      Redirecting...
    </div>
  );
};

export default Payment;