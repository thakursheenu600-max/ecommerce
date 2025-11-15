import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from './UserContext';

const Signup = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { user, login } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/'); // redirect if already logged in
    }
  }, [user, navigate]);

  const handleSignup = () => {
    // You might want to add validation here (e.g. check email format, password length)
    const userData = { name, phone, email, password };
    login(userData); // simple login/signup logic
    navigate('/');
  };

  return (
    <div style={{ padding: 20, maxWidth: 400, margin: '0 auto' }}>
      <h2>Sign Up</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={e => setName(e.target.value)}
        style={{ display: 'block', marginBottom: 10, width: '100%', padding: 8 }}
      />

      <input
        type="tel"
        placeholder="Phone Number"
        value={phone}
        onChange={e => setPhone(e.target.value)}
        style={{ display: 'block', marginBottom: 10, width: '100%', padding: 8 }}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        style={{ display: 'block', marginBottom: 10, width: '100%', padding: 8 }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        style={{ display: 'block', marginBottom: 10, width: '100%', padding: 8 }}
      />

      <button onClick={handleSignup} style={{ padding: '10px 20px' }}>
        Sign Up
      </button>
    </div>
  );
};

export default Signup;
