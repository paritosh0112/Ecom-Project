import React from 'react';

const NotFound = () => {
  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: 'linear-gradient(135deg, #1f1c2c, #928DAB)',
    color: '#fff',
    textAlign: 'center',
    fontFamily: 'Poppins, sans-serif',
    overflow: 'hidden',
  };

  const h1Style = {
    fontSize: '10rem',
    margin: 0,
    background: 'linear-gradient(45deg, #ff6b6b, #f8e71c, #4facfe, #00f2fe)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundSize: '200% 200%',
    animation: 'float 3s ease-in-out infinite, colorShift 5s infinite linear',
  };

  const h2Style = {
    fontSize: '2rem',
    margin: '10px 0',
    opacity: 0.8,
  };

  const pStyle = {
    fontSize: '1.2rem',
    opacity: 0.7,
    margin: '20px 0',
  };

  const buttonStyle = {
    display: 'inline-block',
    padding: '12px 30px',
    background: '#ff6b6b',
    color: '#fff',
    textDecoration: 'none',
    fontSize: '1.1rem',
    borderRadius: '30px',
    transition: 'transform 0.3s ease, background 0.3s ease',
    cursor: 'pointer',
  };

  return (
    <>
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }

          @keyframes colorShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          a:hover {
            transform: scale(1.1);
            background: #f94c4c;
          }
        `}
      </style>

      <div style={containerStyle}>
        <h1 style={h1Style}>404</h1>
        <h2 style={h2Style}>Oops! Page Not Found</h2>
        <p style={pStyle}>The page you are looking for doesn’t exist or has been moved.</p>
        <a href="/" style={buttonStyle}>Go Home</a>
      </div>
    </>
  );
};

export default NotFound;
