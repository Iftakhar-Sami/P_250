import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3001/login', { email, password });
      
      // Save user info to browser
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      // Go to Dashboard
      alert('Welcome back, ' + res.data.user.name + '!');
      navigate('/dashboard'); 
      window.location.reload(); // Refresh to update any navbar logic
    } catch (error) {
      alert('Login Failed: ' + (error.response?.data?.error || 'Check your email/password'));
    }
  };

  return (
    <div className="container">
      <h2 style={{ textAlign: 'center' }}>Welcome Back</h2>
      <p className="subtitle" style={{ textAlign: 'center' }}>Sign in to access the donor network.</p>

      <form onSubmit={handleLogin}>
        <label>Email Address</label>
        <input 
          type="email" 
          placeholder="name@example.com" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />

        <label>Password</label>
        <input 
          type="password" 
          placeholder="Enter your password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />

        <button type="submit">Login</button>
        
        <p style={{marginTop: '20px', textAlign: 'center', fontSize: '13px'}}>
          New here? <a href="/register" style={{color: '#e63946', fontWeight: 'bold'}}>Create an Account</a>
        </p>
      </form>
    </div>
  );
};

export default Login;