import React, { useState } from "react";
// import Nav from "../Nav";  
import Footer from "./Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for contacting us!");
    console.log(formData);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#f4f5f7",
    }}>
      {/* <Nav /> */}

      {/* Main Content */}
      <main style={{ flex: 1, padding: "20px" }}>
        <section style={{
          maxWidth: "1100px", 
          margin: "30px auto", 
          display: "flex", 
          justifyContent: "space-between", 
          gap: "40px", 
          flexWrap: "wrap"
        }}>
          {/* Contact Info */}
          <div style={{ flex: 1, minWidth: "300px" }}>
            <h2 style={{ fontSize: "28px", marginBottom: "15px", color: "#333" }}>Contact Information</h2>
            <p style={{ fontSize: "16px", color: "#555", marginBottom: "12px" }}>
              <strong>Phone:</strong> +123 456 7890
            </p>
            <p style={{ fontSize: "16px", color: "#555", marginBottom: "12px" }}>
              <strong>Email:</strong> support@example.com
            </p>
            <p style={{ fontSize: "16px", color: "#555", marginBottom: "12px" }}>
              <strong>Address:</strong> 123 Main Street, City, Country
            </p>
            <div style={{ marginTop: "20px" }}>
              <iframe 
                title="Map"
                src="https://maps.google.com/maps?q=New+York&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%" 
                height="300" 
                frameBorder="0" 
                style={{ border: "0" }} 
                allowFullScreen=""
                aria-hidden="false"
                tabIndex="0"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div style={{ flex: 1, minWidth: "300px" }}>
            <h2 style={{ fontSize: "28px", marginBottom: "15px", color: "#333" }}>Contact Us</h2>
            <form onSubmit={handleSubmit} style={{
              backgroundColor: "#fff", 
              padding: "20px", 
              borderRadius: "10px", 
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
            }}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                style={{
                  width: "100%", 
                  padding: "12px", 
                  marginBottom: "15px", 
                  borderRadius: "6px", 
                  border: "1px solid #ddd", 
                  fontSize: "16px"
                }}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                style={{
                  width: "100%", 
                  padding: "12px", 
                  marginBottom: "15px", 
                  borderRadius: "6px", 
                  border: "1px solid #ddd", 
                  fontSize: "16px"
                }}
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                style={{
                  width: "100%", 
                  padding: "12px", 
                  marginBottom: "15px", 
                  borderRadius: "6px", 
                  border: "1px solid #ddd", 
                  fontSize: "16px", 
                  minHeight: "120px"
                }}
                required
              ></textarea>
              <button 
                type="submit" 
                style={{
                  width: "100%", 
                  padding: "12px", 
                  backgroundColor: "#007BFF", 
                  color: "#fff", 
                  border: "none", 
                  borderRadius: "6px", 
                  fontSize: "16px", 
                  cursor: "pointer"
                }}
              >
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer always at bottom */}
      <Footer />
    </div>
  );
};

export default Contact;
