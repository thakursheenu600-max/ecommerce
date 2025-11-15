import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: "#333", 
      color: "#fff", 
      padding: "20px 0", 
      textAlign: "center"
    }}>
      <div style={{
        maxWidth: "1100px", 
        margin: "0 auto", 
        padding: "0 20px", 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        flexWrap: "wrap"
      }}>
        {/* Footer Left Section */}
        <div style={{ flex: "1 1 300px", marginBottom: "10px" }}>
          <h3 style={{ fontSize: "24px", color: "#grey", marginBottom: "10px" }}>
            E-commerse
          </h3>
          <p style={{ fontSize: "16px", color: "#grey" }}>
            Providing the best products with customer satisfaction at the heart of everything.
          </p>
        </div>

       
        <div style={{ flex: "1 1 300px", marginBottom: "10px" }}>
          <h4 style={{ fontSize: "20px", color: "#white", marginBottom: "15px" }}>
            Quick Links
          </h4>
          <ul style={{ listStyle: "none", padding: "0" }}>
            <li style={{ marginBottom: "8px" }}>
             <Link to="/"style={linkStyle}>Home</Link>
            </li>
            <li style={{ marginBottom: "8px" }}>
              <Link to="/about" style={linkStyle}>
                About Us
              </Link>
            </li>
            <li style={{ marginBottom: "8px" }}>
              <Link to="/contact" style={linkStyle}>
                Contact
              </Link>
            </li>
            <li style={{ marginBottom: "8px" }}>
              <Link to="/terms" style={linkStyle}>
                Terms of Service
              </Link>
            </li>
            <li style={{ marginBottom: "8px" }}>
              <Link to="/privacy" style={linkStyle}>
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Footer Right Section - Social Media Links */}
        <div style={{ flex: "1 1 300px", marginBottom: "10px" }}>
          <h4 style={{ fontSize: "20px", color: "#white", marginBottom: "15px" }}>
            Follow Us
          </h4>
          <div style={{ display: "flex", justifyContent: "space-evenly", fontSize: "24px" }}>
            <a href="#" style={{ color: "#grey", margin: "0 10px" }}>
              <FaFacebook /> 
            </a>
            <a href="#" style={{ color: "#grey",  margin: "0 10px" }}>
              <FaTwitter /> 
            </a>
            <a href="#" style={{ color: "#grey",  margin: "0 10px" }}>
              <FaInstagram /> 
            </a>
            <a href="#" style={{ color: "#grey",  margin: "0 10px" }}>
              <FaLinkedin /> 
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom Section */}
      <div style={{ marginTop: "20px", fontSize: "14px", color: "#grey" }}>
        <p>© {new Date().getFullYear()} Company Name. All rights reserved.</p>
      </div>
    </footer>
  );
};

// CSS for the links (you can adjust the styles as needed)
const linkStyle = {
  color: "#bbb", 
  textDecoration: "none", 
  fontSize: "16px", 
  transition: "color 0.3s ease-in-out",
};

const linkHoverStyle = {
  color: "#fff", 
};

export default Footer;
