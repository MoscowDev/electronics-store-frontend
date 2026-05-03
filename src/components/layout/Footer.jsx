import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#1a1a1a', color: '#f5f0e8', marginTop: 'auto' }}>
      <div className="container" style={{ padding: '60px 24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{
              fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700,
              color: '#f5f0e8', marginBottom: 16, letterSpacing: '-0.02em',
            }}>
              VOLT<span style={{ color: '#c8860a' }}>.</span>
            </div>
            <p style={{ color: '#888', fontSize: 14, lineHeight: 1.7, maxWidth: 280 }}>
              Premium electronics for the discerning customer. Curated selection, exceptional service.
            </p>
          </div>

          {[
            {
              title: 'Shop',
              links: [
                { to: '/shop', label: 'All Products' },
                { to: '/shop?featured=true', label: 'Featured' },
                { to: '/shop?categoryId=1', label: 'Smartphones' },
                { to: '/shop?categoryId=2', label: 'Laptops' },
              ],
            },
            {
              title: 'Account',
              links: [
                { to: '/profile', label: 'My Profile' },
                { to: '/orders', label: 'My Orders' },
                { to: '/cart', label: 'Cart' },
              ],
            },
            {
              title: 'Info',
              links: [
                { to: '#', label: 'About Us' },
                { to: '#', label: 'Contact' },
                { to: '#', label: 'Returns Policy' },
              ],
            },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: '#c8860a', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 20 }}>
                {col.title}
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} style={{ color: '#888', fontSize: 14, transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#f5f0e8'}
                      onMouseLeave={e => e.currentTarget.style.color = '#888'}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid #2d2d2d', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: '#444', fontFamily: "'JetBrains Mono', monospace" }}>
            © {new Date().getFullYear()} VOLT Electronics. All rights reserved.
          </span>
          <span style={{ fontSize: 13, color: '#444' }}>
            Payments by Paystack & Flutterwave
          </span>
        </div>
      </div>
    </footer>
  );
}
