'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/superbase';

export default function DashboardPage() {
  const [stats, setStats] = useState({ total: 0, redirected: 0, intercepted: 0 });

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('feedback_events').select('action_taken');
      if (data) {
        const total = data.length;
        const redirected = data.filter((d) => d.action_taken === 'redirected').length;
        const intercepted = data.filter((d) => d.action_taken === 'intercepted').length;
        setStats({ total, redirected, intercepted });
      }
    }
    load();
  }, []);

  return (
    <div>
      <p className="page-eyebrow">Sunrise Multispecialty Clinic</p>
      <p className="page-title">Reputation Overview</p>

      <div className="card" style={{ padding: '30px 20px', textAlign: 'center', marginTop: '20px' }}>
        <div style={{ fontSize: '34px', fontWeight: 500 }}>4.6</div>
        <p style={{ fontSize: '9px', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '10px' }}>
          Google Rating · Live
        </p>
      </div>

      <div className="card">
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--hairline)', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Total scans</span>
          <span>{stats.total}</span>
        </div>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--hairline)', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Sent to Google</span>
          <span style={{ color: 'var(--emerald)' }}>{stats.redirected}</span>
        </div>
        <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Intercepted &amp; resolved</span>
          <span style={{ color: 'var(--garnet)' }}>{stats.intercepted}</span>
        </div>
      </div>
    </div>
  );
}