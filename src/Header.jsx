import React, { useState } from "react";
import { Link } from "react-router-dom";

export const Header = ({ cartCount }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{
        backgroundColor: "#1E1E2F",
        padding: "15px 30px",
        color: "#fff",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <img
        style={{
          height: "50px",
          width: "150px",
          objectFit: "cover",
          marginRight: "10px",
        }}
        src="https://tse2.mm.bing.net/th/id/OIP.rfNxPGH7HEAZjUI9IugM7gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
        alt="logo"
      />

      {/* Navigation */}
      <ul
        style={{
          display: "flex",
          gap: "30px",
          margin: 0,
          padding: 0,
          listStyle: "none",
          alignItems: "center",
        }}
      >
        <li><Link to="/" style={{ textDecoration: "none", color: "#f4f4f4", fontSize: "18px" }}>Home</Link></li>
        <li><Link to="/about" style={{ textDecoration: "none", color: "#f4f4f4", fontSize: "18px" }}>About</Link></li>
        <li><Link to="/middle-main" style={{ textDecoration: "none", color: "#f4f4f4", fontSize: "18px" }}>Middle</Link></li>
        <li><Link to="/counter" style={{ textDecoration: "none", color: "#f4f4f4", fontSize: "18px" }}>Counter</Link></li>
        <li><Link to="/fetch" style={{ textDecoration: "none", color: "#f4f4f4", fontSize: "18px" }}>Fetch API</Link></li>
        <li><Link to="/wishlist" style={{ textDecoration: "none", color: "#f4f4f4", fontSize: "18px" }}>Wishlist</Link></li>

        {/* My Cart */}
        <li>
          <Link
            to="/cart"
            style={{
              textDecoration: "none",
              color: "#fff",
              fontSize: "18px",
              background: "#ff6600",
              padding: "8px 12px",
              borderRadius: "5px",
            }}
          >
            🛒 My Cart ({cartCount})
          </Link>
        </li>
      </ul>
    </header>
  );
};

export default Header;
