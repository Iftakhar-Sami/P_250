import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // <--- 1. Import this
import { divisions, districts, upazilas } from '../places';

const Register = () => {
  const navigate = useNavigate(); // <--- 2. Activate the hook here

  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    phone: '', blood_group: 'A+', 
    division: '', district: '', upazila: '',
    last_donation: '', is_available: true
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => {
      const newData = { ...prev, [name]: type === 'checkbox' ? checked : value };
      if (name === 'division') { newData.district = ''; newData.upazila = ''; }
      if (name === 'district') { newData.upazila = ''; }
      return newData;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Password Match Check
    if (formData.password !== formData.confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

    try {
      // 2. Send Data to Backend
      const { confirmPassword, ...dataToSend } = formData;
      const res = await axios.post('http://localhost:3001/register', dataToSend);
      
      // 3. Success!
      alert(`🎉 Registered Successfully! Your UID is ${res.data.uid}. Redirecting to Login...`);
      navigate('/login'); 

    } catch (error) {
      // 4. Duplicate Check (Phone or Email)
      if (error.response && error.response.status === 409) {
        const confirmLogin = window.confirm(error.response.data.error + "\n\nWould you like to go to Login now?");
        if (confirmLogin) {
          navigate('/login');
        }
      } else {
        // Other errors
        alert(error.response?.data?.error || "Registration failed");
      }
    }
  };

  return (
    <div className="container">
      <h2 style={{ textAlign: 'center' }}>Join the Network</h2>
      <p className="subtitle" style={{ textAlign: 'center' }}>Become a donor or find blood in seconds.</p>
      
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div style={{width: '100%'}}>
            <label>Full Name</label>
            <input name="name" placeholder="ex. John Doe" onChange={handleChange} required />
          </div>
        </div>

        <div className="row">
          <div style={{width: '50%'}}>
             <label>Email</label>
             <input name="email" type="email" placeholder="john@email.com" onChange={handleChange} required />
          </div>
          <div style={{width: '50%'}}>
             <label>Phone</label>
             <input name="phone" placeholder="017..." onChange={handleChange} required />
          </div>
        </div>

        <div className="row">
          <div style={{width: '50%'}}>
             <label>Password</label>
             <input name="password" type="password" placeholder="Secret code" onChange={handleChange} required />
          </div>
          <div style={{width: '50%'}}>
             <label>Confirm Password</label>
             <input name="confirmPassword" type="password" placeholder="Retype password" onChange={handleChange} required />
          </div>
        </div>

        <div className="row">
          <div style={{width: '40%'}}>
            <label>Blood Group</label>
            <select name="blood_group" onChange={handleChange}>
              <option value="A+">A+</option><option value="A-">A-</option>
              <option value="B+">B+</option><option value="B-">B-</option>
              <option value="AB+">AB+</option><option value="AB-">AB-</option>
              <option value="O+">O+</option><option value="O-">O-</option>
            </select>
          </div>
          <div style={{width: '60%'}}>
             <label>Last Donation (Optional)</label>
             <input name="last_donation" type="date" onChange={handleChange} />
          </div>
        </div>

        <label>Location</label>
        <div className="row">
          <select name="division" value={formData.division} onChange={handleChange} required>
            <option value="">Division</option>
            {divisions.map(d => <option key={d} value={d}>{d}</option>)}
          </select>

          <select name="district" value={formData.district} onChange={handleChange} disabled={!formData.division} required>
            <option value="">District</option>
            {formData.division && districts[formData.division]?.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        
        <select name="upazila" value={formData.upazila} onChange={handleChange} disabled={!formData.district} required>
            <option value="">Upazila / Area</option>
            {formData.district && upazilas[formData.district]?.map(u => <option key={u} value={u}>{u}</option>)}
        </select>

        <div className="checkbox-group">
          <input type="checkbox" name="is_available" checked={formData.is_available} onChange={handleChange} />
          <div style={{fontSize: '14px'}}>
            <strong>I am available to donate</strong>
          </div>
        </div>

        <button type="submit">Create Account</button>
      </form>
    </div>
  );
};

export default Register;