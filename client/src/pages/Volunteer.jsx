import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// ICONS
import { 
  HiOutlineMapPin, 
  HiOutlineClock, 
  HiOutlineUser, 
  HiOutlineHandRaised,
  HiCheckCircle,
  HiOutlineExclamationTriangle,
  HiOutlineFaceFrown,
  HiHeart,
  HiOutlineTag
} from 'react-icons/hi2';

const Volunteer = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!user) return;
    
    axios.get(`http://localhost:3001/nearby-requests`, {
        params: {
            district: user.district,
            blood_group: user.blood_group,
            user_id: user.id
        }
    })
      .then(res => {
        setRequests(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [user]);

  // Logic: 90 Day Rule
  const getDaysSinceDonation = () => {
    if (!user.last_donation) return 999; 
    const lastDate = new Date(user.last_donation);
    const today = new Date();
    const diffTime = Math.abs(today - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    return diffDays;
  };

  const handleDonate = async (requestId) => {
    const daysPassed = getDaysSinceDonation();
    const cooldownDays = 90;

    if (daysPassed < cooldownDays) {
      const remaining = cooldownDays - daysPassed;
      const fixDate = window.confirm(
        `⚠️ HEALTH ALERT\n\nYou last donated ${daysPassed} days ago. Please wait ${remaining} more days.\nIs this wrong? Click OK to update your profile.`
      );
      if (fixDate) navigate('/dashboard', {state: {editMode: true}});
      return; 
    }

    if (!window.confirm("Confirm donation? The seeker will receive your contact info.")) return;

    try {
      await axios.post('http://localhost:3001/respond', {
        request_id: requestId,
        donor_id: user.id
      });
      alert("✅ Response Sent! Thank you for volunteering.");
      
      setRequests(prev => prev.map(req => 
        req.id === requestId ? { ...req, has_responded: 1 } : req
      ));
    } catch (error) {
      alert(error.response?.data?.error || "Error sending response");
    }
  };

  const getTimeAgo = (dateString) => {
    const hours = Math.floor((new Date() - new Date(dateString)) / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours === 1) return '1h ago';
    if (hours > 24) return Math.floor(hours / 24) + 'd ago';
    return `${hours}h ago`;
  };

  return (
    <div style={{ maxWidth: '950px', margin: '0 auto', paddingBottom: '50px' }}>
      
      {/* --- HEADER --- */}
      <div style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '15px' }}>
         <div>
            <h2 style={{ margin: 0, fontSize: '28px', fontWeight: '800', color: '#111827' }}>
                Volunteer Opportunities
            </h2>
            <p style={{ margin: '4px 0 0 0', color: '#6b7280', fontSize: '15px' }}>
                Showing urgent requests in <strong>{user?.district}</strong> matching <strong>{user?.blood_group}</strong>.
            </p>
         </div>
      </div>

      {/* --- LOADING --- */}
      {loading && <div style={{ textAlign: 'center', marginTop: '60px', color: '#9ca3af' }}>Finding nearby emergencies...</div>}

      {/* --- EMPTY STATE --- */}
      {!loading && requests.length === 0 && (
        <div style={{ textAlign: 'center', padding: '80px 20px', background: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', boxShadow: '0 1px 2px rgba(0,0,0,0.02)' }}>
          <div style={{ background: '#f9fafb', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: '#9ca3af' }}>
            <HiOutlineFaceFrown size={36} />
          </div>
          <h3 style={{ margin: '0 0 10px 0', fontSize:'20px', fontWeight:'700', color: '#111827' }}>No urgent requests</h3>
          <p style={{ color: '#6b7280', fontSize:'15px', maxWidth: '450px', margin: '0 auto', lineHeight:'1.5' }}>
            There are no active blood requests in your area right now. Thank you for being available to help!
          </p>
        </div>
      )}

      {/* --- CARD GRID --- */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '25px' }}>
        {requests.map((req) => (
          <div key={req.id} style={{ 
              background: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', 
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease', overflow: 'hidden'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.05)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.02)'; }}
          >
            
            {/* 1. CARD TOP: STATUS & GROUP */}
            <div style={{ padding: '20px 25px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fafafa' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ 
                        background: '#dc2626', color: 'white', fontWeight: '800', fontSize: '14px', 
                        padding: '4px 10px', borderRadius: '6px', letterSpacing: '0.5px' 
                    }}>
                        {req.blood_group_needed}
                    </span>
                    <span style={{ fontSize: '13px', color: '#4b5563', fontWeight: '600' }}>
                        {req.bags_needed} Bag{req.bags_needed > 1 ? 's' : ''}
                    </span>
                </div>
                <div style={{ fontSize: '12px', color: '#6b7280', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <HiOutlineClock size={14} /> {getTimeAgo(req.created_at)}
                </div>
            </div>

            {/* 2. CARD BODY: DETAILS */}
            <div style={{ padding: '25px', flex: 1 }}>
                <h3 style={{ margin: '0 0 15px 0', fontSize: '18px', fontWeight: '700', color: '#111827', lineHeight: '1.4', minHeight: '50px' }}>
                   {req.patient_problem}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#4b5563' }}>
                        <HiOutlineMapPin size={18} color="#9ca3af" />
                        <span style={{ fontSize: '14px', fontWeight: '500' }}>{req.location_details}, {req.upazila}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#4b5563' }}>
                        <HiOutlineUser size={18} color="#9ca3af" />
                        <span style={{ fontSize: '14px', fontWeight: '500' }}>{req.seeker_name}</span>
                    </div>
                </div>
            </div>

            {/* 3. CARD FOOTER: ACTION */}
            <div style={{ padding: '20px 25px', paddingTop: 0 }}>
                {req.user_id === user.id ? (
                    <div style={{ width: '100%', textAlign: 'center', padding: '12px', background: '#f9fafb', borderRadius: '8px', color: '#9ca3af', fontSize: '13px', fontStyle: 'italic', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                        <HiOutlineExclamationTriangle /> This is your request
                    </div>
                ) : req.has_responded ? (
                    <button disabled style={{ 
                        width: '100%', background: '#ecfdf5', color: '#059669', border: '1px solid #a7f3d0', 
                        padding: '12px', borderRadius: '8px', fontSize: '14px', fontWeight: '700',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'default'
                    }}>
                        <HiCheckCircle size={18} /> Response Sent
                    </button>
                ) : (
                    <button 
                        onClick={() => handleDonate(req.id)}
                        style={{ 
                            width: '100%', // Full width inside the card looks cleaner for this vertical layout
                            background: '#dc2626', color: 'white', border: 'none', 
                            padding: '14px', borderRadius: '10px', fontSize: '14px', fontWeight: '700',
                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            transition: 'background 0.2s', boxShadow: '0 4px 6px -1px rgba(220, 38, 38, 0.2)'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = '#b91c1c'}
                        onMouseOut={(e) => e.currentTarget.style.background = '#dc2626'}
                    >
                        <HiOutlineHandRaised size={18} /> I Can Donate
                    </button>
                )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Volunteer;