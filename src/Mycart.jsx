import React from 'react';
import { Link } from 'react-router-dom';

const Mycart = ({ cart, toggleCartItem }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const containerStyle = {
    maxWidth: '900px',
    margin: '40px auto',
    padding: '20px',
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif'
  };

  const headingStyle = {
    textAlign: 'center',
    marginBottom: '20px',
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333'
  };

  const linkStyle = {
    display: 'inline-block',
    marginBottom: '20px',
    textDecoration: 'none',
    color: '#007bff',
    fontWeight: 'bold'
  };

  const itemStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '15px',
    borderBottom: '1px solid #eee'
  };

  const imgStyle = {
    width: '70px',
    height: '70px',
    objectFit: 'contain',
    borderRadius: '8px',
    marginRight: '15px',
    backgroundColor: '#f9f9f9',
    padding: '5px'
  };

  const detailsStyle = {
    flex: 1,
    marginLeft: '10px'
  };

  const titleStyle = {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#444'
  };

  const priceStyle = {
    fontSize: '14px',
    color: '#777'
  };

  const removeBtnStyle = {
    backgroundColor: '#ff4d4d',
    color: '#fff',
    border: 'none',
    padding: '8px 14px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: '0.3s'
  };

  const totalStyle = {
    textAlign: 'right',
    marginTop: '20px',
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#222'
  };

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>🛒 My Cart</h2>
      <Link to="/fetch" style={linkStyle}>← Back to Products</Link>

      {cart.length === 0 ? (
        <p style={{ textAlign: 'center', fontSize: '16px', color: '#888' }}>No items in cart</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} style={itemStyle}>
              <img src={item.image} alt={item.title} style={imgStyle} />
              <div style={detailsStyle}>
                <div style={titleStyle}>{item.title}</div>
                <div style={priceStyle}>₹ {item.price}</div>
              </div>
              <button
                onClick={() => toggleCartItem(item)}
                style={removeBtnStyle}
                onMouseOver={(e) => e.target.style.backgroundColor = '#e60000'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#ff4d4d'}
              >
                Remove
              </button>
            </div>
          ))}
          <hr />
          <h3 style={totalStyle}>Total: ₹ {total.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
};

export default Mycart;
