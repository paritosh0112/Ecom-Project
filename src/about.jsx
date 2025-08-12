import React from 'react';

const About = () => {
  const sectionStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 10%',
    gap: '50px',
    fontFamily: 'Poppins, sans-serif',
    background: '#f8f9fa',
    color: '#333',
    flexWrap: 'wrap', // For responsiveness
  };

  const imageStyle = {
    flex: 1,
    textAlign: 'center',
  };

  const imgTagStyle = {
    width: '100%',
    maxWidth: '400px',
    borderRadius: '15px',
    boxShadow: '0 6px 15px rgba(0, 0, 0, 0.2)',
    transition: 'transform 0.3s ease',
  };

  const contentStyle = {
    flex: 1,
    textAlign: 'left',
    minWidth: '280px',
  };

  const headingStyle = {
    fontSize: '2.5rem',
    marginBottom: '15px',
    color: '#222',
  };

  const paragraphStyle = {
    fontSize: '1.1rem',
    lineHeight: '1.7',
    marginBottom: '20px',
    color: '#555',
  };

  const buttonStyle = {
    padding: '12px 25px',
    background: '#4facfe',
    border: 'none',
    color: '#fff',
    borderRadius: '25px',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background 0.3s ease, transform 0.3s ease',
  };

  return (
    <>
      <style>
        {`
          img:hover {
            transform: scale(1.05);
          }
          button:hover {
            background: #00c6ff;
            transform: scale(1.05);
          }
        `}
      </style>
      <section style={sectionStyle}>
        <div style={imageStyle}>
          <img
            src="https://th.bing.com/th/id/R.2184be0d828c8c0b42bcdab02acaadac?rik=cnQmLCzFR74wVw&pid=ImgRaw&r=0&sres=1&sresct=1"
            alt="About Us"
            style={imgTagStyle}
          />
        </div>
        <div style={contentStyle}>
          <h1 style={headingStyle}>About Our Store</h1>
          <p style={paragraphStyle}>
            Welcome to ShopEase! We provide a wide range of high-quality products,
            from fashion to gadgets, at the best prices. Our mission is to make 
            online shopping easy and enjoyable for everyone.
          </p>
          <button style={buttonStyle}>Learn More</button>
        </div>
      </section>
    </>
  );
};

export default About;
