import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_BLOOD_BANKS } from '../mockData';

// IMPORT ICONS
import { 
  HiArrowLeft, 
  HiCheckBadge, 
  HiOutlineMapPin, 
  HiOutlinePhone, 
  HiOutlineEnvelope,
  HiBuildingOffice2 
} from 'react-icons/hi2';

const BloodBankProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const bank = MOCK_BLOOD_BANKS.find(b => b.id === Number(id));

  if (!bank) return <div style={{ padding: '40px', textAlign: 'center' }}>Blood Bank not found.</div>;

  // --- STYLES ---
  const labelStyle = { 
    fontSize: '12px', fontWeight: '700', color: '#6b7280', 
    textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px',
    display: 'flex', alignItems: 'center', gap: '6px'
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', paddingBottom: '40px' }}>
      
      {/* --- TOP NAVIGATION --- */}
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={() => navigate('/request')}
          style={{ 
            background: 'transparent', border: 'none', padding: 0, 
            color: '#6b7280', fontSize: '14px', fontWeight: '600', 
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px',
            transition: 'color 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.color = '#111827'}
          onMouseOut={(e) => e.currentTarget.style.color = '#6b7280'}
        >
          <HiArrowLeft /> Back to Requests
        </button>
      </div>

      {/* --- BANK INFO CARD --- */}
      <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '12px', overflow: 'hidden', marginBottom: '30px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
         
         {/* HEADER BANNER */}
         <div style={{ padding: '30px', borderBottom: '1px solid #f3f4f6' }}>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
               
               {/* LARGE ICON */}
               <div style={{ background: '#f9fafb', padding: '15px', borderRadius: '12px', color: '#374151' }}>
                  <HiBuildingOffice2 size={40} />
               </div>

               <div>
                   <h1 style={{ margin: '0 0 8px 0', fontSize: '26px', fontWeight: '800', color: '#111827' }}>
                     {bank.name}
                   </h1>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '13px', background: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: '20px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <HiCheckBadge size={16} /> Verified Partner
                      </span>
                   </div>
               </div>
            </div>
         </div>

         {/* DETAILS GRID */}
         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', padding: '30px' }}>
            
            {/* ADDRESS */}
            <div>
               <div style={labelStyle}>
                  <HiOutlineMapPin size={14} /> Location
               </div>
               <div style={{ fontSize: '15px', color: '#111827', fontWeight: '500', lineHeight: '1.5' }}>
                  {bank.location}
               </div>
            </div>

            {/* CONTACT */}
            <div>
               <div style={labelStyle}>
                  Contact Details
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <a href={`tel:${bank.phone}`} style={{ textDecoration: 'none', color: '#111827', fontWeight: '600', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                     <HiOutlinePhone size={14} />  {bank.phone}
                  </a>
                  <a href={`mailto:${bank.email}`} style={{ textDecoration: 'none', color: '#dc2626', fontSize: '14px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
                     <HiOutlineEnvelope size={16} color="#9ca3af" /> {bank.email}
                  </a>
               </div>
            </div>

         </div>
      </div>

      {/* --- LIVE INVENTORY SECTION --- */}
      <div>
         <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#111827', marginBottom: '15px' }}>
            Live Blood Stock
         </h3>
         
         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '15px' }}>
            {Object.entries(bank.inventory).map(([group, count]) => {
                // Low Stock Logic
                const isLow = count < 5;
                
                return (
                    <div key={group} style={{ 
                        background: isLow ? '#fef2f2' : 'white', 
                        border: isLow ? '1px solid #fecaca' : '1px solid #e5e7eb', 
                        borderRadius: '10px', padding: '20px 10px', textAlign: 'center',
                        transition: 'transform 0.2s',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.03)'
                    }}>
                        <div style={{ fontSize: '24px', fontWeight: '800', color: '#1f2937', marginBottom: '4px' }}>
                           {group}
                        </div>
                        <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>
                           {count} Bags
                        </div>
                        
                        {isLow && (
                           <div style={{ fontSize: '10px', fontWeight: '700', color: '#dc2626', marginTop: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                              Low Stock
                           </div>
                        )}
                    </div>
                );
            })}
         </div>
      </div>

    </div>
  );
};

export default BloodBankProfile;