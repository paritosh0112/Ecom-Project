import React from 'react';

const Homme = () => {
  const containerStyle = {
    fontFamily: 'Poppins, sans-serif',
    background: '#f8f9fa',
    minHeight: '100vh',
    margin: 0,
    padding: 0,
  };

  const heroStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    height: '70vh',
    background: 'linear-gradient(135deg, #4facfe, #00f2fe)',
    color: '#fff',
    padding: '20px',
  };

  const heroTitle = {
    fontSize: '3.5rem',
    marginBottom: '10px',
    animation: 'fadeIn 2s ease-in-out',
  };

  const heroSubtitle = {
    fontSize: '1.5rem',
    opacity: 0.9,
    marginBottom: '25px',
  };

  const buttonStyle = {
    padding: '12px 28px',
    backgroundColor: '#ff6b6b',
    color: '#fff',
    border: 'none',
    borderRadius: '25px',
    fontSize: '1.1rem',
    cursor: 'pointer',
    transition: 'transform 0.3s ease, background 0.3s ease',
  };

  const sectionStyle = {
    padding: '50px 20px',
    textAlign: 'center',
  };

  const productGrid = {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    marginTop: '30px',
  };

  const productCard = {
    background: '#fff',
    width: '200px',
    padding: '15px',
    borderRadius: '12px',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease',
    cursor: 'pointer',
  };

  const productImage = {
    width: '100%',
    height: '150px',
    objectFit: 'contain',
    marginBottom: '10px',
  };

  const productName = {
    fontSize: '1rem',
    color: '#333',
    marginBottom: '8px',
  };

  const productPrice = {
    color: '#28a745',
    fontWeight: 'bold',
    fontSize: '1.1rem',
  };

  return (
    <>
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          button:hover {
            transform: scale(1.05);
            background: #f94c4c;
          }

          .product-card:hover {
            transform: scale(1.07);
          }
        `}
      </style>

      <div style={containerStyle}>
        {/* Hero Section */}
        <section style={heroStyle}>
          <h1 style={heroTitle}>Welcome to ShopEase 🛒</h1>
          <p style={heroSubtitle}>Your one-stop shop for fashion, gadgets, and more!</p>
          <button style={buttonStyle}>Shop Now</button>
        </section>

        {/* Featured Products */}
        <section style={sectionStyle}>
          <h2 style={{ fontSize: '2rem', marginBottom: '20px', color: '#333' }}>Featured Products</h2>
          <div style={productGrid}>
            <div className="product-card" style={productCard}>
              <img src="https://via.placeholder.com/200x150" alt="Product 1" style={productImage} />
              <h3 style={productName}>Smart Watch</h3>
              <p style={productPrice}>₹2,499</p>
            </div>
            <div className="product-card" style={productCard}>
              <img src="https://via.placeholder.com/200x150" alt="Product 2" style={productImage} />
              <h3 style={productName}>Sneakers</h3>
              <p style={productPrice}>₹3,299</p>
            </div>
            <div className="product-card" style={productCard}>
              <img src="https://via.placeholder.com/200x150" alt="Product 3" style={productImage} />
              <h3 style={productName}>Wireless Earbuds</h3>
              <p style={productPrice}>₹1,999</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Homme;
