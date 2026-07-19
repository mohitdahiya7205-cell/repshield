'use client';
import { useState, useEffect, use } from 'react';
import { supabase } from '../../lib/superbase';

export default function FeedbackPage({ params }) {
  const { slug } = use(params);
  const [rating, setRating] = useState(0);
  const [stage, setStage] = useState('rate');
  const [comment, setComment] = useState('');
  const [category, setCategory] = useState('Wait time');
  const [business, setBusiness] = useState(null);

  useEffect(() => {
    async function loadBusiness() {
      const { data } = await supabase
        .from('businesses')
        .select('*')
        .eq('slug', slug)
        .single();
      setBusiness(data);
    }
    loadBusiness();
  }, [slug]);
  async function submitRating(stars) {
    setRating(stars);
    if (!business) return;

    if (stars >= business.redirect_threshold) {
      await supabase.from('feedback_events').insert({
        business_id: business.id,
        rating: stars,
        action_taken: 'redirected',
      });
      window.location.href = business.google_review_url;
    } else {
      setStage('private');
    }
  }

 async function submitPrivateFeedback() {
    await supabase.from('feedback_events').insert({
      business_id: business.id,
      rating: rating,
      category: category,
      comment: comment,
      action_taken: 'intercepted',
    });

    fetch('/api/alert', {
      method: 'POST',
      body: JSON.stringify({
        rating: rating,
        category: category,
        comment: comment,
        businessName: business.name,
      }),
    });

    setStage('thanks');
  }

  if (!business) {
    return <div style={{ minHeight: '100vh', background: '#0A0D13' }}></div>;
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0A0D13', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ width: '100%', maxWidth: '380px', textAlign: 'center' }}>
        {stage === 'rate' && (
          <div>
            <p style={{ color: '#C9A544', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{business.name}</p>
            <h1 style={{ fontSize: '22px', fontWeight: 600, color: '#E9E9E4', marginTop: '8px' }}>How was your experience?</h1>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '24px' }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} onClick={() => submitRating(s)} style={{ fontSize: '32px', background: 'none', border: 'none', cursor: 'pointer', color: '#E9E9E4' }}>
                  {s <= rating ? '⭐' : '☆'}
                </button>
              ))}
            </div>
          </div>
        )}

        {stage === 'private' && (
          <div style={{ textAlign: 'left' }}>
            <h2 style={{ fontSize: '19px', color: '#E9E9E4' }}>We're sorry we fell short.</h2>
            <p style={{ color: '#85879A', fontSize: '13px', margin: '8px 0 20px' }}>Tell us what happened.</p>
            <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: '100%', padding: '11px', marginBottom: '14px', background: '#171C27', color: '#E9E9E4', border: '1px solid #232938', borderRadius: '9px' }}>
              <option>Wait time</option>
              <option>Staff behavior</option>
              <option>Doctor consultation</option>
              <option>Billing</option>
              <option>Cleanliness</option>
              <option>Other</option>
            </select>
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={4} placeholder="Tell us more..." style={{ width: '100%', padding: '11px', marginBottom: '16px', background: '#171C27', color: '#E9E9E4', border: '1px solid #232938', borderRadius: '9px', boxSizing: 'border-box' }} />
            <button onClick={submitPrivateFeedback} style={{ width: '100%', padding: '13px', background: '#C9A544', color: '#14110A', fontWeight: 600, border: 'none', borderRadius: '10px' }}>
              Send to management
            </button>
          </div>
        )}

        {stage === 'thanks' && <h2 style={{ fontSize: '19px', color: '#E9E9E4' }}>Thank you!</h2>}
      </div>
    </div>
  );
}