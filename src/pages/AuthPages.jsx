import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Btn, Input, Page, Toast } from '../components/ui/index.jsx';

// ── Login ─────────────────────────────────────────────────────────────────────
export function LoginPage() {
  const { login, loading } = useAuth();
  const navigate            = useNavigate();
  const location            = useLocation();
  const from                = location.state?.from || '/';

  const [form, setForm]   = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const setF = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await login(form.email, form.password);
    if (res.ok) {
      navigate(from, { replace: true });
    } else {
      setError(res.error);
    }
  };

  return (
    <Page style={{
      background: '#f5f0e8', minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 24px',
    }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <Link to="/" style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 32, fontWeight: 700, color: '#1a1a1a',
          }}>VOLT<span style={{ color: '#c8860a' }}>.</span></Link>
        </div>

        <div style={{
          background: '#fff', borderRadius: 24, padding: '44px 40px',
          border: '1px solid #ede7d9', boxShadow: '0 8px 40px rgba(0,0,0,0.06)',
          animation: 'fadeUp 0.4s ease',
        }}>
          <div style={{ marginBottom: 36 }}>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, fontWeight: 600, marginBottom: 8 }}>
              Welcome back
            </h1>
            <p style={{ color: '#888', fontSize: 14 }}>Sign in to your VOLT account</p>
          </div>

          {error && (
            <div style={{
              background: '#fee2e2', border: '1px solid #fca5a5',
              borderRadius: 10, padding: '12px 16px', marginBottom: 24,
              fontSize: 14, color: '#991b1b',
            }}>{error}</div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Input label="Email address" type="email" value={form.email} onChange={setF('email')}
              placeholder="you@example.com" required />
            <Input label="Password" type="password" value={form.password} onChange={setF('password')}
              placeholder="••••••••" required />

            <div style={{ textAlign: 'right', marginTop: -10 }}>
              <Link to="/forgot-password" style={{ fontSize: 13, color: '#c8860a' }}>
                Forgot password?
              </Link>
            </div>

            <Btn type="submit" variant="primary" size="lg" loading={loading} style={{ width: '100%' }}>
              Sign In
            </Btn>
          </form>

          <div style={{ textAlign: 'center', marginTop: 28, fontSize: 14, color: '#888' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#1a1a1a', fontWeight: 600 }}>Create one →</Link>
          </div>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onDone={() => setToast(null)} />}
    </Page>
  );
}

// ── Register ──────────────────────────────────────────────────────────────────
export function RegisterPage() {
  const { register } = useAuth();
  const navigate      = useNavigate();

  const [form, setForm]       = useState({ firstName: '', lastName: '', email: '', password: '', phoneNumber: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const setF = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 8) { setError('Password must be at least 8 characters'); return; }
    setError(''); setLoading(true);
    const res = await register(form);
    setLoading(false);
    if (res.ok) { setSuccess(true); }
    else { setError(res.error); }
  };

  if (success) return (
    <Page style={{
      background: '#f5f0e8', minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div style={{ textAlign: 'center', maxWidth: 440 }}>
        <div style={{ fontSize: 64, marginBottom: 24 }}>📧</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, marginBottom: 16 }}>
          Check your inbox
        </h1>
        <p style={{ color: '#888', fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
          We've sent a verification email to <strong>{form.email}</strong>.
          Click the link in the email to activate your account.
        </p>
        <Link to="/login"><Btn variant="primary" size="lg">Go to Sign In</Btn></Link>
      </div>
    </Page>
  );

  return (
    <Page style={{
      background: '#f5f0e8', minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 24px',
    }}>
      <div style={{ width: '100%', maxWidth: 480 }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <Link to="/" style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700, color: '#1a1a1a' }}>
            VOLT<span style={{ color: '#c8860a' }}>.</span>
          </Link>
        </div>

        <div style={{
          background: '#fff', borderRadius: 24, padding: '44px 40px',
          border: '1px solid #ede7d9', boxShadow: '0 8px 40px rgba(0,0,0,0.06)',
          animation: 'fadeUp 0.4s ease',
        }}>
          <div style={{ marginBottom: 36 }}>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, fontWeight: 600, marginBottom: 8 }}>
              Create account
            </h1>
            <p style={{ color: '#888', fontSize: 14 }}>Join VOLT for exclusive deals</p>
          </div>

          {error && (
            <div style={{
              background: '#fee2e2', border: '1px solid #fca5a5',
              borderRadius: 10, padding: '12px 16px', marginBottom: 24,
              fontSize: 14, color: '#991b1b',
            }}>{error}</div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <Input label="First Name" value={form.firstName} onChange={setF('firstName')} placeholder="Emeka" required />
              <Input label="Last Name" value={form.lastName} onChange={setF('lastName')} placeholder="Okafor" required />
            </div>
            <Input label="Email address" type="email" value={form.email} onChange={setF('email')} placeholder="you@example.com" required />
            <Input label="Phone Number" type="tel" value={form.phoneNumber} onChange={setF('phoneNumber')} placeholder="08012345678" />
            <Input label="Password (min. 8 chars)" type="password" value={form.password} onChange={setF('password')} placeholder="••••••••" required />

            <p style={{ fontSize: 12, color: '#aaa', lineHeight: 1.5 }}>
              By creating an account you agree to our terms of service and privacy policy.
            </p>

            <Btn type="submit" variant="primary" size="lg" loading={loading} style={{ width: '100%' }}>
              Create Account →
            </Btn>
          </form>

          <div style={{ textAlign: 'center', marginTop: 28, fontSize: 14, color: '#888' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#1a1a1a', fontWeight: 600 }}>Sign in →</Link>
          </div>
        </div>
      </div>
    </Page>
  );
}
