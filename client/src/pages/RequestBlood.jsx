import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { MOCK_BLOOD_BANKS } from '../mockData';
import { divisions, districts, upazilas } from '../places';

// IMPORT ICONS
import { 
  HiOutlinePlus, 
  HiOutlineMegaphone, 
  HiOutlineMapPin, 
  HiOutlinePhone, 
  HiBuildingOffice2, 
  HiArrowRight,
  HiCheckBadge
} from 'react-icons/hi2';

const RequestBlood = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const [showForm, setShowForm] = useState(false);
  const [districtsList, setDistrictsList] = useState([]);
  const [upazilasList, setUpazilasList] = useState([]);

  const [formData, setFormData] = useState({
    patient_problem: '', blood_group_needed: '', bags_needed: 1,
    division: '', district: '', upazila: '', location_details: '',
    contact_phone: user?.phone || ''
  });

  // --- HANDLERS ---
  const handleDivision = (e) => {
    const div = e.target.value;
    setFormData({ ...formData, division: div, district: '', upazila: '' });
    setDistrictsList(districts[div] || []);
    setUpazilasList([]);
  };

  const handleDistrict = (e) => {
    const dist = e.target.value;
    setFormData({ ...formData, district: dist, upazila: '' });
    setUpazilasList(upazilas[dist] || []);
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/create-request', { user_id: user.id, ...formData });
      alert("✅ Request Posted!");
      navigate('/my-requests');
    } catch (error) {
      alert(error.response?.data?.error || "Error");
    }
  };

  // --- STYLES ---
  const inputStyle = { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '14px', marginTop: '6px', boxSizing: 'border-box' };
  const labelStyle = { fontSize: '13px', fontWeight: '600', color: '#374151', display: 'flex', alignItems: 'center', gap: '6px' };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      
      {/* HEADER + ACTION BUTTON */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
         <div style={{ textAlign: 'left' }}>
            <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '800', color: '#111827' }}>Request Blood</h2>
            <p style={{ margin: '5px 0 0 0', color: '#6b7280', fontSize: '14px' }}>Find donors or check approved banks.</p>
         </div>
         
         <button 
           onClick={() => setShowForm(!showForm)}
           style={{ 
               width: 'auto', 
               background: showForm ? '#374151' : '#dc2626', 
               color: 'white', padding: '10px 20px', borderRadius: '8px', 
               fontSize: '14px', fontWeight: '600', border: 'none', cursor: 'pointer',
               boxShadow: '0 2px 4px rgba(0,0,0,0.1)', transition: 'all 0.2s',
               display: 'flex', alignItems: 'center', gap: '8px'
           }}
         >
           <HiOutlinePlus size={18} style={{ transform: showForm ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s' }} />
           {showForm ? 'Cancel' : 'New Request'}
         </button>
      </div>

      {/* --- FORM SECTION --- */}
      {showForm && (
        <div style={{ marginBottom: '40px', animation: 'fadeIn 0.3s' }}>
           <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '30px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
              
              <div style={{ borderBottom: '1px solid #f3f4f6', paddingBottom: '20px', marginBottom: '25px', textAlign: 'left', display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <div style={{ background: '#fee2e2', padding: '10px', borderRadius: '50%', color: '#dc2626', display: 'flex' }}>
                    <HiOutlineMegaphone size={24} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#111827' }}>Public Emergency Request</h3>
                    <p style={{ margin: '4px 0 0 0', color: '#6b7280', fontSize: '14px' }}>This will alert all volunteers in the selected area.</p>
                  </div>
              </div>

              <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
                 {/* PROBLEM */}
                 <div style={{ marginBottom: '20px' }}>
                    <label style={labelStyle}>Patient Problem</label>
                    <input type="text" name="patient_problem" placeholder="e.g. C-Section, Accident" value={formData.patient_problem} onChange={handleChange} required style={inputStyle} />
                 </div>

                 {/* BLOOD & BAGS */}
                 <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                    <div style={{ flex: 1 }}>
                       <label style={labelStyle}>Blood Group</label>
                       <select name="blood_group_needed" value={formData.blood_group_needed} onChange={handleChange} required style={{ ...inputStyle, background: 'white' }}>
                          <option value="">Select</option>
                          {['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(g => <option key={g} value={g}>{g}</option>)}
                       </select>
                    </div>
                    <div style={{ flex: 1 }}>
                       <label style={labelStyle}>Bags Needed</label>
                       <input type="number" name="bags_needed" min="1" value={formData.bags_needed} onChange={handleChange} required style={inputStyle} />
                    </div>
                 </div>

                 {/* LOCATION */}
                 <div style={{ background: '#f9fafb', padding: '20px', borderRadius: '10px', border: '1px solid #f3f4f6', marginBottom: '20px' }}>
                    <label style={{ ...labelStyle, color: '#111827', textTransform: 'uppercase', fontSize: '12px', marginBottom: '10px' }}>
                        <HiOutlineMapPin size={16} /> Location Details
                    </label>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                       <select name="division" value={formData.division} onChange={handleDivision} required style={{ ...inputStyle, marginTop: 0 }}>
                          <option value="">Select Division</option>
                          {divisions.map(d => <option key={d} value={d}>{d}</option>)}
                       </select>
                       <select name="district" value={formData.district} onChange={handleDistrict} required disabled={!formData.division} style={{ ...inputStyle, marginTop: 0, background: !formData.division ? '#f3f4f6' : 'white' }}>
                          <option value="">Select District</option>
                          {districtsList.map(d => <option key={d} value={d}>{d}</option>)}
                       </select>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
                       <select name="upazila" value={formData.upazila} onChange={handleChange} required disabled={!formData.district} style={{ ...inputStyle, marginTop: 0, background: !formData.district ? '#f3f4f6' : 'white' }}>
                          <option value="">Select Upazila</option>
                          {upazilasList.map(u => <option key={u} value={u}>{u}</option>)}
                       </select>
                       <input type="text" name="location_details" placeholder="Hospital / Spot" value={formData.location_details} onChange={handleChange} required style={{ ...inputStyle, marginTop: 0 }} />
                    </div>
                 </div>

                 {/* PHONE */}
                 <div style={{ marginBottom: '25px' }}>
                    <label style={labelStyle}>
                        <HiOutlinePhone size={16} /> Contact Phone
                    </label>
                    <input type="tel" name="contact_phone" value={formData.contact_phone} onChange={handleChange} required style={{ ...inputStyle, background: '#f0fdf4', color: '#15803d', fontWeight: '600' }} />
                 </div>

                 {/* BUTTON */}
                 <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button 
                      type="submit" 
                      style={{ 
                          width: 'auto', minWidth: '200px',
                          background: '#dc2626', color: 'white', 
                          padding: '12px 24px', borderRadius: '8px', 
                          border: 'none', fontWeight: '700', fontSize: '15px', 
                          cursor: 'pointer', transition: 'background 0.2s',
                          boxShadow: '0 2px 4px rgba(220, 38, 38, 0.3)'
                      }}
                    >
                      Broadcast Request
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}

      {/* --- APPROVED BANKS LIST --- */}
      <div>
         <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#374151', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '15px', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <HiCheckBadge size={20} color="#059669" /> Verified Blood Banks
         </h3>
         
         <div style={{ display: 'grid', gap: '12px' }}>
            {MOCK_BLOOD_BANKS.map(bank => (
                <Link to={`/blood-bank/${bank.id}`} key={bank.id} style={{ textDecoration: 'none' }}>
                   <div style={{ 
                       display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                       padding: '18px', background: 'white', border: '1px solid #e5e7eb', borderRadius: '10px',
                       transition: 'all 0.1s', cursor: 'pointer'
                   }}
                   onMouseOver={e => e.currentTarget.style.borderColor = '#d1d5db'}
                   onMouseOut={e => e.currentTarget.style.borderColor = '#e5e7eb'}
                   >
                      <div style={{ textAlign: 'left', display: 'flex', gap: '15px', alignItems: 'center' }}>
                         {/* ICON BOX */}
                         <div style={{ background: '#f9fafb', padding: '10px', borderRadius: '8px', color: '#6b7280', display: 'flex' }}>
                            <HiBuildingOffice2 size={24} />
                         </div>
                         
                         <div>
                            <div style={{ fontWeight: '700', color: '#1f2937', fontSize: '15px' }}>{bank.name}</div>
                            <div style={{ color: '#6b7280', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                                <HiOutlineMapPin size={14} /> {bank.location}
                            </div>
                         </div>
                      </div>

                      {/* RIGHT ARROW ACTION */}
                      <span style={{ color: '#dc2626', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        Check Stock <HiArrowRight />
                      </span>
                   </div>
                </Link>
            ))}
         </div>
      </div>

      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }`}</style>

    </div>
  );
};

export default RequestBlood;