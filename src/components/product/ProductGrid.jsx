import ProductCard from './ProductCard';
import { Skeleton } from '../ui/index.jsx';

function ProductSkeleton() {
  return (
    <div style={{
      background: '#fff', borderRadius: 16,
      border: '1px solid #ede7d9', overflow: 'hidden',
    }}>
      <div style={{ aspectRatio: '4/3' }} className="skeleton" />
      <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Skeleton width={80} height={12} />
        <Skeleton width="90%" height={18} />
        <Skeleton width="60%" height={18} />
        <Skeleton width={100} height={14} />
        <Skeleton width={60} height={22} />
      </div>
    </div>
  );
}

export default function ProductGrid({ products, loading, columns = 4 }) {
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap: 24,
  };

  if (loading) {
    return (
      <div style={gridStyle}>
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (!products?.length) return null;

  return (
    <div style={gridStyle}>
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} delay={i * 0.04} />
      ))}
    </div>
  );
}
