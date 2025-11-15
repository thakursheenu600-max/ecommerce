import React from 'react';
import { Link } from 'react-router-dom';

const Pagenot = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.code}>404</h1>
      <p style={styles.message}>Oops! Page not found.</p>
      <Link to="/" style={styles.link}>Go Back Home</Link>
    </div>
  );
};

const styles = {
  container: {
    textAlign: 'center',
    padding: '100px 20px',
    backgroundColor: '#f0f0f0',
    height: '100vh',
  },
  code: {
    fontSize: '96px',
    margin: '0',
    color: '#ff6b6b',
  },
  message: {
    fontSize: '24px',
    marginBottom: '30px',
    color: '#333',
  },
  link: {
    padding: '10px 20px',
    backgroundColor: '#0077ff',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: 'bold',
  }
};

export default Pagenot;
