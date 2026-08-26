// import React, { useState, useEffect } from 'react';
// import { Link, NavLink, useNavigate } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useAuth } from '../context/AuthContext.jsx';
// import { PHONE_PRIMARY, PHONE_DISPLAY_PRIMARY } from '../config.js';

// const links = [
//   { to: '/', label: 'Home' },
//   { to: '/services', label: 'Services' },
//   { to: '/contact', label: 'Contact' },
// ];

// export default function Header() {
//   const [open, setOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const { user, logout, isAuthenticated } = useAuth();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 8);
//     window.addEventListener('scroll', onScroll);
//     return () => window.removeEventListener('scroll', onScroll);
//   }, []);

//   const handleLogout = () => {
//     logout();
//     setOpen(false);
//     navigate('/');
//   };

//   return (
//     <header style={{
//       position: 'sticky', top: 0, zIndex: 100,
//       background: scrolled ? 'rgba(255,255,255,0.96)' : 'var(--white)',
//       backdropFilter: 'blur(8px)',
//       borderBottom: '1px solid var(--border)',
//       transition: 'box-shadow 0.2s ease',
//       boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
//     }}>
//       <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
//         <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
//           <LogoMark />
//           <div>
//             <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 19, color: 'var(--navy-800)', lineHeight: 1 }}>
//               Sharayu
//             </div>
//             <div style={{ fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--teal-600)', fontWeight: 700 }}>
//               X-Ray Diagnostic
//             </div>
//           </div>
//         </Link>

//         <nav style={{ display: 'flex', alignItems: 'center', gap: 28 }} className="desktop-nav">
//           {links.map((l) => (
//             <NavLink
//               key={l.to}
//               to={l.to}
//               style={({ isActive }) => ({
//                 fontWeight: 600,
//                 fontSize: 15,
//                 color: isActive ? 'var(--teal-600)' : 'var(--text-900)',
//               })}
//               className="nav-link-desktop"
//             >
//               {l.label}
//             </NavLink>
//           ))}

//           {isAuthenticated ? (
//             <>
//               <Link to={user.role === 'ADMIN' ? '/admin' : '/dashboard'} className="nav-link-desktop" style={{ fontWeight: 600, fontSize: 15 }}>
//                 {user.role === 'ADMIN' ? 'Admin Panel' : 'My Account'}
//               </Link>
//               <button onClick={handleLogout} className="btn btn-navy nav-link-desktop" style={{ padding: '10px 20px' }}>
//                 Logout
//               </button>
//             </>
//           ) : (
//             <Link to="/login" className="btn btn-navy nav-link-desktop" style={{ padding: '10px 20px' }}>
//               Login
//             </Link>
//           )}

//           <a href={`tel:${PHONE_PRIMARY}`} className="btn btn-primary nav-link-desktop">
//             📞 {PHONE_DISPLAY_PRIMARY}
//           </a>
//         </nav>

//         <button
//           aria-label="Open menu"
//           onClick={() => setOpen(true)}
//           className="mobile-menu-btn"
//           style={{ background: 'none', border: 'none', padding: 8 }}
//         >
//           <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="var(--navy-800)" strokeWidth="2" strokeLinecap="round"/></svg>
//         </button>
//       </div>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//             style={{ position: 'fixed', inset: 0, background: 'rgba(8,28,46,0.5)', zIndex: 200 }}
//             onClick={() => setOpen(false)}
//           >
//             <motion.div
//               initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
//               transition={{ type: 'tween', duration: 0.25 }}
//               style={{ position: 'absolute', top: 0, right: 0, height: '100%', width: '82%', maxWidth: 340, background: 'var(--white)', padding: 24, display: 'flex', flexDirection: 'column', gap: 6 }}
//               onClick={(e) => e.stopPropagation()}
//             >
//               <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
//                 <button aria-label="Close menu" onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', padding: 8 }}>
//                   <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="var(--navy-800)" strokeWidth="2" strokeLinecap="round"/></svg>
//                 </button>
//               </div>
//               {links.map((l) => (
//                 <Link key={l.to} to={l.to} onClick={() => setOpen(false)} style={{ padding: '14px 8px', fontWeight: 600, fontSize: 17, borderBottom: '1px solid var(--border)' }}>
//                   {l.label}
//                 </Link>
//               ))}
//               {isAuthenticated ? (
//                 <>
//                   <Link to={user.role === 'ADMIN' ? '/admin' : '/dashboard'} onClick={() => setOpen(false)} style={{ padding: '14px 8px', fontWeight: 600, fontSize: 17, borderBottom: '1px solid var(--border)' }}>
//                     {user.role === 'ADMIN' ? 'Admin Panel' : 'My Account'}
//                   </Link>
//                   <button onClick={handleLogout} className="btn btn-navy" style={{ marginTop: 16 }}>Logout</button>
//                 </>
//               ) : (
//                 <Link to="/login" onClick={() => setOpen(false)} className="btn btn-navy" style={{ marginTop: 16, textAlign: 'center' }}>Login</Link>
//               )}
//               <a href={`tel:${PHONE_PRIMARY}`} className="btn btn-primary" style={{ marginTop: 10 }}>📞 Call {PHONE_DISPLAY_PRIMARY}</a>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <style>{`
//         .mobile-menu-btn { display: none; }
//         @media (max-width: 860px) {
//           .desktop-nav { display: none; }
//           .mobile-menu-btn { display: block; }
//         }
//       `}</style>
//     </header>
//   );
// }

// export function LogoMark({ size = 40 }) {
//   return (
//     <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
//       <rect width="40" height="40" rx="11" fill="var(--navy-800)" />
//       <path d="M11 13L20 20L11 27" stroke="var(--teal-500)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
//       <path d="M20 13L29 20L20 27" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
//     </svg>
//   );
// }

import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';
import { PHONE_PRIMARY, PHONE_DISPLAY_PRIMARY } from '../config.js';

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    window.addEventListener('scroll', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  return (
    <header
      className="site-header"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: scrolled
          ? 'rgba(255,255,255,0.96)'
          : 'var(--white)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid var(--border)',
        boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
      }}
    >
      <div className="header-container">

        {/* LOGO */}
        <Link to="/" className="header-logo">
          <LogoMark />

          <div>
            <div className="logo-title">
              Sharayu
            </div>

            <div className="logo-subtitle">
              X-Ray Diagnostic
            </div>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="desktop-nav">

          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              {l.label}
            </NavLink>
          ))}

          {isAuthenticated ? (
            <>
              <Link
                to={user.role === 'ADMIN' ? '/admin' : '/dashboard'}
                className="nav-link"
              >
                {user.role === 'ADMIN'
                  ? 'Admin Panel'
                  : 'My Account'}
              </Link>

              <button
                onClick={handleLogout}
                className="btn btn-navy logout-btn"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="btn btn-navy login-btn"
            >
              Login
            </Link>
          )}

          <a
            href={`tel:${PHONE_PRIMARY}`}
            className="btn btn-primary call-header-btn"
          >
            📞 {PHONE_DISPLAY_PRIMARY}
          </a>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          aria-label="Open menu"
          className="mobile-menu-btn"
          onClick={() => setOpen(true)}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M3 6h18M3 12h18M3 18h18"
              stroke="var(--navy-800)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{
                type: 'tween',
                duration: 0.25,
              }}
              onClick={(e) => e.stopPropagation()}
            >

              {/* CLOSE BUTTON */}
              <div className="mobile-close-wrapper">
                <button
                  aria-label="Close menu"
                  className="mobile-close-btn"
                  onClick={() => setOpen(false)}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M6 6l12 12M18 6L6 18"
                      stroke="var(--navy-800)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              {/* MOBILE LINKS */}
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="mobile-nav-link"
                >
                  {l.label}
                </Link>
              ))}

              {isAuthenticated ? (
                <>
                  <Link
                    to={
                      user.role === 'ADMIN'
                        ? '/admin'
                        : '/dashboard'
                    }
                    onClick={() => setOpen(false)}
                    className="mobile-nav-link"
                  >
                    {user.role === 'ADMIN'
                      ? 'Admin Panel'
                      : 'My Account'}
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="btn btn-navy mobile-action-btn"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="btn btn-navy mobile-action-btn"
                >
                  Login
                </Link>
              )}

              <a
                href={`tel:${PHONE_PRIMARY}`}
                className="btn btn-primary mobile-call-btn"
              >
                📞 Call {PHONE_DISPLAY_PRIMARY}
              </a>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function LogoMark({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
    >
      <rect
        width="40"
        height="40"
        rx="11"
        fill="var(--navy-800)"
      />

      <path
        d="M11 13L20 20L11 27"
        stroke="var(--teal-500)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M20 13L29 20L20 27"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
    </svg>
  );
}