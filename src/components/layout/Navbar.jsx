import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export default function Navbar() {
  const { isAuth, user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [search,   setSearch]     = useState('');

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/shop?query=${encodeURIComponent(search.trim())}`);
      setSearch('');
    }
  };

  const navLinks = [
    { to: '/',         label: 'Home' },
    { to: '/shop',     label: 'Shop' },
    { to: '/shop?featured=true', label: 'Featured' },
  ];

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? 'rgba(245,240,232,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(212,196,168,0.5)' : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}>
        <div className="container" style={{
          display: 'flex', alignItems: 'center',
          gap: 0, height: 68,
          justifyContent: 'space-between',
        }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 24, fontWeight: 700,
              color: '#1a1a1a', letterSpacing: '-0.02em',
            }}>
              VOLT<span style={{ color: '#c8860a' }}>.</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 36,
            position: 'absolute', left: '50%', transform: 'translateX(-50%)',
          }}>
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} style={{
                fontSize: 14, fontWeight: 500, color: '#2d2d2d',
                letterSpacing: '0.02em',
                borderBottom: location.pathname === link.to ? '1px solid #c8860a' : '1px solid transparent',
                paddingBottom: 2, transition: 'color 0.2s',
              }}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Search */}
            <form onSubmit={handleSearch} style={{ display: 'flex' }}>
              <input
                value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search…"
                style={{
                  width: 180, padding: '8px 14px',
                  background: 'rgba(212,196,168,0.25)',
                  border: '1px solid rgba(212,196,168,0.5)',
                  borderRadius: 24, fontSize: 13,
                  fontFamily: "'Outfit', sans-serif",
                  color: '#1a1a1a', outline: 'none',
                  transition: 'all 0.2s',
                }}
              />
            </form>

            {/* Cart */}
            <Link to="/cart" style={{ position: 'relative', padding: '6px 8px' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="1.8">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round"/>
                <path d="M16 10a4 4 0 01-8 0" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {itemCount > 0 && (
                <span style={{
                  position: 'absolute', top: 0, right: 0,
                  background: '#c8860a', color: '#fff',
                  width: 18, height: 18, borderRadius: '50%',
                  fontSize: 10, fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'JetBrains Mono', monospace",
                }}>{itemCount > 99 ? '99+' : itemCount}</span>
              )}
            </Link>

            {/* Auth */}
            {isAuth ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Link to="/orders" style={{ fontSize: 13, color: '#444', padding: '6px 12px' }}>
                  Orders
                </Link>
                <Link to="/profile" style={{
                  width: 34, height: 34, borderRadius: '50%',
                  background: '#1a1a1a', color: '#f5f0e8',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 600, fontFamily: "'Playfair Display', serif",
                }}>
                  {(user?.firstName || 'U').charAt(0).toUpperCase()}
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: 8 }}>
                <Link to="/login" style={{
                  padding: '8px 16px', fontSize: 13, color: '#444',
                  border: '1px solid #d4c4a8', borderRadius: 8,
                  transition: 'all 0.2s',
                }}>Sign In</Link>
                <Link to="/register" style={{
                  padding: '8px 16px', fontSize: 13, color: '#f5f0e8',
                  background: '#1a1a1a', borderRadius: 8, fontWeight: 500,
                }}>Register</Link>
              </div>
            )}
          </div>
        </div>
      </nav>
      {/* Spacer */}
      <div style={{ height: 68 }} />
    </>
  );
}
