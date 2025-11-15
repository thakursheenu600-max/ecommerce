import React from 'react';

const Banner = () => {
  return (
    <div style={{
      margin: '20px',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      {/* Banner Image */}
      <div style={{
        backgroundImage: 'url("https://static.vecteezy.com/system/resources/thumbnails/004/707/493/small_2x/online-shopping-on-phone-buy-sell-business-digital-web-banner-application-money-advertising-payment-ecommerce-illustration-search-vector.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '60vh',
        width: '100%',
      }} />

      {/* Banner Text */}
      <div style={{
        backgroundColor: '#282c34',
        color: '#fff',
        padding: '30px 20px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Welcome to Online Shopping World </h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
          Discover and shop your favorite clothes, shoes, and watches all in one place.
        </p>
      </div>
    </div>
  );
};

export default Banner;
