import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

// ICONS
import { BiSolidDonateBlood, BiLogOut } from 'react-icons/bi';
import { HiOutlineHome, HiOutlinePlusCircle, HiOutlineHandRaised, HiOutlineClock, HiBars3, HiXMark } from 'react-icons/hi2';

// --- HELPER HOOK ---
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1000);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1000);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return isMobile;
}

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user'));
  const isMobile = useIsMobile();
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (['/login', '/register', '/'].includes(location.pathname)) return <>{children}</>;

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: <HiOutlineHome size={20} /> },
    { label: 'Request Blood', path: '/request', icon: <HiOutlinePlusCircle size={20} /> },
    { label: 'Volunteer', path: '/volunteer', icon: <HiOutlineHandRaised size={20} /> },
    { label: 'History', path: '/my-requests', icon: <HiOutlineClock size={20} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleNav = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const SIDEBAR_WIDTH = 260;

  // --- STYLES ---
  const styles = {
    wrapper: {
        display: 'flex', minHeight: '100vh', background: '#f8fafc',
        position: 'relative', overflowX: 'hidden'
    },
    hamburger: {
        position: 'fixed', top: '15px', left: '15px', zIndex: 50,
        background: 'white', border: '1px solid #e5e7eb', borderRadius: '8px',
        width: '44px', height: '44px', cursor: 'pointer',
        boxShadow: '0 2px 5px rgba(0,0,0,0.05)', color: '#374151',
        display: isMobile && !isMenuOpen ? 'flex' : 'none', 
        alignItems:'center', justifyContent:'center'
    },
    sidebar: {
        width: `${SIDEBAR_WIDTH}px`,
        background: 'white',
        borderRight: '1px solid #e5e7eb',
        display: 'flex', flexDirection: 'column',
        height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: 100,
        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isMobile ? (isMenuOpen ? 'translateX(0)' : 'translateX(-100%)') : 'translateX(0)',
        boxShadow: isMobile && isMenuOpen ? '10px 0 25px -5px rgba(0,0,0,0.1)' : 'none'
    },
    main: {
        flex: 1,
        marginLeft: isMobile ? 0 : `${SIDEBAR_WIDTH}px`,
        padding: isMobile ? '80px 20px 40px' : '40px',
        maxWidth: '1200px', width: '100%', 
        transition: 'margin-left 0.3s ease',
    },
    overlay: {
        position: 'fixed', top:0, left:0, right:0, bottom:0, background: 'rgba(0,0,0,0.4)', zIndex: 90,
        backdropFilter: 'blur(2px)',
        display: isMobile && isMenuOpen ? 'block' : 'none',
    }
  };

  return (
    <div style={styles.wrapper}>
      
      <button onClick={() => setIsMenuOpen(true)} style={styles.hamburger}>
         <HiBars3 size={24} />
      </button>

      <div style={styles.overlay} onClick={() => setIsMenuOpen(false)} />

      <aside style={styles.sidebar}>
        
        {/* LOGO */}
        <div style={{ padding: '30px', marginBottom:'10px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
           <div style={{ display:'flex', alignItems:'center', gap:'10px', cursor:'pointer' }} onClick={() => navigate('/dashboard')}>
              <BiSolidDonateBlood size={28} color="#dc2626" />
              <span style={{fontSize:'22px', fontWeight:'800', color:'#111827', letterSpacing:'-0.5px'}}>BloodLink</span>
           </div>
           {isMobile && (
             <button onClick={() => setIsMenuOpen(false)} style={{ background:'transparent', border:'none', cursor:'pointer', color:'#6b7280' }}>
               <HiXMark size={24} />
             </button>
           )}
        </div>

        {/* NAVIGATION LINKS */}
        <nav style={{ flex: 1, padding: '0 20px' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <button 
                    onClick={() => handleNav(item.path)}
                    style={{ 
                        width: '100%', textAlign: 'left', padding: '12px 16px', 
                        
                        // --- THE NEW CLEAN STYLE ---
                        // Active: Solid Red Background + White Text
                        // Inactive: Transparent + Gray Text
                        background: isActive ? '#dc2626' : 'transparent', 
                        color: isActive ? 'white' : '#4b5563', 
                        
                        fontWeight: isActive ? '600' : '500', 
                        borderRadius: '10px', // Smooth Rounded Corners
                        border: 'none', 
                        cursor: 'pointer', fontSize: '14px',
                        display: 'flex', alignItems: 'center', gap: '12px', transition: 'all 0.2s',
                        
                        // Subtle shadow for active item only
                        boxShadow: isActive ? '0 4px 6px -1px rgba(220, 38, 38, 0.3)' : 'none',
                    }}
                    onMouseOver={(e) => {
                        if (!isActive) {
                            e.currentTarget.style.background = '#f9fafb';
                            e.currentTarget.style.color = '#111827';
                        }
                    }}
                    onMouseOut={(e) => {
                        if (!isActive) {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = '#4b5563';
                        }
                    }}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* USER & LOGOUT */}
        <div style={{ padding: '20px', borderTop: '1px solid #f3f4f6' }}>
           <div style={{ padding: '15px', background: '#f9fafb', borderRadius: '12px' }}>
               <div style={{ marginBottom:'15px', display:'flex', alignItems:'center', gap:'12px' }}>
                  <div style={{width:'36px', height:'36px', background:'white', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:'700', color:'#374151', border:'1px solid #e5e7eb', fontSize:'14px'}}>
                     {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div style={{ overflow:'hidden' }}>
                     <div style={{fontSize:'14px', fontWeight:'700', color:'#111827', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{user?.name}</div>
                     <div style={{fontSize:'11px', color:'#6b7280'}}>{user?.blood_group || 'Member'}</div>
                  </div>
               </div>
               
               <button 
                 onClick={handleLogout}
                 style={{ 
                     width: '100%', padding: '10px', background: 'white', border: '1px solid #e5e7eb', 
                     color: '#ef4444', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '13px',
                     display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', transition:'all 0.2s'
                 }}
                 onMouseOver={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
                 onMouseOut={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
               >
                 <BiLogOut size={18} /> Logout
               </button>
           </div>
        </div>
      </aside>

      <main style={styles.main}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {children}
        </div>
      </main>

    </div>
  );
};

export default Layout;