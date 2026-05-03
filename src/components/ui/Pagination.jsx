export default function Pagination({ page, totalPages, onPage }) {
  if (!totalPages || totalPages <= 1) return null;

  const pages = [];
  const start = Math.max(0, page - 2);
  const end   = Math.min(totalPages - 1, page + 2);

  for (let i = start; i <= end; i++) pages.push(i);

  const btnBase = {
    width: 38, height: 38, borderRadius: 10,
    fontSize: 14, cursor: 'pointer', border: '1px solid',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: "'JetBrains Mono', monospace", transition: 'all 0.18s',
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: 48 }}>
      <button
        onClick={() => onPage(page - 1)}
        disabled={page === 0}
        style={{
          ...btnBase,
          background: 'transparent',
          borderColor: page === 0 ? '#ede7d9' : '#d4c4a8',
          color: page === 0 ? '#bbb' : '#444',
          cursor: page === 0 ? 'not-allowed' : 'pointer',
        }}
      >‹</button>

      {start > 0 && (
        <>
          <button onClick={() => onPage(0)} style={{ ...btnBase, background: 'transparent', borderColor: '#d4c4a8', color: '#444' }}>1</button>
          {start > 1 && <span style={{ color: '#bbb', padding: '0 4px' }}>…</span>}
        </>
      )}

      {pages.map(p => (
        <button
          key={p}
          onClick={() => onPage(p)}
          style={{
            ...btnBase,
            background: p === page ? '#1a1a1a' : 'transparent',
            borderColor: p === page ? '#1a1a1a' : '#d4c4a8',
            color: p === page ? '#f5f0e8' : '#444',
          }}
        >{p + 1}</button>
      ))}

      {end < totalPages - 1 && (
        <>
          {end < totalPages - 2 && <span style={{ color: '#bbb', padding: '0 4px' }}>…</span>}
          <button onClick={() => onPage(totalPages - 1)} style={{ ...btnBase, background: 'transparent', borderColor: '#d4c4a8', color: '#444' }}>{totalPages}</button>
        </>
      )}

      <button
        onClick={() => onPage(page + 1)}
        disabled={page >= totalPages - 1}
        style={{
          ...btnBase,
          background: 'transparent',
          borderColor: page >= totalPages - 1 ? '#ede7d9' : '#d4c4a8',
          color: page >= totalPages - 1 ? '#bbb' : '#444',
          cursor: page >= totalPages - 1 ? 'not-allowed' : 'pointer',
        }}
      >›</button>
    </div>
  );
}
