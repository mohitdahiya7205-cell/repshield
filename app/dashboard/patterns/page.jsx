'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/superbase';

export default function PatternsPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('feedback_events').select('category').not('category', 'is', null);
      if (data) {
        const counts = {};
        data.forEach((row) => {
          counts[row.category] = (counts[row.category] || 0) + 1;
        });
        const max = Math.max(...Object.values(counts), 1);
        const colors = ['var(--garnet)', 'var(--gold)', 'var(--text-muted)'];
        const list = Object.entries(counts)
          .sort((a, b) => b[1] - a[1])
          .map(([name, count], i) => ({
            name,
            count,
            percent: Math.round((count / max) * 100),
            color: colors[i] || 'var(--text-muted)',
          }));
        setCategories(list);
      }
    }
    load();
  }, []);

  return (
    <div>
      <p className="page-eyebrow">Diagnostic</p>
      <p className="page-title">Pattern Watch</p>

      <div className="card" style={{ marginTop: '18px' }}>
        {categories.length === 0 && (
          <p style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '13px' }}>No complaints logged yet.</p>
        )}
        {categories.map((cat, i) => (
          <div key={i} style={{ padding: '11px 16px', borderBottom: i < categories.length - 1 ? '1px solid var(--hairline)' : 'none' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <span>{cat.name}</span>
              <span style={{ color: cat.color }}>{cat.count}</span>
            </div>
            <div style={{ height: '4px', background: 'var(--panel-raised)', borderRadius: '2px', marginTop: '6px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: cat.percent + '%', background: cat.color, borderRadius: '2px' }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}