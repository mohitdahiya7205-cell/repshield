'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/superbase';

export default function FeedPage() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from('feedback_events')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);
      if (data) setEntries(data);
    }
    load();
  }, []);

  return (
    <div>
      <p className="page-eyebrow">Real-time</p>
      <p className="page-title">Live Feed</p>
      <div className="card" style={{ marginTop: '18px' }}>
        {entries.length === 0 && (
          <p style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '13px' }}>No feedback yet.</p>
        )}
        {entries.map((entry, i) => (
          <div key={entry.id} style={{ display: 'flex', gap: '11px', alignItems: 'flex-start', padding: '13px 16px', borderBottom: i < entries.length - 1 ? '1px solid var(--hairline)' : 'none' }}>
            <div style={{ width: '22px', height: '22px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', flexShrink: 0, background: entry.action_taken === 'intercepted' ? 'rgba(168,72,61,0.15)' : 'rgba(46,158,115,0.15)', color: entry.action_taken === 'intercepted' ? 'var(--garnet)' : 'var(--emerald)' }}>
              {entry.action_taken === 'intercepted' ? '!' : '✓'}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '13px' }}>
                {'★'.repeat(entry.rating)}
                {entry.category ? ' · ' + entry.category : ''}
              </p>
              {entry.comment && <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>"{entry.comment}"</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}