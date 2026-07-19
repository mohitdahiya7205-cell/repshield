export default function AdvisorPage() {
  return (
    <div>
      <p className="page-eyebrow">Reputation Advisor</p>
      <p className="page-title">Ask Your Advisor</p>

      <div className="card" style={{ padding: '16px', marginTop: '18px' }}>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.7' }}>
          I watch every scan, rating, and complaint for Sunrise Multispecialty Clinic. Ask me what's changing, why, or what to do about it.
        </p>
      </div>

      <div className="card" style={{ padding: '4px 0' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--hairline)' }}>
          <p style={{ fontSize: '11px', color: 'var(--gold-dim)', marginBottom: '6px' }}>YOU ASKED</p>
          <p style={{ fontSize: '13px' }}>Why did complaints go up this week?</p>
        </div>
        <div style={{ padding: '14px 16px' }}>
          <p style={{ fontSize: '11px', color: 'var(--gold-dim)', marginBottom: '6px' }}>ADVISOR</p>
          <p style={{ fontSize: '13px', lineHeight: '1.6' }}>
            5 of your last 8 negative visits mention wait time, all between 4 and 6pm on Tue/Thu. That's a scheduling density issue, not a staff issue.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
        <input
          placeholder="Ask about your reputation..."
          style={{
            flex: 1,
            background: 'var(--panel-raised)',
            border: '1px solid var(--hairline)',
            color: 'var(--text)',
            borderRadius: '9px',
            padding: '11px',
            fontSize: '14px',
          }}
        />
        <button
          style={{
            background: 'var(--gold)',
            color: '#14110A',
            fontWeight: 600,
            border: 'none',
            borderRadius: '10px',
            padding: '11px 16px',
            fontSize: '14px',
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}