import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productsApi } from '../lib/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Price, Stars, Badge, Btn, Spinner, Page, fmt, Toast } from '../components/ui/index.jsx';

export default function ProductDetailPage() {
  const { id }       = useParams();
  const navigate     = useNavigate();
  const { addItem }  = useCart();
  const { isAuth }   = useAuth();

  const [product,    setProduct]  = useState(null);
  const [loading,    setLoading]  = useState(true);
  const [error,      setError]    = useState('');
  const [qty,        setQty]      = useState(1);
  const [adding,     setAdding]   = useState(false);
  const [activeImg,  setActiveImg]= useState(0);
  const [toast,      setToast]    = useState(null);
  const [activeTab,  setActiveTab]= useState('description');

  useEffect(() => {
    setLoading(true);
    productsApi.getById(id)
      .then(res => setProduct(res?.data ?? res))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <Spinner size={40} />
    </div>
  );

  if (error || !product) return (
    <div style={{ textAlign: 'center', padding: '80px 24px' }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", marginBottom: 16 }}>Product Not Found</h2>
      <Link to="/shop"><Btn variant="primary">Back to Shop</Btn></Link>
    </div>
  );

  const images = product.imageUrls?.length ? product.imageUrls
    : (product.images?.map(i => i.imageUrl) || []);
  const inv = product.inventory || {};
  const inStock   = inv.inStock  ?? true;
  const lowStock  = inv.lowStock ?? false;
  const available = inv.available ?? 0;
  const maxQty    = Math.min(available, 10);

  const handleAddToCart = async () => {
    if (!isAuth) { navigate('/login'); return; }
    setAdding(true);
    const res = await addItem(product.id, qty);
    setAdding(false);
    if (res?.ok !== false) {
      setToast({ message: `${product.name} added to cart!`, type: 'success' });
    } else {
      setToast({ message: res.error || 'Failed to add to cart', type: 'error' });
    }
  };

  const specs = product.specifications ? Object.entries(product.specifications) : [];

  return (
    <Page style={{ background: '#f5f0e8', minHeight: '100vh', paddingBottom: 100 }}>
      {/* Breadcrumb */}
      <div className="container" style={{ padding: '20px 24px' }}>
        <nav style={{ display: 'flex', gap: 8, fontSize: 13, color: '#888' }}>
          <Link to="/" style={{ color: '#888' }}>Home</Link>
          <span>/</span>
          <Link to="/shop" style={{ color: '#888' }}>Shop</Link>
          {product.category && (
            <>
              <span>/</span>
              <Link to={`/shop?categoryId=${product.category.id}`} style={{ color: '#888' }}>
                {product.category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span style={{ color: '#1a1a1a' }}>{product.name}</span>
        </nav>
      </div>

      <div className="container" style={{ padding: '0 24px 60px' }}>
        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>

          {/* ── Images ── */}
          <div>
            {/* Main image */}
            <div style={{
              aspectRatio: '1/1', background: '#fff',
              borderRadius: 20, overflow: 'hidden',
              border: '1px solid #ede7d9', marginBottom: 16,
            }}>
              {images.length > 0 ? (
                <img src={images[activeImg]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, opacity: 0.15 }}>⚡</div>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div style={{ display: 'flex', gap: 10 }}>
                {images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)} style={{
                    width: 72, height: 72, borderRadius: 10, overflow: 'hidden',
                    border: `2px solid ${i === activeImg ? '#c8860a' : '#ede7d9'}`,
                    cursor: 'pointer', padding: 0, background: '#fff',
                    transition: 'border-color 0.2s',
                  }}>
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Details ── */}
          <div style={{ paddingTop: 16 }}>
            {/* Brand + badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              {product.brand && (
                <span style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", color: '#c8860a', letterSpacing: '0.1em' }}>
                  {product.brand.name || product.brand}
                </span>
              )}
              {product.featured && <Badge label="Featured" />}
              <Badge label={!inStock ? 'Out of Stock' : lowStock ? 'Low Stock' : 'In Stock'} />
            </div>

            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(26px, 3vw, 38px)',
              fontWeight: 700, lineHeight: 1.2, marginBottom: 16, color: '#1a1a1a',
            }}>{product.name}</h1>

            {/* Rating */}
            {product.averageRating > 0 && (
              <div style={{ marginBottom: 20 }}>
                <Stars rating={product.averageRating} count={product.reviewCount} />
              </div>
            )}

            {/* Price */}
            <div style={{ marginBottom: 24 }}>
              <Price price={product.price} discountPrice={product.discountPrice} size="xl" />
              {product.discountPrice && (
                <div style={{ fontSize: 13, color: '#1a7a4a', marginTop: 4, fontFamily: "'JetBrains Mono', monospace" }}>
                  You save {fmt(product.price - product.discountPrice)}
                </div>
              )}
            </div>

            <div style={{ borderTop: '1px solid #ede7d9', paddingTop: 24, marginBottom: 28 }}>
              <p style={{ fontSize: 15, color: '#555', lineHeight: 1.7 }}>
                {product.description?.substring(0, 200)}
                {product.description?.length > 200 ? '…' : ''}
              </p>
            </div>

            {/* SKU */}
            {product.sku && (
              <div style={{ fontSize: 12, color: '#aaa', fontFamily: "'JetBrains Mono', monospace", marginBottom: 24 }}>
                SKU: {product.sku}
              </div>
            )}

            {/* Quantity + Add to Cart */}
            {inStock && (
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 28 }}>
                {/* Qty picker */}
                <div style={{
                  display: 'flex', alignItems: 'center',
                  border: '1px solid #d4c4a8', borderRadius: 12, overflow: 'hidden',
                }}>
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    style={{
                      width: 44, height: 52, background: 'transparent', border: 'none',
                      fontSize: 20, cursor: 'pointer', color: '#444',
                    }}
                  >−</button>
                  <div style={{
                    width: 50, textAlign: 'center',
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 16, fontWeight: 500,
                  }}>{qty}</div>
                  <button
                    onClick={() => setQty(Math.min(maxQty, qty + 1))}
                    style={{
                      width: 44, height: 52, background: 'transparent', border: 'none',
                      fontSize: 20, cursor: 'pointer', color: '#444',
                    }}
                  >+</button>
                </div>

                <Btn variant="primary" size="xl" loading={adding} onClick={handleAddToCart}
                  style={{ flex: 1 }}>
                  {isAuth ? 'Add to Cart' : 'Sign in to Buy'}
                </Btn>
              </div>
            )}

            {/* Buy now */}
            {inStock && isAuth && (
              <Btn variant="amber" size="xl" style={{ width: '100%' }}
                onClick={async () => {
                  await handleAddToCart();
                  navigate('/cart');
                }}>
                Buy Now
              </Btn>
            )}

            {/* Guarantees */}
            <div style={{ display: 'flex', gap: 20, marginTop: 28, paddingTop: 24, borderTop: '1px solid #ede7d9' }}>
              {[['🚚', 'Free shipping over ₦50k'], ['✅', 'Genuine product'], ['↩️', '7-day returns']].map(([icon, text]) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
                  <span style={{ fontSize: 18 }}>{icon}</span>
                  <span style={{ fontSize: 12, color: '#888', lineHeight: 1.4 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div style={{ marginTop: 80 }}>
          <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #ede7d9', marginBottom: 40 }}>
            {['description', 'specifications'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                padding: '14px 28px', background: 'transparent', border: 'none',
                borderBottom: `2px solid ${activeTab === tab ? '#c8860a' : 'transparent'}`,
                color: activeTab === tab ? '#1a1a1a' : '#888',
                fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: activeTab === tab ? 600 : 400,
                cursor: 'pointer', textTransform: 'capitalize', transition: 'all 0.2s',
              }}>{tab}</button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div style={{ maxWidth: 720 }}>
              <p style={{ fontSize: 15, color: '#555', lineHeight: 1.8 }}>
                {product.description || 'No description available.'}
              </p>
            </div>
          )}

          {activeTab === 'specifications' && specs.length > 0 && (
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0',
              border: '1px solid #ede7d9', borderRadius: 16, overflow: 'hidden',
              maxWidth: 720,
            }}>
              {specs.map(([key, val], i) => (
                <div key={key} style={{
                  display: 'flex', gap: 0,
                  borderBottom: i < specs.length - 2 ? '1px solid #ede7d9' : 'none',
                  borderRight: i % 2 === 0 ? '1px solid #ede7d9' : 'none',
                }}>
                  <div style={{ padding: '14px 20px', background: '#f5f0e8', flex: '0 0 40%', fontSize: 13, color: '#888', fontFamily: "'JetBrains Mono', monospace" }}>{key}</div>
                  <div style={{ padding: '14px 20px', flex: 1, fontSize: 14, color: '#1a1a1a' }}>{String(val)}</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'specifications' && specs.length === 0 && (
            <p style={{ color: '#888', fontSize: 14 }}>No specifications available.</p>
          )}
        </div>
      </div>

      {toast && (
        <Toast message={toast.message} type={toast.type} onDone={() => setToast(null)} />
      )}
    </Page>
  );
}
