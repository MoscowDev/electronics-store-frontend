import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Price, Stars, Badge, Btn } from '../ui/index.jsx';

export default function ProductCard({ product, delay = 0 }) {
  const { addItem } = useCart();
  const [adding, setAdding] = useState(false);
  const [added, setAdded]   = useState(false);
  const [hovered, setHovered] = useState(false);

  const imageUrl = product.imageUrls?.[0] || product.images?.[0]?.imageUrl || null;

  const inv = product.inventory || {};
  const inStock  = inv.inStock ?? true;
  const lowStock = inv.lowStock ?? false;
  const available = inv.available ?? 0;

  const handleAdd = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    const res = await addItem(product.id, 1);
    setAdding(false);
    if (res?.ok !== false) { setAdded(true); setTimeout(() => setAdded(false), 2000); }
  };

  const stockStatus = !inStock ? 'Out of Stock' : lowStock ? 'Low Stock' : 'In Stock';
  const stockKey    = !inStock ? 'outofstock' : lowStock ? 'lowstock' : 'instock';

  return (
    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
      <article
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: '#fff',
          borderRadius: 16,
          overflow: 'hidden',
          border: '1px solid #ede7d9',
          transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
          transform: hovered ? 'translateY(-4px)' : 'none',
          boxShadow: hovered ? '0 12px 40px rgba(0,0,0,0.12)' : '0 2px 8px rgba(0,0,0,0.05)',
          animation: 'fadeUp 0.5s ease both',
          animationDelay: `${delay}s`,
          cursor: 'pointer',
        }}
      >
        {/* Image */}
        <div style={{
          aspectRatio: '4/3', background: '#f5f0e8',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative', overflow: 'hidden',
        }}>
          {imageUrl ? (
            <img src={imageUrl} alt={product.name} style={{
              width: '100%', height: '100%', objectFit: 'cover',
              transition: 'transform 0.4s ease',
              transform: hovered ? 'scale(1.05)' : 'scale(1)',
            }} />
          ) : (
            <div style={{ fontSize: 48, opacity: 0.15 }}>⚡</div>
          )}

          {/* Overlay badges */}
          <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {product.featured && (
              <span style={{
                background: '#c8860a', color: '#fff',
                fontSize: 9, fontWeight: 700, padding: '3px 8px',
                borderRadius: 6, fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.1em',
              }}>FEATURED</span>
            )}
            {product.discountPrice && (
              <span style={{
                background: '#1a7a4a', color: '#fff',
                fontSize: 9, fontWeight: 700, padding: '3px 8px',
                borderRadius: 6, fontFamily: "'JetBrains Mono', monospace",
              }}>
                {Math.round((1 - product.discountPrice / product.price) * 100)}% OFF
              </span>
            )}
          </div>

          {/* Quick add button */}
          <div style={{
            position: 'absolute', bottom: 12, right: 12,
            opacity: hovered && inStock ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(8px)',
            transition: 'all 0.25s ease',
          }}>
            <button
              onClick={handleAdd}
              disabled={adding || !inStock}
              style={{
                background: added ? '#1a7a4a' : '#1a1a1a',
                color: '#f5f0e8', border: 'none',
                borderRadius: 10, padding: '9px 16px',
                fontSize: 12, fontWeight: 500, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 6,
                fontFamily: "'Outfit', sans-serif",
                transition: 'background 0.2s',
              }}
            >
              {added ? '✓ Added' : adding ? '…' : '+ Add to Cart'}
            </button>
          </div>
        </div>

        {/* Info */}
        <div style={{ padding: '16px 18px 18px' }}>
          {product.brand && (
            <div style={{
              fontSize: 11, color: '#c8860a', fontWeight: 500, marginBottom: 4,
              fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.06em',
            }}>{product.brand.name || product.brand}</div>
          )}

          <h3 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 16, fontWeight: 600, color: '#1a1a1a',
            marginBottom: 8, lineHeight: 1.3,
            display: '-webkit-box', WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>{product.name}</h3>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <Price
              price={product.price}
              discountPrice={product.discountPrice}
              size="sm"
            />
            {product.averageRating > 0 && (
              <Stars rating={product.averageRating} count={product.reviewCount} />
            )}
          </div>

          <Badge label={stockStatus} />
        </div>
      </article>
    </Link>
  );
}
