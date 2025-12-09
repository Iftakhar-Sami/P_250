import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// ICONS
import { 
  HiOutlineCalendar, 
  HiOutlineMapPin, 
  HiOutlineUserGroup, 
  HiChevronDown, 
  HiChevronUp, 
  HiPhone, 
  HiEnvelope, 
  HiLockClosed,
  HiOutlineTrash,
  HiOutlineClock
} from 'react-icons/hi2';

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!user) return;
    fetchRequests();
  }, [user]);

  const fetchRequests = async () => {
    try {
      const res = await axios.get(`http://localhost:3001/my-requests?user_id=${user.id}`);
      setRequests(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleRemove = async (id) => {
    if (!window.confirm("Remove this request? It will be marked as inactive.")) return;
    try {
      await axios.put('http://localhost:3001/mark-found', { id });
      fetchRequests();
    } catch (error) {
      alert("Error updating status");
    }
  };

  const toggleVolunteers = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getDaysAgo = (dateString) => {
    const diff = Math.floor((new Date() - new Date(dateString)) / (1000 * 60 * 60 * 24));
    return diff === 0 ? 'Today' : `${diff}d ago`;
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', paddingBottom: '40px' }}>
      
      {/* --- HEADER --- */}
      <div style={{ marginBottom: '30px', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
           <h2 style={{ margin: 0, fontSize: '26px', fontWeight: '800', color: '#111827' }}>Request History</h2>
           <p style={{ margin: '6px 0 0 0', color: '#6b7280', fontSize: '15px' }}>
              Requests will automatically be removed after <strong>30 days</strong>.
           </p>
        </div>
        
        <button 
            onClick={() => navigate('/request')} 
            style={{ 
                width: 'fit-content',
                background: '#111827', color: 'white', border: 'none', 
                padding: '10px 24px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', 
                cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
            }}
        >
            + New Request
        </button>
      </div>

      {/* --- EMPTY STATE --- */}
      {requests.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px', background: 'white', borderRadius: '16px', border: '1px solid #e5e7eb' }}>
          <div style={{ background: '#f3f4f6', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: '#9ca3af' }}>
            <HiOutlineCalendar size={30} />
          </div>
          <h3 style={{ margin: '0 0 10px 0', fontSize:'18px', color: '#111827' }}>No history found</h3>
          <p style={{ color: '#6b7280', fontSize:'15px', maxWidth: '400px', margin: '0 auto' }}>
             You haven't posted any emergency requests yet.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '20px' }}>
          {requests.map((req) => {
            
            // STATUS LOGIC
            const isExpired = (new Date() - new Date(req.created_at)) > (24 * 60 * 60 * 1000);
            const isRemoved = req.status === 'found';
            const isActive = !isRemoved && !isExpired;

            return (
              <div key={req.id} style={{ 
                  background: 'white', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '25px',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.02)', position: 'relative', 
                  opacity: isActive ? 1 : 0.75 
              }}>
                
                {/* --- CARD HEADER (Date + Status) --- */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    
                    {/* Date */}
                    <div style={{ fontSize: '13px', color: '#6b7280', fontWeight: '500', display:'flex', alignItems:'center', gap:'4px' }}>
                        <HiOutlineClock size={14} /> {getDaysAgo(req.created_at)}
                    </div>

                    {/* Minimalist Status */}
                    <div>
                        {isActive ? (
                            <span style={{ color: '#16a34a', fontWeight: '700', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px', display:'flex', alignItems:'center', gap:'6px' }}>
                                <span style={{ width:'6px', height:'6px', background:'#16a34a', borderRadius:'50%' }}></span>
                                Active
                            </span>
                        ) : isRemoved ? (
                            <span style={{ color: '#4b5563', fontWeight: '700', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px', background:'#f3f4f6', padding:'2px 8px', borderRadius:'4px' }}>
                                Removed
                            </span>
                        ) : (
                            <span style={{ color: '#9ca3af', fontWeight: '700', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                Expired
                            </span>
                        )}
                    </div>
                </div>

                {/* --- MAIN CONTENT ROW --- */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom:'20px' }}>
                    
                    {/* INFO (Takes available space) */}
                    <div style={{ flex: 1, paddingRight: '20px' }}>
                        <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: '800', color: '#1f2937' }}>
                            {req.patient_problem}
                        </h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: '#4b5563', fontSize: '14px' }}>
                             <div style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                                <span style={{ fontWeight: '800', color: '#dc2626' }}>{req.blood_group_needed}</span>
                                <span style={{ color: '#9ca3af' }}>|</span>
                                <span style={{ fontWeight: '500' }}>{req.bags_needed} Bags</span>
                             </div>
                             <div style={{ display:'flex', alignItems:'center', gap:'4px', color:'#6b7280' }}>
                                <HiOutlineMapPin size={16} /> {req.location_details}, {req.upazila}
                             </div>
                        </div>
                    </div>

                    {/* REMOVE BUTTON (Fixed Width, Compact) */}
                    {isActive && (
                        <button 
                            onClick={() => handleRemove(req.id)}
                            style={{ 
                                width: 'fit-content', // Forces compaction
                                background: 'white', border: '1px solid #e5e7eb', color: '#ef4444',
                                padding: '8px 12px', borderRadius: '8px', fontSize: '13px', fontWeight: '600',
                                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
                                transition: 'all 0.1s', flexShrink: 0 // Prevents squishing
                            }}
                            onMouseOver={e => {e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.borderColor = '#fca5a5'}}
                            onMouseOut={e => {e.currentTarget.style.background = 'white'; e.currentTarget.style.borderColor = '#e5e7eb'}}
                        >
                            <HiOutlineTrash size={16} /> Remove
                        </button>
                    )}
                </div>

                {/* --- FOOTER: VOLUNTEERS --- */}
                <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '15px' }}>
                    <div 
                        onClick={() => req.volunteers.length > 0 && toggleVolunteers(req.id)}
                        style={{ 
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            cursor: req.volunteers.length > 0 ? 'pointer' : 'default',
                            userSelect: 'none'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#111827', fontWeight: '600', fontSize: '14px' }}>
                            {/* FIX: Black Icon */}
                            <HiOutlineUserGroup size={18} color="#111827" />
                            {req.volunteers.length === 0 ? "No volunteers yet" : `${req.volunteers.length} Volunteers responded`}
                        </div>
                        
                        {req.volunteers.length > 0 && (
                            <div style={{ color: '#6b7280', fontSize: '18px' }}>
                                {expandedId === req.id ? <HiChevronUp /> : <HiChevronDown />}
                            </div>
                        )}
                    </div>

                    {/* EXPANDED LIST */}
                    {expandedId === req.id && (
                        <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px', animation: 'fadeIn 0.2s' }}>
                            {req.volunteers.map((vol, index) => (
                                <div key={index} style={{ 
                                    background: '#f9fafb', border: '1px solid #f3f4f6', borderRadius: '8px', padding: '12px 15px',
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <div style={{ fontWeight: '700', color: '#111827', fontSize: '14px' }}>{vol.name}</div>
                                        <div style={{ fontSize: '11px', background: 'white', border: '1px solid #e5e7eb', padding: '2px 6px', borderRadius: '4px', fontWeight: '600', color: '#6b7280' }}>
                                            {vol.blood_group}
                                        </div>
                                    </div>

                                    {vol.phone ? (
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            {/* CALL BUTTON */}
                                            <a href={`tel:${vol.phone}`} style={{ textDecoration: 'none', background: 'white', border: '1px solid #e5e7eb', padding: '8px 12px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '6px', transition: 'all 0.1s', color: '#166534', fontSize: '13px', fontWeight: '600' }}>
                                                <HiPhone size={14} /> {vol.phone}
                                            </a>
                                            {/* EMAIL BUTTON (Added) */}
                                            <a href={`mailto:${vol.email}`} style={{ textDecoration: 'none', background: 'white', border: '1px solid #e5e7eb', padding: '8px 12px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '6px', transition: 'all 0.1s', color: '#1e40af', fontSize: '13px', fontWeight: '600' }}>
                                                <HiEnvelope size={14} /> Email
                                            </a>
                                        </div>
                                    ) : (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#9ca3af', fontSize: '12px', fontStyle: 'italic', paddingRight: '10px' }}>
                                            <HiLockClosed size={14} /> Contact Hidden
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

              </div>
            );
          })}
        </div>
      )}

      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
};

export default MyRequests;