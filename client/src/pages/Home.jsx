import React from 'react';
import { useNavigate } from 'react-router-dom';

// ICONS
import { BiSolidDonateBlood, BiRightArrowAlt } from 'react-icons/bi';
import { 
  HiOutlineMegaphone, 
  HiOutlineHeart, 
  HiOutlinePhone, 
  HiArrowRight,
  HiOutlineSparkles
} from 'react-icons/hi2';

const Home = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div style={{ 
        fontFamily: 'Inter, sans-serif', color: '#111827', 
        minHeight: '100vh', position: 'relative', overflow: 'hidden',
        background: '#ffffff'
    }}>
      
      {/* --- BACKGROUND LAYERS (Static Mesh Gradients) --- */}
      
      {/* 1. Base Texture */}
      <div style={{ 
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundImage: 'radial-gradient(#e5e7eb 1px, transparent 1px)', 
          backgroundSize: '32px 32px', opacity: 0.5 
      }} />
      
      {/* 2. Top-Center Warm Glow (Red/Orange) */}
      <div style={{ 
          position: 'absolute', top: '-15%', left: '50%', transform: 'translateX(-50%)',
          width: '1400px', height: '800px', 
          background: 'radial-gradient(circle, rgba(254, 202, 202, 0.2) 0%, rgba(255,255,255,0) 60%)',
          zIndex: 0, pointerEvents: 'none'
      }} />

      {/* 3. Middle-Right Cool Glow (Soft Violet) - NEW */}
      <div style={{ 
          position: 'absolute', top: '30%', right: '-10%',
          width: '900px', height: '900px', 
          background: 'radial-gradient(circle, rgba(237, 233, 254, 0.4) 0%, rgba(255,255,255,0) 60%)',
          zIndex: 0, pointerEvents: 'none'
      }} />

      {/* 4. Bottom-Left Fresh Glow (Faint Teal) - NEW */}
      <div style={{ 
          position: 'absolute', bottom: '10%', left: '-10%',
          width: '1000px', height: '1000px', 
          background: 'radial-gradient(circle, rgba(209, 250, 229, 0.3) 0%, rgba(255,255,255,0) 60%)',
          zIndex: 0, pointerEvents: 'none'
      }} />

      {/* 5. Bottom-Right Deep Glow (Blue) */}
      <div style={{ 
          position: 'absolute', bottom: '-20%', right: '-10%',
          width: '1000px', height: '1000px', 
          background: 'radial-gradient(circle, rgba(219, 234, 254, 0.3) 0%, rgba(255,255,255,0) 60%)',
          zIndex: 0, pointerEvents: 'none'
      }} />


      {/* --- CONTENT --- */}
      <div style={{ position: 'relative', zIndex: 1 }}>

        {/* --- NAVBAR --- */}
        <nav style={{ 
            position: 'sticky', top: 0, 
            background: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(20px)', 
            borderBottom: '1px solid rgba(255,255,255,0.5)', padding: '20px 0'
        }}>
          <div style={{ maxWidth: '1150px', margin: '0 auto', padding: '0 25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor:'pointer' }} onClick={() => navigate('/')}>
                <div style={{ background: '#dc2626', padding: '8px', borderRadius: '8px', color: 'white', display:'flex', boxShadow: '0 4px 10px rgba(220, 38, 38, 0.2)' }}>
                   <BiSolidDonateBlood size={24} />
                </div>
                <div style={{ fontSize: '22px', fontWeight: '800', color: '#111827', letterSpacing: '-0.5px' }}>
                  BloodLink
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                {user ? (
                   <button onClick={() => navigate('/dashboard')} className="nav-btn-primary">
                     Dashboard <HiArrowRight />
                   </button>
                ) : (
                   <>
                     <button onClick={() => navigate('/login')} className="nav-btn-text">Sign In</button>
                     <button onClick={() => navigate('/register')} className="nav-btn-outline">Join Network</button>
                   </>
                )}
              </div>
          </div>
        </nav>

        {/* --- HERO --- */}
        <section style={{ textAlign: 'center', padding: '140px 20px 100px', maxWidth: '900px', margin: '0 auto' }}>
          
          <div style={{ 
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(255,255,255,0.8)', border: '1px solid #e5e7eb', backdropFilter: 'blur(4px)',
              fontSize: '13px', fontWeight: '700', padding: '8px 16px', borderRadius: '50px', 
              marginBottom: '35px', color: '#dc2626', boxShadow: '0 4px 15px rgba(0,0,0,0.03)'
          }}>
            <HiOutlineSparkles /> Live Emergency Network
          </div>
          
          <h1 style={{ 
              fontSize: '76px', fontWeight: '900', color: '#111827', margin: '0 0 25px', 
              lineHeight: '1.1', letterSpacing: '-2.5px'
          }}>
            Every Drop <br/>
            <span style={{ 
                background: 'linear-gradient(135deg, #dc2626 0%, #7f1d1d 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
            }}>
              Counts Forever.
            </span>
          </h1>
          
          <p style={{ fontSize: '20px', color: '#4b5563', margin: '0 auto 50px', maxWidth: '580px', lineHeight: '1.6' }}>
            Connect directly with local donors in seconds. No call centers, no middlemen. Just immediate help when it matters most.
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
            <button onClick={() => navigate(user ? '/request' : '/register')} className="hero-btn-primary">
              Find Blood Now <BiRightArrowAlt size={22} />
            </button>
            <button onClick={() => navigate('/register')} className="hero-btn-secondary">
              Register as Donor
            </button>
          </div>
        </section>

        {/* --- FEATURES --- */}
        <section style={{ padding: '60px 20px 140px', maxWidth: '1150px', margin: '0 auto' }}>
              
          <div style={{ textAlign: 'center', marginBottom: '70px' }}>
              <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#111827', marginBottom: '10px' }}>
                Why BloodLink?
              </h2>
              <p style={{ color: '#6b7280', fontSize: '17px' }}>
                  We simplify the process of saving lives with speed and trust.
              </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
          
              {/* Feature 1 */}
              <div className="feature-card">
                  <div className="icon-container red-flat">
                      <HiOutlineMegaphone size={28} />
                  </div>
                  <h3 className="feature-title">Request for Blood</h3>
                  <p className="feature-text">
                      Facing an emergency? Post a request instantly. Our smart notification system alerts eligible donors in your specific location within seconds, cutting down critical wait times.
                  </p>
              </div>

              {/* Feature 2 */}
              <div className="feature-card">
                  <div className="icon-container green-flat">
                      <HiOutlineHeart size={28} />
                  </div>
                  <h3 className="feature-title">Save a Life</h3>
                  <p className="feature-text">
                      Be a hero in your community. Register as a donor and receive real-time alerts when someone near you needs your specific blood group. Your simple act can save a family.
                  </p>
              </div>

              {/* Feature 3 */}
              <div className="feature-card">
                  <div className="icon-container blue-flat">
                      <HiOutlinePhone size={28} />
                  </div>
                  <h3 className="feature-title">Direct Connection</h3>
                  <p className="feature-text">
                      We remove the middlemen. Access donor contact details immediately to coordinate donations faster, easier, and with absolute transparency. No hidden fees or delays.
                  </p>
              </div>

          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer style={{ textAlign: 'center', padding: '60px 0 40px', background: 'white', borderTop: '1px solid #e5e7eb' }}>
          <p style={{ color: '#9ca3af', fontSize: '14px', fontWeight: '500' }}>
              &copy; 2025 BloodLink Project. Connecting donors, saving lives.
          </p>
        </footer>

      </div>

      {/* --- CSS STYLES --- */}
      <style>{`
        /* Buttons */
        .nav-btn-text { background: transparent; color: #4b5563; font-weight: 600; padding: 8px 16px; border: none; cursor: pointer; transition: color 0.2s; font-size: 14px; }
        .nav-btn-text:hover { color: #111827; }
        
        .nav-btn-outline { background: white; color: #111827; font-weight: 700; padding: 8px 20px; border-radius: 50px; border: 1px solid #e5e7eb; cursor: pointer; transition: all 0.2s; font-size: 13px; }
        .nav-btn-outline:hover { border-color: #d1d5db; background: #f9fafb; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }

        .nav-btn-primary { background: #111827; color: white; font-weight: 600; padding: 10px 24px; border-radius: 50px; border: none; cursor: pointer; display: flex; align-items: center; gap: 6px; font-size: 14px; transition: transform 0.2s; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
        .nav-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 15px rgba(0,0,0,0.15); }

        .hero-btn-primary { padding: 16px 36px; fontSize: 16px; font-weight: 700; background: #dc2626; color: white; border-radius: 12px; border: none; cursor: pointer; box-shadow: 0 10px 20px -5px rgba(220, 38, 38, 0.3); display: flex; align-items: center; gap: 8px; transition: all 0.2s; background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%); }
        .hero-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 15px 30px -5px rgba(220, 38, 38, 0.5); }

        .hero-btn-secondary { padding: 16px 36px; fontSize: 16px; font-weight: 700; background: rgba(255,255,255,0.8); color: #1f2937; border-radius: 12px; border: 1px solid #e5e7eb; cursor: pointer; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); transition: all 0.2s; backdrop-filter: blur(4px); }
        .hero-btn-secondary:hover { transform: translateY(-2px); background: #ffffff; border-color: #d1d5db; }

        /* Feature Cards (Glass Effect) */
        .feature-card {
            background: rgba(255, 255, 255, 0.7); 
            padding: 40px 30px; border-radius: 20px;
            border: 1px solid rgba(255,255,255,0.6);
            box-shadow: 0 10px 30px -5px rgba(0,0,0,0.03);
            backdrop-filter: blur(8px);
        }
        
        .icon-container {
            width: 60px; height: 60px; border-radius: 16px; 
            display: flex; align-items: center; justify-content: center;
            margin-bottom: 25px;
        }
        
        .red-flat { background: #fef2f2; color: #dc2626; }
        .green-flat { background: #f0fdf4; color: #16a34a; }
        .blue-flat { background: #eff6ff; color: #2563eb; }

        .feature-title { font-size: 20px; font-weight: 800; color: #111827; margin: 0 0 12px 0; }
        .feature-text { font-size: 15px; color: #6b7280; line-height: 1.7; margin: 0; }

      `}</style>

    </div>
  );
};

export default Home;