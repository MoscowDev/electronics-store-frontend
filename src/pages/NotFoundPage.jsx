import { Link } from 'react-router-dom';
import { Btn, Page } from '../components/ui/index.jsx';

export default function NotFoundPage() {
  return (
    <Page style={{
      background: '#f5f0e8', minHeight: '80vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '60px 24px',
    }}>
      <div style={{ maxWidth: 480 }}>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(80px, 14vw, 140px)',
          fontWeight: 700, color: '#ede7d9', lineHeight: 1,
          marginBottom: 24, letterSpacing: '-0.04em',
        }}>404</div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 32, fontWeight: 600, marginBottom: 16,
        }}>Page not found</h1>
        <p style={{ color: '#888', fontSize: 15, lineHeight: 1.7, marginBottom: 36 }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link to="/"><Btn variant="primary" size="lg">Go Home</Btn></Link>
          <Link to="/shop"><Btn variant="secondary" size="lg">Browse Shop</Btn></Link>
        </div>
      </div>
    </Page>
  );
}
