import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsApi } from '../lib/api';
import ProductGrid from '../components/product/ProductGrid';
import { SectionHeading, Btn, Page, fmt } from '../components/ui/index.jsx';

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      productsApi.featured({ page: 0, size: 8 }),
      productsApi.categories(),
    ]).then(([feat, cats]) => {
      const featData = feat?.data?.content ?? feat?.content ?? [];
      const catData  = (cats?.data ?? cats) || [];
      setFeatured(featData);
      setCategories(catData.slice(0, 6));
    }).finally(() => setLoading(false));
  }, []);

  const catIcons = ['📱', '💻', '🎧', '📷', '📺', '⌚'];

  return (
    <Page>
      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section style={{
        minHeight: '88vh',
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)',
        display: 'flex', alignItems: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative elements */}
        <div style={{
          position: 'absolute', top: -100, right: -100,
          width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(200,134,10,0.15) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', bottom: -80, left: '40%',
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(200,134,10,0.08) 0%, transparent 70%)',
        }} />
        {/* Grid texture */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 40, paddingBottom: 80 }}>
          <div style={{ maxWidth: 700 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(200,134,10,0.15)', border: '1px solid rgba(200,134,10,0.3)',
              borderRadius: 24, padding: '6px 16px', marginBottom: 32,
              animation: 'fadeUp 0.6s ease both',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#c8860a' }} />
              <span style={{ fontSize: 12, color: '#c8860a', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.1em' }}>
                NEW ARRIVALS AVAILABLE
              </span>
            </div>

            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(48px, 7vw, 88px)',
              fontWeight: 700, color: '#f5f0e8',
              lineHeight: 1.05, letterSpacing: '-0.02em',
              marginBottom: 28,
              animation: 'fadeUp 0.6s ease 0.1s both',
            }}>
              Premium<br />
              <em style={{ color: '#c8860a', fontStyle: 'italic' }}>Electronics</em><br />
              Delivered.
            </h1>

            <p style={{
              fontSize: 18, color: '#888', lineHeight: 1.7,
              maxWidth: 480, marginBottom: 44,
              animation: 'fadeUp 0.6s ease 0.2s both',
            }}>
              Curated selection of premium gadgets. Genuine products, expert curation, lightning-fast delivery across Nigeria.
            </p>

            <div style={{
              display: 'flex', gap: 16, flexWrap: 'wrap',
              animation: 'fadeUp 0.6s ease 0.3s both',
            }}>
              <Link to="/shop">
                <Btn variant="amber" size="xl">
                  Shop Now →
                </Btn>
              </Link>
              <Link to="/shop?featured=true">
                <Btn variant="secondary" size="xl" style={{ color: '#f5f0e8', borderColor: 'rgba(255,255,255,0.2)' }}>
                  View Featured
                </Btn>
              </Link>
            </div>

            {/* Stats */}
            <div style={{
              display: 'flex', gap: 40, marginTop: 64,
              animation: 'fadeUp 0.6s ease 0.4s both',
            }}>
              {[['500+', 'Products'], ['48h', 'Delivery'], ['100%', 'Genuine']].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 28, fontWeight: 500, color: '#f5f0e8' }}>{n}</div>
                  <div style={{ fontSize: 13, color: '#555', marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories ──────────────────────────────────────────────────── */}
      <section style={{ padding: '100px 0 80px', background: '#f5f0e8' }}>
        <div className="container">
          <SectionHeading title="Shop by Category" subtitle="Browse" />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 16,
          }}>
            {(categories.length ? categories : ['Smartphones', 'Laptops', 'Audio', 'Cameras', 'TVs', 'Wearables'].map((name, i) => ({ id: i + 1, name }))).map((cat, i) => (
              <Link key={cat.id} to={`/shop?categoryId=${cat.id}`} style={{ textDecoration: 'none' }}>
                <div style={{
                  background: '#fff', border: '1px solid #ede7d9',
                  borderRadius: 16, padding: '28px 20px',
                  textAlign: 'center', cursor: 'pointer',
                  transition: 'all 0.25s',
                  animation: `fadeUp 0.5s ease ${i * 0.08}s both`,
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = '#1a1a1a';
                    e.currentTarget.querySelector('.cat-text').style.color = '#f5f0e8';
                    e.currentTarget.querySelector('.cat-icon').style.transform = 'scale(1.2)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = '#fff';
                    e.currentTarget.querySelector('.cat-text').style.color = '#1a1a1a';
                    e.currentTarget.querySelector('.cat-icon').style.transform = 'scale(1)';
                  }}
                >
                  <div className="cat-icon" style={{ fontSize: 36, marginBottom: 12, transition: 'transform 0.25s' }}>
                    {catIcons[i] || '📦'}
                  </div>
                  <div className="cat-text" style={{
                    fontFamily: "'Outfit', sans-serif", fontSize: 14,
                    fontWeight: 500, color: '#1a1a1a', transition: 'color 0.25s',
                  }}>{cat.name}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ────────────────────────────────────────────── */}
      <section style={{ padding: '80px 0 100px', background: '#ede7d9' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
            <SectionHeading title="Featured Products" subtitle="Handpicked" />
            <Link to="/shop?featured=true">
              <Btn variant="secondary" size="sm">View All →</Btn>
            </Link>
          </div>
          <ProductGrid products={featured} loading={loading} columns={4} />
        </div>
      </section>

      {/* ── Value props ──────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 0', background: '#f5f0e8' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
            {[
              { icon: '🚚', title: 'Fast Delivery', desc: '48-hour delivery nationwide' },
              { icon: '✅', title: '100% Genuine', desc: 'All products verified authentic' },
              { icon: '🔒', title: 'Secure Payment', desc: 'Paystack & Flutterwave' },
              { icon: '↩️', title: 'Easy Returns', desc: '7-day hassle-free returns' },
            ].map((item, i) => (
              <div key={item.title} style={{
                textAlign: 'center', padding: '32px 20px',
                animation: `fadeUp 0.5s ease ${i * 0.1}s both`,
              }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{item.icon}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{item.title}</div>
                <div style={{ fontSize: 14, color: '#888', lineHeight: 1.5 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section style={{
        background: '#1a1a1a', padding: '80px 0',
        textAlign: 'center',
      }}>
        <div className="container">
          <div style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
            color: '#c8860a', letterSpacing: '0.16em',
            textTransform: 'uppercase', marginBottom: 20,
          }}>SPECIAL OFFER</div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(32px, 5vw, 56px)',
            color: '#f5f0e8', fontWeight: 600, marginBottom: 16,
          }}>
            Free shipping on orders over <span style={{ color: '#c8860a' }}>₦50,000</span>
          </h2>
          <p style={{ color: '#666', fontSize: 16, marginBottom: 40 }}>
            Shop the full catalogue and get your order delivered free.
          </p>
          <Link to="/shop">
            <Btn variant="amber" size="xl">Start Shopping →</Btn>
          </Link>
        </div>
      </section>
    </Page>
  );
}
