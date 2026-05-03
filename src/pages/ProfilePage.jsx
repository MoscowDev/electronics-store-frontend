import { useState } from 'react';
import { useNavigate, useLocation, Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../lib/api';
import { Btn, Page, Toast } from '../components/ui/index.jsx';

export default function ProfilePage() {
  const { user, logout, isAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState('account');
  const [toast, setToast]         = useState(null);

  if (!isAuth) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const tabs = [
    { id: 'account',  label: 'Account Info' },
    { id: 'security', label: 'Security' },
  ];

  return (
    <Page style={{ background: '#f5f0e8', minHeight: '100vh', paddingBottom: 80 }}>
      <div className="container" style={{ padding: '40px 24px' }}>

        {/* Header */}
        <div style={{ marginBottom: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: '#c8860a', letterSpacing: '0.14em', marginBottom: 8 }}>MY ACCOUNT</div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 600 }}>Profile</h1>
          </div>
          <Btn variant="secondary" onClick={handleLogout}>Sign Out</Btn>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 48, alignItems: 'start' }}>

          {/* Sidebar */}
          <div>
            {/* Avatar card */}
            <div style={{
              background: '#1a1a1a', borderRadius: 20, padding: '32px 24px',
              textAlign: 'center', marginBottom: 16, color: '#f5f0e8',
            }}>
              <div style={{
                width: 72, height: 72, borderRadius: '50%',
                background: '#c8860a', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700,
                margin: '0 auto 16px',
              }}>
                {(user?.firstName || 'U').charAt(0).toUpperCase()}
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600, marginBottom: 4 }}>
                {user?.firstName} {user?.lastName}
              </div>
              <div style={{ fontSize: 13, color: '#555', fontFamily: "'JetBrains Mono', monospace" }}>
                {user?.email}
              </div>
              {user?.roles?.includes('ADMIN') && (
                <div style={{
                  marginTop: 12, display: 'inline-block',
                  background: '#c8860a', color: '#fff',
                  padding: '3px 12px', borderRadius: 20, fontSize: 10,
                  fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.1em',
                }}>ADMIN</div>
              )}
            </div>

            {/* Nav links */}
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {tabs.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                  width: '100%', textAlign: 'left', padding: '12px 16px',
                  borderRadius: 10, border: 'none',
                  background: activeTab === tab.id ? '#fff' : 'transparent',
                  color: activeTab === tab.id ? '#1a1a1a' : '#888',
                  fontFamily: "'Outfit', sans-serif", fontSize: 14,
                  fontWeight: activeTab === tab.id ? 500 : 400,
                  cursor: 'pointer', transition: 'all 0.2s',
                }}>
                  {tab.label}
                </button>
              ))}
              <Link to="/orders" style={{
                display: 'block', padding: '12px 16px', borderRadius: 10,
                color: '#888', fontSize: 14, fontFamily: "'Outfit', sans-serif",
              }}>
                My Orders ↗
              </Link>
            </nav>
          </div>

          {/* Main content */}
          <div style={{ background: '#fff', borderRadius: 20, padding: '36px 32px', border: '1px solid #ede7d9', animation: 'fadeUp 0.4s ease' }}>

            {/* Account info */}
            {activeTab === 'account' && (
              <div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, marginBottom: 32 }}>Account Information</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                  {[
                    ['First Name', user?.firstName],
                    ['Last Name',  user?.lastName],
                    ['Email',      user?.email],
                    ['Phone',      user?.phoneNumber || 'Not provided'],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <div style={{ fontSize: 11, color: '#aaa', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.1em', marginBottom: 6 }}>
                        {label.toUpperCase()}
                      </div>
                      <div style={{ fontSize: 15, color: '#1a1a1a', padding: '12px 0', borderBottom: '1px solid #f5f0e8' }}>
                        {value}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 32, padding: '20px 24px', background: '#f5f0e8', borderRadius: 12 }}>
                  <div style={{ fontSize: 13, color: '#888', lineHeight: 1.6 }}>
                    To update your personal information, please contact our support team.
                  </div>
                </div>

                {/* Account status */}
                <div style={{ marginTop: 28 }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, marginBottom: 16 }}>Account Status</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {[
                      ['Email Verified', user?.enabled !== false, 'Your email address has been verified'],
                      ['Account Active', !user?.locked, 'Your account is in good standing'],
                    ].map(([label, ok, desc]) => (
                      <div key={label} style={{
                        display: 'flex', alignItems: 'center', gap: 16,
                        padding: '14px 18px', borderRadius: 12,
                        background: ok ? '#f0fdf4' : '#fef2f2',
                        border: `1px solid ${ok ? '#bbf7d0' : '#fecaca'}`,
                      }}>
                        <span style={{ fontSize: 20 }}>{ok ? '✅' : '❌'}</span>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 500, color: ok ? '#065f46' : '#991b1b' }}>{label}</div>
                          <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Security */}
            {activeTab === 'security' && (
              <div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, marginBottom: 32 }}>Security</h2>

                <div style={{ marginBottom: 40 }}>
                  <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8 }}>Reset Password</h3>
                  <p style={{ fontSize: 14, color: '#888', marginBottom: 24, lineHeight: 1.6 }}>
                    Request a password reset link sent to your email address.
                  </p>
                  <Btn variant="secondary" onClick={async () => {
                    try {
                      await authApi.forgotPassword(user?.email);
                      setToast({ message: 'Password reset email sent!', type: 'success' });
                    } catch {
                      setToast({ message: 'Failed to send reset email', type: 'error' });
                    }
                  }}>
                    Send Password Reset Email
                  </Btn>
                </div>

                <div style={{ padding: '24px', background: '#fff9f0', border: '1px solid #fde68a', borderRadius: 14 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#92400e', marginBottom: 6 }}>Security Tip</div>
                  <div style={{ fontSize: 13, color: '#b45309', lineHeight: 1.6 }}>
                    Use a strong, unique password. Never share your credentials. We will never ask for your password via email.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onDone={() => setToast(null)} />}
    </Page>
  );
}
