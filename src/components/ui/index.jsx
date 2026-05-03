import { useEffect, useState } from 'react';

/* ── Helpers ─────────────────────────────────────────────────────────────── */
export const fmt = (n) =>
  `₦${Number(n || 0).toLocaleString('en-NG', { minimumFractionDigits: 0 })}`;

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

export const slug = (s = '') =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/* ── Button ─────────────────────────────────────────────────────────────── */
export function Btn({ children, variant = 'primary', size = 'md', loading, disabled, onClick, type = 'button', style = {} }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    gap: 8, fontFamily: "'Outfit', sans-serif", fontWeight: 500,
    border: '1px solid transparent', borderRadius: 10,
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s',
    opacity: disabled ? 0.55 : 1,
    whiteSpace: 'nowrap',
  };
  const sizes = {
    sm: { padding: '7px 16px', fontSize: 13 },
    md: { padding: '11px 24px', fontSize: 14 },
    lg: { padding: '14px 32px', fontSize: 15 },
    xl: { padding: '17px 40px', fontSize: 16 },
  };
  const variants = {
    primary:   { background: '#1a1a1a', color: '#f5f0e8', borderColor: '#1a1a1a' },
    secondary: { background: 'transparent', color: '#1a1a1a', borderColor: '#1a1a1a' },
    amber:     { background: '#c8860a', color: '#fff', borderColor: '#c8860a' },
    ghost:     { background: 'transparent', color: '#888', borderColor: 'transparent' },
    danger:    { background: '#c0392b', color: '#fff', borderColor: '#c0392b' },
    cream:     { background: '#f5f0e8', color: '#1a1a1a', borderColor: '#d4c4a8' },
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading}
      style={{ ...base, ...sizes[size], ...variants[variant], ...style }}>
      {loading && <Spinner size={16} color="currentColor" />}
      {children}
    </button>
  );
}

/* ── Input ──────────────────────────────────────────────────────────────── */
export function Input({ label, error, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && (
        <label style={{ fontSize: 12, fontWeight: 500, color: '#444', letterSpacing: '0.03em' }}>
          {label}
        </label>
      )}
      <input
        {...props}
        style={{
          width: '100%', padding: '12px 16px',
          background: '#fff', border: `1px solid ${error ? '#c0392b' : '#d4c4a8'}`,
          borderRadius: 10, fontSize: 14, color: '#1a1a1a', outline: 'none',
          fontFamily: "'Outfit', sans-serif",
          transition: 'border-color 0.2s',
          ...props.style,
        }}
      />
      {error && <span style={{ fontSize: 12, color: '#c0392b' }}>{error}</span>}
    </div>
  );
}

/* ── Select ─────────────────────────────────────────────────────────────── */
export function Select({ label, options, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: '#444' }}>{label}</label>}
      <select {...props} style={{
        width: '100%', padding: '11px 16px',
        background: '#fff', border: '1px solid #d4c4a8',
        borderRadius: 10, fontSize: 14, color: '#1a1a1a',
        fontFamily: "'Outfit', sans-serif", cursor: 'pointer', outline: 'none',
        ...props.style,
      }}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

/* ── Spinner ─────────────────────────────────────────────────────────────── */
export function Spinner({ size = 24, color = '#c8860a' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      style={{ animation: 'spin 0.8s linear infinite', flexShrink: 0 }} fill="none">
      <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" strokeOpacity="0.2" />
      <path d="M12 2a10 10 0 0110 10" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/* ── Badge ───────────────────────────────────────────────────────────────── */
const BADGE_STYLES = {
  pending:   { bg: '#fef3cd', color: '#856404', border: '#ffc10740' },
  paid:      { bg: '#d1fae5', color: '#065f46', border: '#10b98140' },
  shipped:   { bg: '#dbeafe', color: '#1e40af', border: '#3b82f640' },
  delivered: { bg: '#d1fae5', color: '#065f46', border: '#10b98140' },
  cancelled: { bg: '#fee2e2', color: '#991b1b', border: '#ef444440' },
  refunded:  { bg: '#ede9fe', color: '#5b21b6', border: '#8b5cf640' },
  instock:   { bg: '#d1fae5', color: '#065f46', border: '#10b98140' },
  lowstock:  { bg: '#fef3cd', color: '#856404', border: '#ffc10740' },
  outofstock:{ bg: '#fee2e2', color: '#991b1b', border: '#ef444440' },
};

export function Badge({ label }) {
  const key = label?.toLowerCase().replace(/\s/g, '');
  const s = BADGE_STYLES[key] || { bg: '#f3f4f6', color: '#374151', border: '#d1d5db' };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      padding: '3px 10px', borderRadius: 20,
      fontSize: 11, fontWeight: 600, letterSpacing: '0.04em',
      textTransform: 'uppercase', whiteSpace: 'nowrap',
      fontFamily: "'JetBrains Mono', monospace",
    }}>{label}</span>
  );
}

/* ── Modal ───────────────────────────────────────────────────────────────── */
export function Modal({ open, onClose, children, title, width = 520 }) {
  useEffect(() => {
    if (!open) return;
    const h = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(26,26,26,0.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 2000, backdropFilter: 'blur(4px)', padding: 24,
    }} onClick={onClose}>
      <div style={{
        background: '#f5f0e8', borderRadius: 20, padding: '32px 28px',
        width, maxWidth: '100%', maxHeight: '90vh', overflowY: 'auto',
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
        animation: 'fadeUp 0.25s cubic-bezier(0.4,0,0.2,1)',
      }} onClick={e => e.stopPropagation()}>
        {title && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600 }}>{title}</h2>
            <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: '#888', lineHeight: 1 }}>×</button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

/* ── Toast ───────────────────────────────────────────────────────────────── */
export function Toast({ message, type = 'info', onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 3200); return () => clearTimeout(t); }, [onDone]);
  const colors = { success: '#1a7a4a', error: '#c0392b', info: '#c8860a', warning: '#856404' };
  return (
    <div style={{
      position: 'fixed', bottom: 28, right: 28,
      background: '#1a1a1a', color: '#f5f0e8',
      padding: '14px 20px', borderRadius: 12,
      fontSize: 14, fontFamily: "'Outfit', sans-serif",
      display: 'flex', alignItems: 'center', gap: 10,
      boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
      animation: 'fadeUp 0.3s ease',
      zIndex: 9999, maxWidth: 360,
      borderLeft: `4px solid ${colors[type]}`,
    }}>
      <span>{message}</span>
      <button onClick={onDone} style={{ color: '#888', background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>×</button>
    </div>
  );
}

/* ── Star rating ─────────────────────────────────────────────────────────── */
export function Stars({ rating = 0, count }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24"
          fill={i <= Math.round(rating) ? '#c8860a' : 'none'}
          stroke={i <= Math.round(rating) ? '#c8860a' : '#d4c4a8'} strokeWidth="1.5">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
      {count !== undefined && (
        <span style={{ fontSize: 12, color: '#888', fontFamily: "'JetBrains Mono', monospace" }}>
          ({count})
        </span>
      )}
    </div>
  );
}

/* ── Skeleton ─────────────────────────────────────────────────────────────── */
export function Skeleton({ width = '100%', height = 20, radius = 8 }) {
  return (
    <div className="skeleton" style={{ width, height, borderRadius: radius }} />
  );
}

/* ── Page wrapper with fade-up animation ─────────────────────────────────── */
export function Page({ children, style = {} }) {
  return (
    <div style={{ minHeight: '60vh', animation: 'fadeUp 0.4s ease both', ...style }}>
      {children}
    </div>
  );
}

/* ── Section heading ─────────────────────────────────────────────────────── */
export function SectionHeading({ title, subtitle, align = 'left', children }) {
  return (
    <div style={{ textAlign: align, marginBottom: 48 }}>
      {subtitle && (
        <div style={{
          fontSize: 11, fontFamily: "'JetBrains Mono', monospace",
          color: '#c8860a', letterSpacing: '0.14em',
          textTransform: 'uppercase', marginBottom: 10,
        }}>{subtitle}</div>
      )}
      <h2 style={{
        fontFamily: "'Playfair Display', serif", fontSize: 'clamp(28px, 4vw, 42px)',
        fontWeight: 600, color: '#1a1a1a', lineHeight: 1.15,
      }}>{title}</h2>
      {children}
    </div>
  );
}

/* ── Empty state ─────────────────────────────────────────────────────────── */
export function EmptyState({ icon, title, subtitle, action }) {
  return (
    <div style={{
      padding: '80px 24px', textAlign: 'center',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
    }}>
      {icon && <div style={{ fontSize: 56, opacity: 0.3 }}>{icon}</div>}
      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 600 }}>{title}</h3>
      {subtitle && <p style={{ color: '#888', maxWidth: 360, lineHeight: 1.6 }}>{subtitle}</p>}
      {action}
    </div>
  );
}

/* ── Price display ───────────────────────────────────────────────────────── */
export function Price({ price, discountPrice, size = 'md' }) {
  const sizes = { sm: 15, md: 20, lg: 26, xl: 34 };
  const fs = sizes[size] || 20;
  const effective = discountPrice ?? price;
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: fs, fontWeight: 500, color: '#1a1a1a',
      }}>{fmt(effective)}</span>
      {discountPrice && (
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: fs * 0.75, color: '#aaa', textDecoration: 'line-through',
        }}>{fmt(price)}</span>
      )}
    </div>
  );
}
