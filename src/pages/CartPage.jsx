import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Btn, EmptyState, Page, fmt, Spinner } from '../components/ui/index.jsx';

export default function CartPage() {
  const { items, totalPrice, loading, updateItem, removeItem, clearCart } = useCart();
  const { isAuth } = useAuth();
  const navigate   = useNavigate();

  const shippingFee = totalPrice >= 50000 ? 0 : 1500;
  const tax         = totalPrice * 0.075;
  const grandTotal  = totalPrice + shippingFee + tax;

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
      <Spinner size={36} />
    </div>
  );

  if (!isAuth) return (
    <Page style={{ background: '#f5f0e8', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <EmptyState
        icon="🛍️"
        title="Your cart awaits"
        subtitle="Sign in to view your cart and continue shopping."
        action={<Link to="/login"><Btn variant="primary" size="lg">Sign In</Btn></Link>}
      />
    </Page>
  );

  if (items.length === 0) return (
    <Page style={{ background: '#f5f0e8', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <EmptyState
        icon="🛒"
        title="Your cart is empty"
        subtitle="Discover our premium electronics collection."
        action={<Link to="/shop"><Btn variant="primary" size="lg">Browse Products</Btn></Link>}
      />
    </Page>
  );

  return (
    <Page style={{ background: '#f5f0e8', minHeight: '100vh', paddingBottom: 80 }}>
      <div className="container" style={{ padding: '40px 24px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 48 }}>
          <div>
            <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: '#c8860a', letterSpacing: '0.14em', marginBottom: 8 }}>YOUR</div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 600 }}>Cart</h1>
          </div>
          <button onClick={clearCart} style={{ fontSize: 13, color: '#888', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
            Clear all
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 48, alignItems: 'start' }}>
          {/* ── Items ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {items.map((item, i) => (
              <div key={item.itemId || item.id} style={{
                background: '#fff', borderRadius: 16,
                border: '1px solid #ede7d9', padding: '20px 24px',
                display: 'grid', gridTemplateColumns: '80px 1fr auto',
                gap: 20, alignItems: 'center',
                animation: `fadeUp 0.4s ease ${i * 0.06}s both`,
              }}>
                {/* Image */}
                <div style={{
                  width: 80, height: 80, borderRadius: 10,
                  background: '#f5f0e8', overflow: 'hidden',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.productName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span style={{ fontSize: 28, opacity: 0.2 }}>⚡</span>
                  )}
                </div>

                {/* Info */}
                <div>
                  <Link to={`/product/${item.productId}`} style={{ textDecoration: 'none' }}>
                    <h3 style={{
                      fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 600,
                      color: '#1a1a1a', marginBottom: 6,
                      transition: 'color 0.2s',
                    }}
                      onMouseEnter={e => e.currentTarget.style.color = '#c8860a'}
                      onMouseLeave={e => e.currentTarget.style.color = '#1a1a1a'}
                    >{item.productName}</h3>
                  </Link>
                  <div style={{ fontSize: 13, color: '#888', fontFamily: "'JetBrains Mono', monospace", marginBottom: 12 }}>
                    {fmt(item.unitPrice)} each
                  </div>

                  {/* Qty controls */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                      display: 'inline-flex', border: '1px solid #ede7d9', borderRadius: 10, overflow: 'hidden',
                    }}>
                      <button
                        onClick={() => item.quantity > 1
                          ? updateItem(item.itemId || item.id, item.quantity - 1)
                          : removeItem(item.itemId || item.id)}
                        style={{ width: 36, height: 36, background: 'transparent', border: 'none', fontSize: 18, cursor: 'pointer', color: '#444' }}
                      >−</button>
                      <div style={{ width: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'JetBrains Mono', monospace", fontSize: 14 }}>
                        {item.quantity}
                      </div>
                      <button
                        onClick={() => updateItem(item.itemId || item.id, item.quantity + 1)}
                        style={{ width: 36, height: 36, background: 'transparent', border: 'none', fontSize: 18, cursor: 'pointer', color: '#444' }}
                      >+</button>
                    </div>

                    <button onClick={() => removeItem(item.itemId || item.id)}
                      style={{ fontSize: 12, color: '#bbb', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
                      Remove
                    </button>
                  </div>
                </div>

                {/* Subtotal */}
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 20, fontWeight: 500, color: '#1a1a1a' }}>
                    {fmt(item.subtotal)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── Order Summary ── */}
          <div style={{ position: 'sticky', top: 90 }}>
            <div style={{
              background: '#1a1a1a', borderRadius: 20, padding: '32px 28px', color: '#f5f0e8',
            }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, marginBottom: 28 }}>
                Order Summary
              </h2>

              {[
                ['Subtotal', fmt(totalPrice)],
                ['Shipping', shippingFee === 0 ? 'Free' : fmt(shippingFee)],
                ['VAT (7.5%)', fmt(tax)],
              ].map(([label, val]) => (
                <div key={label} style={{
                  display: 'flex', justifyContent: 'space-between',
                  marginBottom: 14, fontSize: 14, color: '#888',
                }}>
                  <span>{label}</span>
                  <span style={{ color: val === 'Free' ? '#1a7a4a' : '#f5f0e8', fontFamily: "'JetBrains Mono', monospace" }}>{val}</span>
                </div>
              ))}

              <div style={{ borderTop: '1px solid #2d2d2d', paddingTop: 20, marginTop: 6, marginBottom: 28 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, fontWeight: 600 }}>
                  <span>Total</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", color: '#c8860a' }}>
                    {fmt(grandTotal)}
                  </span>
                </div>
                {shippingFee === 0 && (
                  <div style={{ fontSize: 12, color: '#1a7a4a', marginTop: 6, fontFamily: "'JetBrains Mono', monospace" }}>
                    ✓ Free shipping applied
                  </div>
                )}
              </div>

              <Btn variant="amber" size="lg" style={{ width: '100%', marginBottom: 12 }}
                onClick={() => navigate('/checkout')}>
                Proceed to Checkout →
              </Btn>
              <Link to="/shop" style={{ display: 'block', textAlign: 'center', fontSize: 13, color: '#555', marginTop: 8 }}>
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
}
