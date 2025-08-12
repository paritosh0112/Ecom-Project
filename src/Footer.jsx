import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#1E1E2F",
        color: "#fff",
        padding: "30px 20px",
        textAlign: "center",
        borderTop: "3px solid #ff6600",
        marginTop: "40px",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        {/* Footer Links */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "20px",
            marginBottom: "20px",
          }}
        >
          <a
            href="/about"
            style={{
              color: "#f4f4f4",
              textDecoration: "none",
              fontSize: "16px",
            }}
          >
            About
          </a>
          <a
            href="/contact"
            style={{
              color: "#f4f4f4",
              textDecoration: "none",
              fontSize: "16px",
            }}
          >
            Contact
          </a>
          <a
            href="/privacy"
            style={{
              color: "#f4f4f4",
              textDecoration: "none",
              fontSize: "16px",
            }}
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            style={{
              color: "#f4f4f4",
              textDecoration: "none",
              fontSize: "16px",
            }}
          >
            Terms & Conditions
          </a>
        </div>

        {/* Social Icons */}
        <div style={{ marginBottom: "15px" }}>
          <a
            href="https://facebook.com"
            style={{ margin: "0 10px", color: "#ff6600", fontSize: "20px" }}
          >
            🌐
          </a>
          <a
            href="https://twitter.com"
            style={{ margin: "0 10px", color: "#ff6600", fontSize: "20px" }}
          >
            🐦
          </a>
          <a
            href="https://instagram.com"
            style={{ margin: "0 10px", color: "#ff6600", fontSize: "20px" }}
          >
            📸
          </a>
        </div>

        {/* Copyright */}
        <p style={{ fontSize: "14px", margin: 0 }}>
          © {new Date().getFullYear()} My Shop. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
