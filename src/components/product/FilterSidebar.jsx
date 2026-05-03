import { useEffect, useState } from 'react';
import { productsApi } from '../../lib/api';
import { Spinner } from '../ui/index.jsx';

export default function FilterSidebar({ filters, onChange }) {
  const [categories, setCategories] = useState([]);
  const [brands,     setBrands]     = useState([]);
  const [loading,    setLoading]    = useState(true);

  useEffect(() => {
    Promise.all([productsApi.categories(), productsApi.brands()])
      .then(([cats, brnds]) => {
        setCategories((cats?.data ?? cats) || []);
        setBrands((brnds?.data ?? brnds) || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const set = (key, val) => onChange({ ...filters, [key]: val, page: 0 });

  const labelStyle = {
    fontSize: 10, fontFamily: "'JetBrains Mono', monospace",
    color: '#c8860a', letterSpacing: '0.14em',
    textTransform: 'uppercase', marginBottom: 14,
    display: 'block', fontWeight: 500,
  };

  const chipBase = {
    padding: '7px 14px', borderRadius: 24, fontSize: 13,
    cursor: 'pointer', transition: 'all 0.18s', border: '1px solid',
    fontFamily: "'Outfit', sans-serif", fontWeight: 400,
  };

  const chip = (active) => active
    ? { ...chipBase, background: '#1a1a1a', color: '#f5f0e8', borderColor: '#1a1a1a' }
    : { ...chipBase, background: 'transparent', color: '#444', borderColor: '#d4c4a8' };

  return (
    <aside style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 22, fontWeight: 600, marginBottom: 24,
        }}>Filters</h2>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
            <Spinner size={24} />
          </div>
        ) : (
          <>
            {/* Category */}
            <div style={{ marginBottom: 28 }}>
              <span style={labelStyle}>Category</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button
                  onClick={() => set('categoryId', undefined)}
                  style={chip(!filters.categoryId)}
                >All Categories</button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => set('categoryId', cat.id)}
                    style={chip(filters.categoryId === cat.id)}
                  >{cat.name}</button>
                ))}
              </div>
            </div>

            {/* Brand */}
            <div style={{ marginBottom: 28 }}>
              <span style={labelStyle}>Brand</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <button
                  onClick={() => set('brandId', undefined)}
                  style={chip(!filters.brandId)}
                >All</button>
                {brands.map(b => (
                  <button
                    key={b.id}
                    onClick={() => set('brandId', b.id)}
                    style={chip(filters.brandId === b.id)}
                  >{b.name}</button>
                ))}
              </div>
            </div>

            {/* Price range */}
            <div style={{ marginBottom: 28 }}>
              <span style={labelStyle}>Price Range</span>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice || ''}
                  onChange={e => set('minPrice', e.target.value || undefined)}
                  style={{
                    flex: 1, padding: '10px 12px',
                    border: '1px solid #d4c4a8', borderRadius: 10,
                    fontSize: 13, fontFamily: "'JetBrains Mono', monospace",
                    color: '#1a1a1a', background: '#fff', outline: 'none',
                  }}
                />
                <span style={{ color: '#bbb', fontSize: 18 }}>–</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice || ''}
                  onChange={e => set('maxPrice', e.target.value || undefined)}
                  style={{
                    flex: 1, padding: '10px 12px',
                    border: '1px solid #d4c4a8', borderRadius: 10,
                    fontSize: 13, fontFamily: "'JetBrains Mono', monospace",
                    color: '#1a1a1a', background: '#fff', outline: 'none',
                  }}
                />
              </div>
            </div>

            {/* In stock toggle */}
            <div style={{ marginBottom: 28 }}>
              <span style={labelStyle}>Availability</span>
              <label style={{
                display: 'flex', alignItems: 'center', gap: 10,
                cursor: 'pointer', fontSize: 14, color: '#444',
              }}>
                <input
                  type="checkbox"
                  checked={filters.inStock === true}
                  onChange={e => set('inStock', e.target.checked ? true : undefined)}
                  style={{ accentColor: '#c8860a', width: 16, height: 16 }}
                />
                In stock only
              </label>
            </div>

            {/* Sort */}
            <div>
              <span style={labelStyle}>Sort by</span>
              <select
                value={filters.sortBy || 'createdAt'}
                onChange={e => set('sortBy', e.target.value)}
                style={{
                  width: '100%', padding: '10px 14px',
                  border: '1px solid #d4c4a8', borderRadius: 10,
                  fontSize: 13, color: '#1a1a1a', background: '#fff',
                  fontFamily: "'Outfit', sans-serif", cursor: 'pointer', outline: 'none',
                }}
              >
                <option value="createdAt">Newest</option>
                <option value="price">Price: Low to High</option>
                <option value="price,desc">Price: High to Low</option>
                <option value="averageRating">Top Rated</option>
              </select>
            </div>

            {/* Clear */}
            {Object.keys(filters).some(k => filters[k] !== undefined && k !== 'page' && k !== 'size') && (
              <button
                onClick={() => onChange({ page: 0, size: 16 })}
                style={{
                  marginTop: 20, width: '100%', padding: '10px',
                  border: '1px solid #d4c4a8', borderRadius: 10,
                  fontSize: 13, color: '#888', background: 'transparent',
                  cursor: 'pointer', fontFamily: "'Outfit', sans-serif",
                }}
              >
                Clear all filters
              </button>
            )}
          </>
        )}
      </div>
    </aside>
  );
}
