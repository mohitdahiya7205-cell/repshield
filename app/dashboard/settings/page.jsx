'use client';
import { useState, useEffect } from 'react';
import { supabase } from '../../lib/superbase';

export default function SettingsPage() {
  const [googleUrl, setGoogleUrl] = useState('');
  const [threshold, setThreshold] = useState(4);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('businesses').select('*').eq('slug', 'sunrise-clinic').single();
      if (data) {
        setGoogleUrl(data.google_review_url || '');
        setThreshold(data.redirect_threshold || 4);
      }
    }
    load();
  }, []);

  async function saveChanges() {
    await supabase
      .from('businesses')
      .update({ google_review_url: googleUrl, redirect_threshold: threshold })
      .eq('slug', 'sunrise-clinic');
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <p className="page-eyebrow">Configuration</p>
      <p className="page-title">Funnel Settings</p>

      <div className="card" style={{ padding: '16px', marginTop: '18px' }}>
        <label style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Google review link</label>
        <input
          value={googleUrl}
          onChange={(e) => setGoogleUrl(e.target.value)}
          style={{ width: '100%', background: 'var(--panel-raised)', border: '1px solid var(--hairline)', color: 'var(--text)', borderRadius: '9px', padding: '11px', fontSize: '14px', marginBottom: '14px', boxSizing: 'border-box' }}
        />

        <label style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>Redirect threshold</label>
        <select
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          style={{ width: '100%', background: 'var(--panel-raised)', border: '1px solid var(--hairline)', color: 'var(--text)', borderRadius: '9px', padding: '11px', fontSize: '14px', marginBottom: '16px' }}
        >
          <option value={4}>4 stars and up</option>
          <option value={5}>5 stars only</option>
        </select>

        <button onClick={saveChanges} style={{ background: 'var(--gold)', color: '#14110A', fontWeight: 600, border: 'none', borderRadius: '10px', padding: '13px', width: '100%', fontSize: '14px' }}>
          {saved ? 'Saved ✓' : 'Save changes'}
        </button>
      </div>
    </div>
  );
}