import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { divisions, districts, upazilas } from '../places';

// ICONS
import { BiLogOut } from 'react-icons/bi'; 
import { 
  HiOutlinePencil, 
  HiOutlineHandRaised, 
  HiOutlineMegaphone, 
  HiOutlineClock,
  HiOutlineMapPin,
  HiOutlineCalendar,
  HiCheckCircle,
  HiXCircle,
  HiHeart,
  HiIdentification
} from 'react-icons/hi2';

const Dashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // LOAD USER
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    const [isEditing, setIsEditing] = useState(false);

    // EDIT FORM STATE
    const [editForm, setEditForm] = useState({
        division: user?.division || '',
        district: user?.district || '',
        upazila: user?.upazila || '',
        last_donation: user?.last_donation ? user.last_donation.split('T')[0] : '',
        is_available: user?.is_available || false
    });

    useEffect(() => {
        if (!user) { window.location.href = '/'; return; }
        if (location.state?.editMode) setIsEditing(true);
    }, [location, user]);

    // HANDLERS
    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
        window.location.reload();
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setEditForm(prev => {
            const newData = { ...prev, [name]: type === 'checkbox' ? checked : value };
            if (name === 'division') { newData.district = ''; newData.upazila = ''; }
            if (name === 'district') { newData.upazila = ''; }
            return newData;
        });
    };

    const handleSave = async () => {
        try {
            const res = await axios.put('http://localhost:3001/update-profile', { id: user.id, ...editForm });
            localStorage.setItem('user', JSON.stringify(res.data.user));
            setUser(res.data.user);
            setIsEditing(false);
            alert("✅ Profile Updated!");
        } catch (error) {
            alert("Failed to update profile.");
        }
    };

    // STYLES
    const containerStyle = { maxWidth: '950px', margin: '0 auto', paddingBottom: '40px' };
    const cardStyle = { background: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '25px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', height: '100%', boxSizing: 'border-box' };
    const inputStyle = { width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db', marginTop: '5px', fontSize: '14px', boxSizing: 'border-box' };
    const labelStyle = { fontSize: '12px', fontWeight: '700', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' };

    if (!user) return null;

    return (
        <div style={containerStyle}>

            {/* --- HEADER --- */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px' }}>
                <div>
                    <h2 style={{ margin: 0, fontSize: '28px', fontWeight: '800', color: '#111827' }}>
                        Hello, {user.name.split(' ')[0]}
                    </h2>
                    <p style={{ margin: '5px 0 0 0', color: '#6b7280', fontSize: '15px' }}>
                        Welcome back. Ready to make a difference?
                    </p>
                </div>
                
                <button 
                    onClick={handleLogout} 
                    style={{ 
                        width: 'fit-content',
                        background: 'white', border: '1px solid #e5e7eb', color: '#374151',
                        padding: '10px 18px', borderRadius: '10px', fontSize: '14px', fontWeight: '600',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', 
                        transition: 'all 0.1s', boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                    }}
                >
                    <BiLogOut size={18} /> Logout
                </button>
            </div>

            {/* --- MAIN GRID --- */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '25px' }}>

                {/* LEFT COLUMN: ACTIONS */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    {/* HERO VOLUNTEER CARD */}
                    <div 
                        onClick={() => navigate('/volunteer')}
                        style={{ 
                            background: '#111827', borderRadius: '16px', padding: '30px', color: 'white',
                            cursor: 'pointer', position: 'relative', overflow: 'hidden',
                            boxShadow: '0 10px 25px -5px rgba(17, 24, 39, 0.3)'
                        }}
                    >
                        <div style={{ position: 'relative', zIndex: 2 }}>
                            <div style={{ background: 'rgba(255,255,255,0.1)', width: 'fit-content', padding: '10px', borderRadius: '10px', marginBottom: '15px' }}>
                                <HiHeart size={28} color="#ef4444" />
                            </div>
                            <h3 style={{ margin: '0 0 10px 0', fontSize: '22px', fontWeight: '700' }}>Become a Hero Today</h3>
                            <p style={{ margin: 0, opacity: 0.8, fontSize: '15px', lineHeight: '1.5', maxWidth: '400px' }}>
                                Your blood is a lifeline for someone in need. Check nearby emergency requests and save a life.
                            </p>
                            <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: '#4ade80', fontWeight: '700', fontSize: '14px' }}>
                                Check Requests <span>→</span>
                            </div>
                        </div>
                    </div>

                    {/* SECONDARY ACTIONS */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        
                        <div 
                            onClick={() => navigate('/request')}
                            style={{ ...cardStyle, cursor: 'pointer', transition: 'transform 0.1s' }}
                            onMouseDown={e => e.currentTarget.style.transform = 'scale(0.98)'}
                            onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <div style={{ background: '#fef2f2', color: '#dc2626', width: 'fit-content', padding: '10px', borderRadius: '10px', marginBottom: '15px' }}>
                                <HiOutlineMegaphone size={24} />
                            </div>
                            <h3 style={{ margin: '0', fontSize: '16px', fontWeight: '700', color: '#111827' }}>Find Blood</h3>
                            <p style={{ margin: '5px 0 0 0', fontSize: '13px', color: '#6b7280' }}>Broadcast an emergency.</p>
                        </div>

                        <div 
                            onClick={() => navigate('/my-requests')}
                            style={{ ...cardStyle, cursor: 'pointer', transition: 'transform 0.1s' }}
                            onMouseDown={e => e.currentTarget.style.transform = 'scale(0.98)'}
                            onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <div style={{ background: '#eff6ff', color: '#2563eb', width: 'fit-content', padding: '10px', borderRadius: '10px', marginBottom: '15px' }}>
                                <HiOutlineClock size={24} />
                            </div>
                            <h3 style={{ margin: '0', fontSize: '16px', fontWeight: '700', color: '#111827' }}>My History</h3>
                            <p style={{ margin: '5px 0 0 0', fontSize: '13px', color: '#6b7280' }}>View past activity.</p>
                        </div>

                    </div>
                </div>


                {/* RIGHT COLUMN: PROFILE CARD */}
                <div style={cardStyle}>
                    
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                        <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#111827', textTransform:'uppercase', letterSpacing:'0.5px' }}>
                            Profile Details
                        </h3>
                        {!isEditing && (
                            // FIX: fit-content ensures it doesn't stretch
                            <button 
                                onClick={() => setIsEditing(true)} 
                                style={{ 
                                    width: 'fit-content',
                                    background: '#f3f4f6', border: 'none', color: '#4b5563', 
                                    padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', 
                                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' 
                                }}
                            >
                                <HiOutlinePencil size={14} /> Edit
                            </button>
                        )}
                    </div>

                    {isEditing ? (
                        // --- EDIT FORM ---
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <label style={{ display:'flex', alignItems:'center', gap:'10px', cursor:'pointer', background:'#f9fafb', padding:'10px', borderRadius:'8px', border:'1px solid #e5e7eb' }}>
                                <input type="checkbox" name="is_available" checked={editForm.is_available} onChange={handleChange} style={{ width:'16px', height:'16px' }} />
                                <span style={{ fontSize:'14px', fontWeight:'600', color:'#374151' }}>Available to Donate</span>
                            </label>

                            <div>
                                <div style={labelStyle}>Last Donation</div>
                                <input name="last_donation" type="date" value={editForm.last_donation} onChange={handleChange} style={inputStyle} />
                            </div>

                            <div>
                                <div style={labelStyle}>Location</div>
                                <div style={{ display: 'grid', gap: '10px' }}>
                                    <select name="division" value={editForm.division} onChange={handleChange} style={inputStyle}>
                                        <option value="">Select Division</option>
                                        {divisions.map(d => <option key={d} value={d}>{d}</option>)}
                                    </select>
                                    <select name="district" value={editForm.district} onChange={handleChange} disabled={!editForm.division} style={{ ...inputStyle, marginTop:0 }}>
                                        <option value="">Select District</option>
                                        {editForm.division && districts[editForm.division]?.map(d => <option key={d} value={d}>{d}</option>)}
                                    </select>
                                    <select name="upazila" value={editForm.upazila} onChange={handleChange} disabled={!editForm.district} style={{ ...inputStyle, marginTop:0 }}>
                                        <option value="">Select Upazila</option>
                                        {editForm.district && upazilas[editForm.district]?.map(u => <option key={u} value={u}>{u}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                                <button onClick={handleSave} style={{ flex:1, background: '#111827', color: 'white', border: 'none', padding: '10px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Save</button>
                                <button onClick={() => setIsEditing(false)} style={{ flex:1, background: 'white', color: '#374151', border: '1px solid #d1d5db', padding: '10px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
                            </div>
                        </div>
                    ) : (
                        // --- VIEW MODE ---
                        <div style={{ textAlign: 'center' }}>
                            
                            {/* NEW: DONOR ID DISPLAY (Replaces PFP) */}
                            <div style={{ marginBottom: '25px', display:'flex', flexDirection:'column', alignItems:'center', gap:'10px' }}>
                                <div style={{ 
                                    background:'#f3f4f6', padding:'6px 12px', borderRadius:'20px', 
                                    color:'#6b7280', fontSize:'12px', fontWeight:'700',
                                    display:'flex', alignItems:'center', gap:'6px', width:'fit-content'
                                }}>
                                    <HiIdentification size={16} /> ID: #{user.id}
                                </div>
                                
                                <span style={{ fontSize: '42px', fontWeight: '900', color: '#111827', lineHeight: 1 }}>
                                    {user.blood_group}
                                </span>
                                <span style={{ fontSize: '11px', color: '#9ca3af', fontWeight: '700', letterSpacing: '1px' }}>
                                    BLOOD GROUP
                                </span>
                            </div>

                            {/* Status Pill */}
                            <div style={{ marginBottom: '30px' }}>
                                <span style={{ 
                                    background: user.is_available ? '#dcfce7' : '#fef2f2', 
                                    color: user.is_available ? '#166534' : '#991b1b',
                                    padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: '700',
                                    display: 'inline-flex', alignItems: 'center', gap: '6px'
                                }}>
                                    {user.is_available ? <HiCheckCircle size={16} /> : <HiXCircle size={16} />}
                                    {user.is_available ? "Available" : "Unavailable"}
                                </span>
                            </div>

                            {/* Details List */}
                            <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#f9fafb', borderRadius: '8px' }}>
                                    <HiOutlineMapPin size={20} color="#6b7280" />
                                    <div>
                                        <div style={{ fontSize: '11px', fontWeight: '700', color: '#9ca3af' }}>LOCATION</div>
                                        <div style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>{user.upazila}, {user.district}</div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#f9fafb', borderRadius: '8px' }}>
                                    <HiOutlineCalendar size={20} color="#6b7280" />
                                    <div>
                                        <div style={{ fontSize: '11px', fontWeight: '700', color: '#9ca3af' }}>LAST DONATION</div>
                                        <div style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                                            {user.last_donation ? new Date(user.last_donation).toLocaleDateString() : 'No record'}
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Dashboard;