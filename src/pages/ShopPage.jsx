import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsApi } from '../lib/api';
import ProductGrid from '../components/product/ProductGrid';
import FilterSidebar from '../components/product/FilterSidebar';
import Pagination from '../components/ui/Pagination';
import { Page, EmptyState, Btn } from '../components/ui/index.jsx';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts]   = useState([]);
  const [meta,     setMeta]       = useState(null);
  const [loading,  setLoading]    = useState(true);

  // Sync filters with URL params
  const [filters, setFilters] = useState({
    query:      searchParams.get('query')      || undefined,
    categoryId: searchParams.get('categoryId') ? Number(searchParams.get('categoryId')) : undefined,
    brandId:    searchParams.get('brandId')    ? Number(searchParams.get('brandId'))    : undefined,
    minPrice:   searchParams.get('minPrice')   || undefined,
    maxPrice:   searchParams.get('maxPrice')   || undefined,
    featured:   searchParams.get('featured') === 'true' ? true : undefined,
    inStock:    undefined,
    sortBy:     'createdAt',
    page:       0,
    size:       16,
  });

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const rawParams = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== undefined)
      );
      // Split 'price,desc' → sortBy=price&sortDir=desc for the backend
      if (rawParams.sortBy?.includes(',')) {
        const [field, dir] = rawParams.sortBy.split(',');
        rawParams.sortBy  = field;
        rawParams.sortDir = dir;
      }
      const res = await productsApi.list(rawParams);
      const data = res?.data ?? res;
      setProducts(data.content ?? []);
      setMeta({ totalPages: data.totalPages, totalElements: data.totalElements });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // sync URL
    const params = {};
    if (newFilters.query)      params.query      = newFilters.query;
    if (newFilters.categoryId) params.categoryId = newFilters.categoryId;
    if (newFilters.brandId)    params.brandId    = newFilters.brandId;
    if (newFilters.featured)   params.featured   = 'true';
    setSearchParams(params, { replace: true });
  };

  const sortOptions = [
    { value: 'createdAt', label: 'Newest' },
    { value: 'price',     label: 'Price ↑' },
    { value: 'price,desc',label: 'Price ↓' },
    { value: 'averageRating', label: 'Top Rated' },
  ];

  return (
    <Page style={{ background: '#f5f0e8', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ borderBottom: '1px solid #ede7d9', background: '#f5f0e8' }}>
        <div className="container" style={{ padding: '32px 24px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: '#c8860a', letterSpacing: '0.14em', marginBottom: 8 }}>
                CATALOGUE
              </div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 38, fontWeight: 600 }}>
                {filters.query ? `"${filters.query}"` : filters.featured ? 'Featured' : 'All Products'}
              </h1>
              {meta && (
                <p style={{ color: '#888', fontSize: 14, marginTop: 6 }}>
                  {meta.totalElements?.toLocaleString()} products
                </p>
              )}
            </div>

            {/* Sort */}
            <div style={{ display: 'flex', gap: 8 }}>
              {sortOptions.map(s => (
                <button key={s.value}
                  onClick={() => handleFiltersChange({ ...filters, sortBy: s.value, page: 0 })}
                  style={{
                    padding: '8px 16px', borderRadius: 24, fontSize: 13, cursor: 'pointer',
                    border: '1px solid', fontFamily: "'Outfit', sans-serif",
                    background: filters.sortBy === s.value ? '#1a1a1a' : 'transparent',
                    color:      filters.sortBy === s.value ? '#f5f0e8' : '#444',
                    borderColor: filters.sortBy === s.value ? '#1a1a1a' : '#d4c4a8',
                    transition: 'all 0.18s',
                  }}>{s.label}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container" style={{ padding: '40px 24px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 48 }}>
          <FilterSidebar filters={filters} onChange={handleFiltersChange} />

          <main>
            {!loading && products.length === 0 ? (
              <EmptyState
                icon="🔍"
                title="No products found"
                subtitle="Try adjusting your filters or search terms."
                action={
                  <Btn variant="secondary" onClick={() => handleFiltersChange({ page: 0, size: 16 })}>
                    Clear Filters
                  </Btn>
                }
              />
            ) : (
              <>
                <ProductGrid products={products} loading={loading} columns={3} />
                <Pagination
                  page={filters.page}
                  totalPages={meta?.totalPages}
                  onPage={p => handleFiltersChange({ ...filters, page: p })}
                />
              </>
            )}
          </main>
        </div>
      </div>
    </Page>
  );
}
