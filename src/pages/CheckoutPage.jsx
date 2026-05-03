import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ordersApi, paymentsApi } from '../lib/api';
import { Btn, Input, Page, fmt, Spinner, Toast } from '../components/ui/index.jsx';

const STEPS = ['Delivery', 'Payment', 'Confirm'];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { isAuth, user }                 = useAuth();
  const navigate                         = useNavigate();

  const [step, setStep]       = useState(0);
  const [loading, setLoading] = useState(false);
  const [toast, setToast]     = useState(null);

  const [address, setAddress] = useState({
    street: '', city: '', state: '', postalCode: '', notes: '',
  });
  const [provider, setProvider] = useState('PAYSTACK');
  const [orderId, setOrderId]   = useState(null);

  const shippingFee = totalPrice >= 50000 ? 0 : 1500;
  const tax         = totalPrice * 0.075;
  const grandTotal  = totalPrice + shippingFee + tax;

  const setA = (k) => (e) => setAddress(p => ({ ...p, [k]: e.target.value }));

  // Step 1: Place order
  const handlePlaceOrder = async () => {
    if (!address.street || !address.city || !address.state) {
      setToast({ message: 'Please fill in all address fields', type: 'error' });
      return;
    }
    setLoading(true);
    try {
      const shippingAddress = `${address.street}, ${address.city}, ${address.state}${address.postalCode ? ' ' + address.postalCode : ''}`;
      const res = await ordersApi.place({ shippingAddress, notes: address.notes || null });
      const order = res?.data ?? res;
      setOrderId(order.id);
      setStep(1);
    } catch (err) {
      setToast({ message: err.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Initialize payment
  const handleInitPayment = async () => {
    setLoading(true);
    try {
      const callbackUrl = `${window.location.origin}/orders`;
      const res = await paymentsApi.initialize({ orderId, provider, callbackUrl });
      const payment = res?.data ?? res;

      if (payment.authorizationUrl) {
        // Redirect to gateway
        window.location.href = payment.authorizationUrl;
      } else {
        setToast({ message: 'Payment initialization failed', type: 'error' });
      }
    } catch (err) {
      setToast({ message: err.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (!isAuth) return (
    <Page style={{ background: '#f5f0e8', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, marginBottom: 16 }}>Sign in to Checkout</h2>
        <Link to="/login"><Btn variant="primary" size="lg">Sign In</Btn></Link>
      </div>
    </Page>
  );

  if (items.length === 0 && !orderId) {
    navigate('/cart');
    return null;
  }

  return (
    <Page style={{ background: '#f5f0e8', minHeight: '100vh', paddingBottom: 80 }}>
      <div className="container" style={{ padding: '40px 24px' }}>

        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: '#c8860a', letterSpacing: '0.14em', marginBottom: 8 }}>SECURE</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 600 }}>Checkout</h1>
        </div>

        {/* Step indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 56, maxWidth: 480 }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 'none' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: i <= step ? '#1a1a1a' : '#ede7d9',
                  color: i <= step ? '#f5f0e8' : '#bbb',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 600,
                  transition: 'all 0.3s',
                }}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span style={{ fontSize: 11, color: i <= step ? '#1a1a1a' : '#bbb', fontWeight: i === step ? 600 : 400 }}>
                  {s}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{
                  flex: 1, height: 2, margin: '0 12px', marginBottom: 24,
                  background: i < step ? '#1a1a1a' : '#ede7d9',
                  transition: 'background 0.3s',
                }} />
              )}
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 48, alignItems: 'start' }}>

          {/* ── Left: step content ── */}
          <div>

            {/* STEP 0: Delivery address */}
            {step === 0 && (
              <div style={{ background: '#fff', borderRadius: 20, padding: '36px 32px', border: '1px solid #ede7d9', animation: 'fadeUp 0.4s ease' }}>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, marginBottom: 32 }}>Delivery Address</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <Input
                    label="Street Address *"
                    placeholder="14 Victoria Island Road"
                    value={address.street}
                    onChange={setA('street')}
                  />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <Input label="City *" placeholder="Lagos" value={address.city} onChange={setA('city')} />
                    <Input label="State *" placeholder="Lagos State" value={address.state} onChange={setA('state')} />
                  </div>
                  <Input label="Postal Code" placeholder="100001" value={address.postalCode} onChange={setA('postalCode')} />
                  <div>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: '#444', marginBottom: 6 }}>Delivery Notes</label>
                    <textarea
                      value={address.notes}
                      onChange={e => setAddress(p => ({ ...p, notes: e.target.value }))}
                      placeholder="Landmark, gate colour, etc."
                      rows={3}
                      style={{
                        width: '100%', padding: '12px 16px',
                        border: '1px solid #d4c4a8', borderRadius: 10,
                        fontSize: 14, fontFamily: "'Outfit', sans-serif",
                        color: '#1a1a1a', resize: 'vertical', outline: 'none',
                      }}
                    />
                  </div>
                  <Btn variant="primary" size="lg" loading={loading} onClick={handlePlaceOrder}
                    style={{ marginTop: 8 }}>
                    Continue to Payment →
                  </Btn>
                </div>
              </div>
            )}

            {/* STEP 1: Payment method */}
            {step === 1 && (
              <div style={{ animation: 'fadeUp 0.4s ease' }}>
                <div style={{ background: '#fff', borderRadius: 20, padding: '36px 32px', border: '1px solid #ede7d9', marginBottom: 24 }}>
                  <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, marginBottom: 32 }}>Payment Method</h2>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {[
                      { id: 'PAYSTACK', name: 'Paystack', desc: 'Card, Bank Transfer, USSD', icon: '💳' },
                      { id: 'FLUTTERWAVE', name: 'Flutterwave', desc: 'Card, Mobile Money, Bank', icon: '🔄' },
                    ].map(p => (
                      <label key={p.id} style={{
                        display: 'flex', alignItems: 'center', gap: 16,
                        padding: '20px 24px', borderRadius: 14, cursor: 'pointer',
                        border: `2px solid ${provider === p.id ? '#c8860a' : '#ede7d9'}`,
                        background: provider === p.id ? '#fffbf5' : '#fff',
                        transition: 'all 0.2s',
                      }}>
                        <input
                          type="radio" name="provider" value={p.id}
                          checked={provider === p.id}
                          onChange={() => setProvider(p.id)}
                          style={{ accentColor: '#c8860a', width: 18, height: 18 }}
                        />
                        <span style={{ fontSize: 28 }}>{p.icon}</span>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>{p.name}</div>
                          <div style={{ fontSize: 13, color: '#888' }}>{p.desc}</div>
                        </div>
                        {provider === p.id && (
                          <span style={{ marginLeft: 'auto', color: '#c8860a', fontSize: 20 }}>✓</span>
                        )}
                      </label>
                    ))}
                  </div>

                  <div style={{ marginTop: 32, display: 'flex', gap: 12 }}>
                    <Btn variant="secondary" size="lg" onClick={() => setStep(0)}>← Back</Btn>
                    <Btn variant="amber" size="lg" loading={loading} onClick={handleInitPayment}
                      style={{ flex: 1 }}>
                      Pay {fmt(grandTotal)} →
                    </Btn>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#888', fontSize: 13 }}>
                  <span>🔒</span>
                  <span>Your payment is secured with 256-bit SSL encryption</span>
                </div>
              </div>
            )}
          </div>

          {/* ── Right: order summary ── */}
          <div style={{ position: 'sticky', top: 90 }}>
            <div style={{ background: '#1a1a1a', borderRadius: 20, padding: '32px 28px', color: '#f5f0e8' }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginBottom: 24 }}>
                Your Order
              </h3>

              {/* Items */}
              <div style={{ maxHeight: 240, overflowY: 'auto', marginBottom: 24 }}>
                {items.map(item => (
                  <div key={item.itemId || item.id} style={{
                    display: 'flex', justifyContent: 'space-between',
                    padding: '10px 0', borderBottom: '1px solid #2d2d2d',
                    fontSize: 13,
                  }}>
                    <div>
                      <div style={{ color: '#f5f0e8', marginBottom: 2 }}>{item.productName}</div>
                      <div style={{ color: '#555', fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>
                        qty: {item.quantity}
                      </div>
                    </div>
                    <div style={{ color: '#f5f0e8', fontFamily: "'JetBrains Mono', monospace" }}>
                      {fmt(item.subtotal)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              {[
                ['Subtotal',    fmt(totalPrice)],
                ['Shipping',    shippingFee === 0 ? 'Free' : fmt(shippingFee)],
                ['VAT (7.5%)', fmt(tax)],
              ].map(([l, v]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13, color: '#666' }}>
                  <span>{l}</span>
                  <span style={{ color: v === 'Free' ? '#1a7a4a' : '#888', fontFamily: "'JetBrains Mono', monospace" }}>{v}</span>
                </div>
              ))}

              <div style={{ borderTop: '1px solid #2d2d2d', paddingTop: 18, marginTop: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: 20 }}>
                  <span>Total</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", color: '#c8860a' }}>{fmt(grandTotal)}</span>
                </div>
              </div>

              {/* Delivery info */}
              {address.street && (
                <div style={{ marginTop: 24, padding: '16px', background: '#2d2d2d', borderRadius: 10 }}>
                  <div style={{ fontSize: 10, color: '#555', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.1em', marginBottom: 6 }}>
                    DELIVERING TO
                  </div>
                  <div style={{ fontSize: 13, color: '#888', lineHeight: 1.5 }}>
                    {address.street}, {address.city}, {address.state}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onDone={() => setToast(null)} />}
    </Page>
  );
}
