import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const FailPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { score, totalQuestions } = location.state || {};

  return (
    <div className="fail-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#40409e', color: 'white', fontFamily: 'Arial, sans-serif', padding: '0 20px', boxSizing: 'border-box' }}>
      <div className="fail-message" style={{ textAlign: 'center', background: 'white', color: '#333', padding: '40px', borderRadius: '15px', boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2)', maxWidth: '600px', width: '100%', transform: 'scale(1.05)', transition: 'transform 0.3s ease-in-out' }}>
        <h1 style={{ fontSize: '40px', marginBottom: '20px', color: '#f44336', fontWeight: 'bold' }}>Test Failed</h1>
        <p style={{ fontSize: '20px', marginBottom: '30px', lineHeight: '1.6', fontWeight: '500', color: '#444' }}>Your score: {score} out of {totalQuestions}</p>

        <div className="button-container" style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px' }}>
          <button
            onClick={() => navigate(-1)} // Navigate back to the test page
            style={{
              padding: '14px 24px',
              fontSize: '18px',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              backgroundColor: '#ff9800', // Orange color
              color: 'white',
              width: '48%',
              transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
            }}
            className="btn-secondary"
          >
            Retry Test
          </button>
          <button
            onClick={() => navigate('/home')} // Navigate to the home page
            style={{
              padding: '14px 24px',
              fontSize: '18px',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              backgroundColor: '#4caf50', // Green color
              color: 'white',
              width: '48%',
              transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
            }}
            className="btn-primary"
          >
            Consult Course
          </button>
        </div>
      </div>
    </div>
  );
};

export default FailPage;
