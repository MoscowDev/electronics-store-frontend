import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ordersApi } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { Badge, Btn, EmptyState, Page, Spinner, fmt, fmtDate } from '../components/ui/index.jsx';
import Pagination from '../components/ui/Pagination';

const STATUS_STEPS = {
  PENDING:   0,
  PAID:      1,
  SHIPPED:   2,
  DELIVERED: 3,
  CANCELLED: -1,
  REFUNDED:  -1,
};

function OrderTracker({ status }) {
  const steps    = ['Order Placed', 'Payment Confirmed', 'Shipped', 'Delivered'];
  const current  = STATUS_STEPS[status] ?? 0;
  const cancelled = status === 'CANCELLED' || status === 'REFUNDED';

  return (
    <div style={{ padding: '20px 0 8px' }}>
      {cancelled ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#c0392b', fontSize: 14 }}>
          <span style={{ fontSize: 20 }}>✕</span>
          Order {status.toLowerCase()}
        </div>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {steps.map((step, i) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? 1 : 'none' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: i <= current ? '#1a1a1a' : '#ede7d9',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, color: i <= current ? '#f5f0e8' : '#bbb',
                  fontWeight: 600, transition: 'all 0.3s',
                }}>
                  {i < current ? '✓' : i + 1}
                </div>
                <span style={{ fontSize: 10, color: i <= current ? '#1a1a1a' : '#bbb', whiteSpace: 'nowrap', fontWeight: i === current ? 600 : 400 }}>
                  {step}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div style={{
                  flex: 1, height: 2, margin: '0 8px', marginBottom: 22,
                  background: i < current ? '#1a1a1a' : '#ede7d9',
                  transition: 'background 0.3s',
                }} />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{
      background: '#fff', borderRadius: 16, border: '1px solid #ede7d9',
      overflow: 'hidden', animation: 'fadeUp 0.4s ease',
    }}>
      {/* Header */}
      <div style={{
        padding: '20px 24px',
        display: 'grid', gridTemplateColumns: '1fr auto auto auto',
        gap: 24, alignItems: 'center',
        borderBottom: expanded ? '1px solid #ede7d9' : 'none',
      }}>
        <div>
          <div style={{ fontSize: 10, color: '#aaa', fontFamily: "'JetBrains Mono', monospace", marginBottom: 4 }}>
            ORDER REF
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 500, color: '#1a1a1a' }}>
            {order.reference}
          </div>
          <div style={{ fontSize: 12, color: '#888', marginTop: 3 }}>{fmtDate(order.createdAt)}</div>
        </div>

        <div>
          <div style={{ fontSize: 10, color: '#aaa', fontFamily: "'JetBrains Mono', monospace", marginBottom: 4 }}>
            TOTAL
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, fontWeight: 500 }}>
            {fmt(order.total)}
          </div>
        </div>

        <Badge label={order.status} />

        <button
          onClick={() => setExpanded(!expanded)}
          style={{
            background: 'none', border: '1px solid #ede7d9', borderRadius: 8,
            padding: '8px 16px', cursor: 'pointer', fontSize: 13, color: '#444',
            fontFamily: "'Outfit', sans-serif",
          }}
        >
          {expanded ? 'Hide ↑' : 'Details ↓'}
        </button>
      </div>

      {/* Expanded */}
      {expanded && (
        <div style={{ padding: '24px', animation: 'fadeIn 0.25s ease' }}>
          {/* Tracker */}
          <OrderTracker status={order.status} />

          <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
            {/* Items */}
            <div>
              <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: '#c8860a', letterSpacing: '0.1em', marginBottom: 14 }}>
                ITEMS ({order.items?.length || 0})
              </div>
              {order.items?.map((item, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '10px 0', borderBottom: '1px solid #f5f0e8',
                  fontSize: 14,
                }}>
                  <div>
                    <div style={{ color: '#1a1a1a', marginBottom: 2 }}>{item.productName}</div>
                    <div style={{ fontSize: 12, color: '#aaa', fontFamily: "'JetBrains Mono', monospace" }}>
                      qty: {item.quantity} × {fmt(item.unitPrice)}
                    </div>
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", color: '#1a1a1a' }}>
                    {fmt(item.subtotal)}
                  </div>
                </div>
              ))}
            </div>

            {/* Delivery & payment */}
            <div>
              <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: '#c8860a', letterSpacing: '0.1em', marginBottom: 14 }}>
                DELIVERY
              </div>
              <p style={{ fontSize: 14, color: '#555', lineHeight: 1.6, marginBottom: 20 }}>
                {order.shippingAddress || 'No address provided'}
              </p>

              {order.payment && (
                <>
                  <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: '#c8860a', letterSpacing: '0.1em', marginBottom: 10 }}>
                    PAYMENT
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Badge label={order.payment.provider} />
                    <Badge label={order.payment.status} />
                  </div>
                  {order.payment.status === 'PENDING' && order.payment.authorizationUrl && (
                    <a href={order.payment.authorizationUrl} target="_blank" rel="noopener noreferrer"
                      style={{ display: 'block', marginTop: 12 }}>
                      <Btn variant="amber" size="sm">Complete Payment →</Btn>
                    </a>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Totals */}
          <div style={{
            marginTop: 24, padding: '16px 20px',
            background: '#f5f0e8', borderRadius: 12,
            display: 'flex', gap: 32, fontSize: 13,
          }}>
            {[
              ['Subtotal', fmt(order.subtotal)],
              ['Shipping', order.shippingFee === 0 ? 'Free' : fmt(order.shippingFee)],
              ['VAT',      fmt(order.tax)],
              ['Total',    fmt(order.total)],
            ].map(([l, v]) => (
              <div key={l}>
                <div style={{ color: '#aaa', marginBottom: 3 }}>{l}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", color: '#1a1a1a', fontWeight: l === 'Total' ? 600 : 400 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  const { isAuth } = useAuth();
  const navigate   = useNavigate();
  const [orders,   setOrders]   = useState([]);
  const [meta,     setMeta]     = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [page,     setPage]     = useState(0);

  useEffect(() => {
    if (!isAuth) { navigate('/login', { state: { from: '/orders' } }); return; }
    setLoading(true);
    ordersApi.myOrders({ page, size: 8 })
      .then(res => {
        const data = res?.data ?? res;
        setOrders(data.content ?? []);
        setMeta({ totalPages: data.totalPages, totalElements: data.totalElements });
      })
      .finally(() => setLoading(false));
  }, [isAuth, page, navigate]);

  return (
    <Page style={{ background: '#f5f0e8', minHeight: '100vh', paddingBottom: 80 }}>
      <div className="container" style={{ padding: '40px 24px' }}>
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: '#c8860a', letterSpacing: '0.14em', marginBottom: 8 }}>
            MY ACCOUNT
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 600 }}>Orders</h1>
          {meta && (
            <p style={{ color: '#888', fontSize: 14, marginTop: 6 }}>
              {meta.totalElements} order{meta.totalElements !== 1 ? 's' : ''} total
            </p>
          )}
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
            <Spinner size={36} />
          </div>
        ) : orders.length === 0 ? (
          <EmptyState
            icon="📦"
            title="No orders yet"
            subtitle="Start shopping and your orders will appear here."
            action={<Link to="/shop"><Btn variant="primary" size="lg">Browse Products →</Btn></Link>}
          />
        ) : (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {orders.map(order => <OrderCard key={order.id} order={order} />)}
            </div>
            <Pagination page={page} totalPages={meta?.totalPages} onPage={setPage} />
          </>
        )}
      </div>
    </Page>
  );
}
