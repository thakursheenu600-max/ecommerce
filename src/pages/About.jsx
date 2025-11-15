import React from 'react';
import Nav from '../Nav';
import Footer from './Footer';

const About = () => {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
      backgroundColor: "Window"
    }}>
      {/* <Nav /> */}

      <main style={{ flex: 1, padding: "20px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h1 style={{
            padding: "20px 10px",
            textAlign: "center",
            fontSize: "30px",
            color: "coral",
            marginBottom: "20px",
            backgroundColor: "burlywood",
            borderRadius: "8px"
          }}>
            About Ecommerse
          </h1>

          <h3 style={{
            color: "gray",
            fontSize: "25px",
            marginBottom: "30px",
            textAlign: "center"
          }}>
            Redefining the way you shop online
          </h3>

          <p style={{
            color: "dimgray",
            lineHeight: "1.6",
            marginBottom: "20px",
            fontSize: "16px"
          }}>
            <span style={{ fontWeight: "bold", color: "darkblue" }}>Ecommerse</span> is a leading online marketplace
            that connects customers with top-quality products across a wide range of
            categories. From fashion and electronics to home essentials and more, we aim
            to deliver a seamless shopping experience for everyone.
          </p>

          <p style={{
            color: "dimgray",
            fontSize: "16px",
            lineHeight: "1.6",
            marginBottom: "20px"
          }}>
            Founded with the vision to make e-commerce smarter and more user-friendly,
            Ecommerse has grown into a trusted name by focusing on fast delivery,
            customer satisfaction, and unbeatable value.
          </p>

          <p style={{
            color: "dimgray",
            fontSize: "16px",
            lineHeight: "1.6",
            marginBottom: "20px"
          }}>
            We believe shopping should be simple, enjoyable, and reliable — and that's
            exactly what we deliver every day.
          </p>

          <p style={{
            color: "dimgray",
            lineHeight: "1.6",
            marginBottom: "20px",
            fontSize: "16px"
          }}>
            Thank you for choosing <span style={{ fontWeight: "bold", color: "darkblue" }}>Ecommerse</span>. We’re
            excited to serve you!
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
