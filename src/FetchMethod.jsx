import React, { useEffect, useState } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import { useNavigate } from 'react-router-dom';

const FetchMethod = ({ cart, toggleCartItem }) => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState('');
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(result => {
        setData(result);
        setLoading(false);
      });
  }, []);

  const filterData = data
    .filter(item => item.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortOrder === 'low') return a.price - b.price;
      if (sortOrder === 'high') return b.price - a.price;
      return 0;
    });

  return loading ? (
    <h1 style={{
      textAlign: "center",
      marginTop: "50px",
      color: "#555",
      fontFamily: "'Segoe UI', Arial, sans-serif",
      fontWeight: "500"
    }}>
      Loading products...
    </h1>
  ) : (
    <>
      {/* Search & Sort */}
      <div style={{
        textAlign: "center",
        marginBottom: "25px",
        marginTop: "20px",
        fontFamily: "'Segoe UI', Arial, sans-serif"
      }}>
        <input
          type="text"
          placeholder="🔍 Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "12px 15px",
            borderRadius: "6px",
            border: "1px solid #d5d5d5",
            marginRight: "10px",
            width: "260px",
            outline: "none",
            fontSize: "14px",
            transition: "border-color 0.3s ease, box-shadow 0.3s ease",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#2874f0";
            e.target.style.boxShadow = "0 0 5px rgba(40,116,240,0.4)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#d5d5d5";
            e.target.style.boxShadow = "0 1px 3px rgba(0,0,0,0.05)";
          }}
        />
        <select
          onChange={(e) => setSortOrder(e.target.value)}
          value={sortOrder}
          style={{
            padding: "12px 15px",
            borderRadius: "6px",
            border: "1px solid #d5d5d5",
            outline: "none",
            fontSize: "14px",
            backgroundColor: "#fff",
            cursor: "pointer",
            transition: "border-color 0.3s ease, box-shadow 0.3s ease",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#2874f0";
            e.target.style.boxShadow = "0 0 5px rgba(40,116,240,0.4)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "#d5d5d5";
            e.target.style.boxShadow = "0 1px 3px rgba(0,0,0,0.05)";
          }}
        >
          <option value="">Sort by Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>

      {/* Product Cards */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "20px",
        padding: "10px",
        fontFamily: "'Segoe UI', Arial, sans-serif"
      }}>
        {filterData.map((i) => {
          const inCart = cart.some(item => item.id === i.id);
          return (
            <div
              key={i.id}
              style={{
                border: "1px solid #e0e0e0",
                borderRadius: "10px",
                padding: "15px",
                width: "240px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
                background: "#fff",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                cursor: "pointer"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
              }}
            >
              <LazyLoadImage
                src={i.image}
                alt={i.title}
                effect="blur"
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "contain",
                  marginBottom: "10px",
                  backgroundColor: "#fafafa",
                  padding: "10px",
                  borderRadius: "8px"
                }}
              />
              <h3 style={{
                fontSize: "15px",
                fontWeight: "500",
                marginBottom: "6px",
                color: "#212121",
                height: "40px",
                overflow: "hidden",
                lineHeight: "1.3"
              }}>
                {i.title}
              </h3>
              <p style={{
                fontWeight: "600",
                color: "#B12704",
                marginBottom: "12px",
                fontSize: "16px"
              }}>
                ₹ {i.price.toFixed(2)}
              </p>
              <button
                onClick={() => toggleCartItem({
                  id: i.id,
                  title: i.title,
                  price: i.price,
                  image: i.image
                })}
                style={{
                  backgroundColor: inCart ? "#d32f2f" : "#2874f0",
                  color: "#fff",
                  border: "none",
                  padding: "10px 15px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "14px",
                  width: "100%",
                  transition: "background-color 0.25s ease, transform 0.2s ease",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.12)"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = inCart ? "#b71c1c" : "#1a5dcc";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = inCart ? "#d32f2f" : "#2874f0";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {inCart ? "Remove from Cart" : "Add to Cart"}
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default FetchMethod;
