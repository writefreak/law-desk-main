'use client';
import { useState } from 'react';

const EXAMPLES = [
  'Habeas corpus',
  'Force majeure',
  'In loco parentis',
  'Mens rea',
  'Prima facie',
  'Estoppel',
  'Quantum meruit',
  'Subpoena duces tecum',
];

type Result = {
  term: string;
  meaning: string;
  usage: string;
  example: string;
};

export default function PhraseLookupPage() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState<Result[]>([]);

  const lookup = async (phrase?: string) => {
    const query = phrase || input.trim();
    if (!query) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch('/api/phrase-lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phrase: query }),
      });
      if (!res.ok) throw new Error('Lookup failed');
      const data = await res.json();
      setResult(data);
      setHistory(h => [data, ...h.slice(0, 4)]);
      if (phrase) setInput(phrase);
    } catch {
      setError('Could not look up the phrase. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="animate-fade-up" style={{ marginBottom: '32px' }}>
        <h1 className="font-display" style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>
          ⚖️ Legal Phrase Lookup
        </h1>
        <p style={{ color: 'var(--ink-light)', fontSize: '15px' }}>
          Type or paste any legal term, Latin phrase, or contract clause and get a plain-English explanation instantly.
        </p>
      </div>

      {/* Search */}
      <div className="card" style={{ padding: '28px', marginBottom: '24px' }}>
        <label style={{ display: 'block', fontWeight: 600, fontSize: '14px', marginBottom: '10px' }}>
          Enter a legal phrase or clause:
        </label>
        <div style={{ display: 'flex', gap: '12px' }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); lookup(); } }}
            placeholder="e.g. &quot;Habeas corpus&quot; or paste a clause from a contract..."
            style={{
              flex: 1,
              border: '1.5px solid rgba(15,25,35,0.15)',
              borderRadius: '8px',
              padding: '12px 16px',
              fontSize: '15px',
              fontFamily: 'DM Sans, sans-serif',
              resize: 'vertical',
              minHeight: '80px',
              outline: 'none',
              background: 'var(--parchment)',
              color: 'var(--ink)',
              transition: 'border-color 0.2s',
            }}
            onFocus={e => (e.target.style.borderColor = 'var(--gold)')}
            onBlur={e => (e.target.style.borderColor = 'rgba(15,25,35,0.15)')}
          />
          <button
            className="btn-gold"
            onClick={() => lookup()}
            disabled={loading || !input.trim()}
            style={{ alignSelf: 'flex-end', padding: '12px 24px', whiteSpace: 'nowrap' }}
          >
            {loading ? '...' : 'Look Up →'}
          </button>
        </div>

        {/* Example chips */}
        <div style={{ marginTop: '14px' }}>
          <span style={{ fontSize: '12px', color: 'var(--ink-light)', marginRight: '8px' }}>Quick examples:</span>
          {EXAMPLES.map(ex => (
            <button
              key={ex}
              onClick={() => lookup(ex)}
              style={{
                background: 'var(--parchment)',
                border: '1px solid rgba(15,25,35,0.12)',
                borderRadius: '20px',
                padding: '4px 12px',
                fontSize: '12px',
                cursor: 'pointer',
                margin: '3px',
                fontFamily: 'DM Sans, sans-serif',
                color: 'var(--ink-light)',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => {
                (e.target as HTMLElement).style.background = 'var(--gold-pale)';
                (e.target as HTMLElement).style.borderColor = 'var(--gold)';
                (e.target as HTMLElement).style.color = 'var(--gold)';
              }}
              onMouseLeave={e => {
                (e.target as HTMLElement).style.background = 'var(--parchment)';
                (e.target as HTMLElement).style.borderColor = 'rgba(15,25,35,0.12)';
                (e.target as HTMLElement).style.color = 'var(--ink-light)';
              }}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="card" style={{ padding: '32px', textAlign: 'center' }}>
          <div className="loading-shimmer" style={{ height: '20px', borderRadius: '4px', marginBottom: '12px', maxWidth: '40%', margin: '0 auto 12px' }} />
          <div className="loading-shimmer" style={{ height: '14px', borderRadius: '4px', marginBottom: '8px' }} />
          <div className="loading-shimmer" style={{ height: '14px', borderRadius: '4px', marginBottom: '8px', maxWidth: '80%' }} />
          <div className="loading-shimmer" style={{ height: '14px', borderRadius: '4px', maxWidth: '60%' }} />
          <p style={{ color: 'var(--ink-light)', fontSize: '13px', marginTop: '16px' }}>Looking that up for you...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '14px 18px', marginBottom: '20px', color: '#991b1b', fontSize: '14px' }}>
          ⚠️ {error}
        </div>
      )}

      {/* Result */}
      {result && !loading && (
        <div className="card animate-fade-up" style={{ padding: '32px', marginBottom: '24px', borderLeft: '4px solid var(--gold)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '20px' }}>
            <h2 className="font-display" style={{ fontSize: '24px', fontWeight: 700 }}>
              {result.term}
            </h2>
            <span style={{
              background: 'var(--gold-pale)', color: 'var(--gold)',
              border: '1px solid rgba(201,146,58,0.3)',
              borderRadius: '20px', padding: '4px 12px', fontSize: '12px', fontWeight: 500,
              whiteSpace: 'nowrap', flexShrink: 0,
            }}>
              Legal Term
            </span>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ink-light)', letterSpacing: '0.06em', marginBottom: '8px' }}>
              WHAT IT MEANS
            </p>
            <p style={{ fontSize: '16px', lineHeight: 1.7, color: 'var(--ink)' }}>
              {result.meaning}
            </p>
          </div>

          <div style={{ height: '1px', background: 'rgba(15,25,35,0.07)', margin: '20px 0' }} />

          <div style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ink-light)', letterSpacing: '0.06em', marginBottom: '8px' }}>
              HOW IT IS USED IN LAW
            </p>
            <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--ink-light)' }}>
              {result.usage}
            </p>
          </div>

          {result.example && (
            <div style={{
              background: 'var(--parchment)',
              border: '1px solid rgba(15,25,35,0.08)',
              borderRadius: '8px',
              padding: '16px 20px',
            }}>
              <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ink-light)', letterSpacing: '0.06em', marginBottom: '8px' }}>
                EXAMPLE
              </p>
              <p style={{ fontSize: '14px', lineHeight: 1.7, fontStyle: 'italic', color: 'var(--ink)' }}>
                &ldquo;{result.example}&rdquo;
              </p>
            </div>
          )}
        </div>
      )}

      {/* History */}
      {history.length > 1 && (
        <div>
          <p style={{ fontWeight: 600, fontSize: '14px', marginBottom: '12px', color: 'var(--ink-light)' }}>
            Previous lookups this session:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {history.slice(1).map((h, i) => (
              <button
                key={i}
                onClick={() => { setResult(h); setInput(h.term); }}
                style={{
                  background: 'var(--white)',
                  border: '1px solid rgba(15,25,35,0.1)',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontFamily: 'DM Sans, sans-serif',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--gold)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(15,25,35,0.1)')}
              >
                <span style={{ fontSize: '16px' }}>📖</span>
                <div>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>{h.term}</span>
                  <span style={{ color: 'var(--ink-light)', fontSize: '13px', marginLeft: '8px' }}>
                    — {h.meaning.slice(0, 60)}...
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
