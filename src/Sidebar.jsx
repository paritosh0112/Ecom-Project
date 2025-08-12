import React, { useState } from "react";

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "#333",
          padding: "10px 20px",
          color: "white",
        }}
      >
        <h2 style={{ fontSize: "22px" }}>MyApp</h2>

        {/* Nav Links */}
        <ul
          style={{
            display: "flex",
            gap: "20px",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
          className="nav-links"
        >
          <li style={{ cursor: "pointer" }}>Home</li>
          <li style={{ cursor: "pointer" }}>About</li>
          <li style={{ cursor: "pointer" }}>Contact Us</li>
          <li style={{ cursor: "pointer" }}>My Orders</li>
        </ul>

        {/* Hamburger Button */}
        <div
          style={{ fontSize: "24px", cursor: "pointer", display: "block" }}
          className="hamburger"
          onClick={toggleSidebar}
        >
          ☰
        </div>
      </nav>

      {/* Sidebar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: isSidebarOpen ? "0" : "-250px",
          width: "250px",
          height: "100%",
          background: "#444",
          color: "white",
          padding: "20px",
          transition: "right 0.3s ease-in-out",
          zIndex: 1000,
        }}
      >
        {/* Close Button */}
        <button
          onClick={toggleSidebar}
          style={{
            background: "none",
            border: "none",
            color: "white",
            fontSize: "20px",
            cursor: "pointer",
            position: "absolute",
            top: "10px",
            right: "10px",
          }}
        >
          ✖
        </button>

        <ul style={{ listStyle: "none", padding: 0, marginTop: "40px" }}>
          <li style={{ margin: "15px 0", cursor: "pointer" }}>Sort by Price</li>
          <li style={{ margin: "15px 0", cursor: "pointer" }}>Sort by Rating</li>
          <li style={{ margin: "15px 0", cursor: "pointer" }}>Filter Products</li>
          <li style={{ margin: "15px 0", cursor: "pointer" }}>Categories</li>
        </ul>
      </div>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          onClick={toggleSidebar}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            zIndex: 999,
          }}
        ></div>
      )}
    </>
  );
};

export default Navbar;
