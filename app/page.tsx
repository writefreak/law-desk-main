'use client';
import { useRouter } from 'next/navigation';

const tools = [
  {
    icon: '📄',
    title: 'PDF Editor',
    subtitle: 'Drag. Drop. Done.',
    description: 'Reorder, merge, or delete pages in your PDF documents without needing any software installation.',
    color: '#c9923a',
  },
  {
    icon: '🔄',
    title: 'File Converter',
    subtitle: 'Any format, instantly.',
    description: 'Convert Word documents, images, and PDFs between formats in seconds. No complicated steps.',
    color: '#3d6b5e',
  },
  {
    icon: '✂️',
    title: 'Background Remover',
    subtitle: 'Clean photos for documents.',
    description: 'Remove backgrounds from photos for affidavits, ID cards, and professional documents automatically.',
    color: '#7b5ea7',
  },
  {
    icon: '⚖️',
    title: 'Legal Phrase Lookup',
    subtitle: 'Plain English, instantly.',
    description: 'Paste any legal clause or Latin phrase and get a clear, plain-English explanation you can use right away.',
    color: '#2563a8',
  },
];

const benefits = [
  { icon: '🔒', text: 'Everything stays on your device — nothing is uploaded to any outside server' },
  { icon: '⚡', text: 'No installations, no accounts, no technical knowledge needed' },
  { icon: '📱', text: 'Works on any device — laptop, tablet, or phone' },
  { icon: '🧑‍⚖️', text: 'Designed specifically for the way legal professionals work' },
];

export default function HomePage() {
  const router = useRouter();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--parchment)' }}>
      {/* NAV */}
      <nav style={{
        background: 'var(--ink)',
        padding: '0 40px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '22px' }}>⚖️</span>
          <span className="font-display" style={{ color: 'var(--gold)', fontSize: '20px', fontWeight: 700 }}>
            LawDesk
          </span>
        </div>
        <button
          className="btn-gold"
          onClick={() => router.push('/dashboard')}
          style={{ padding: '9px 22px', fontSize: '14px' }}
        >
          Open Tools →
        </button>
      </nav>

      {/* HERO */}
      <section style={{
        background: 'var(--ink)',
        padding: '100px 40px 120px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 60px, var(--gold) 60px, var(--gold) 61px)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', maxWidth: '780px', margin: '0 auto' }}>
          <div className="animate-fade-up" style={{
            display: 'inline-block',
            background: 'rgba(201,146,58,0.15)',
            border: '1px solid rgba(201,146,58,0.3)',
            borderRadius: '20px',
            padding: '6px 18px',
            marginBottom: '28px',
          }}>
            <span style={{ color: 'var(--gold-light)', fontSize: '13px', fontWeight: 500, letterSpacing: '0.05em' }}>
              BUILT FOR LEGAL PROFESSIONALS
            </span>
          </div>
          <h1
            className="font-display animate-fade-up-delay-1"
            style={{ color: 'white', fontSize: 'clamp(36px, 6vw, 64px)', lineHeight: 1.15, marginBottom: '24px', fontWeight: 700 }}
          >
            Your Private Legal<br />
            <span style={{ color: 'var(--gold)' }}>Document Toolkit</span>
          </h1>
          <p
            className="animate-fade-up-delay-2"
            style={{ color: 'rgba(255,255,255,0.65)', fontSize: '18px', lineHeight: 1.7, maxWidth: '580px', margin: '0 auto 44px' }}
          >
            Four powerful tools designed for lawyers — no technical knowledge required. Edit PDFs, convert files, clean up photos, and look up legal phrases all in one place.
          </p>
          <div className="animate-fade-up-delay-3" style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-gold" onClick={() => router.push('/dashboard')} style={{ fontSize: '16px', padding: '14px 36px' }}>
              Open My Tools →
            </button>
          </div>
        </div>
      </section>

      {/* TOOLS GRID */}
      <section style={{ padding: '90px 40px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="font-display" style={{ fontSize: '36px', fontWeight: 700, marginBottom: '14px' }}>
            Everything You Need
          </h2>
          <p style={{ color: 'var(--ink-light)', fontSize: '17px' }}>
            Four tools, one dashboard. Simple as that.
          </p>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '24px',
        }}>
          {tools.map((tool, i) => (
            <div
              key={tool.title}
              className={`tool-card animate-fade-up-delay-${i + 1}`}
              onClick={() => router.push('/dashboard')}
              style={{ position: 'relative', overflow: 'hidden' }}
            >
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
                background: tool.color,
                borderRadius: '16px 16px 0 0',
              }} />
              <div style={{
                width: '52px', height: '52px', borderRadius: '12px',
                background: tool.color + '20',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '24px', marginBottom: '20px',
              }}>
                {tool.icon}
              </div>
              <h3 className="font-display" style={{ fontSize: '20px', fontWeight: 600, marginBottom: '4px' }}>
                {tool.title}
              </h3>
              <p style={{ color: tool.color, fontSize: '13px', fontWeight: 500, marginBottom: '12px' }}>
                {tool.subtitle}
              </p>
              <p style={{ color: 'var(--ink-light)', fontSize: '14px', lineHeight: 1.65 }}>
                {tool.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ background: 'var(--ink)', padding: '90px 40px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="font-display" style={{ color: 'white', fontSize: '36px', fontWeight: 700, marginBottom: '16px' }}>
            How It Works
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '16px', marginBottom: '60px' }}>
            Three steps. Every time. No exceptions.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
            {[
              { step: '01', title: 'Choose a tool', desc: 'Pick which task you want to do from the dashboard' },
              { step: '02', title: 'Upload your file', desc: 'Drag and drop your document or click to select it' },
              { step: '03', title: 'Download the result', desc: 'Your processed file is ready immediately to save' },
            ].map((s) => (
              <div key={s.step} style={{ textAlign: 'center' }}>
                <div className="font-display" style={{ color: 'var(--gold)', fontSize: '42px', fontWeight: 700, opacity: 0.5, marginBottom: '12px' }}>
                  {s.step}
                </div>
                <h4 style={{ color: 'white', fontSize: '17px', fontWeight: 600, marginBottom: '10px' }}>{s.title}</h4>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section style={{ padding: '90px 40px', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="font-display" style={{ fontSize: '36px', fontWeight: 700, marginBottom: '14px' }}>
            Private by Design
          </h2>
          <p style={{ color: 'var(--ink-light)', fontSize: '17px' }}>
            Your documents never leave your hands.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {benefits.map((b) => (
            <div key={b.text} className="card" style={{ padding: '24px', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <span style={{ fontSize: '24px', flexShrink: 0 }}>{b.icon}</span>
              <p style={{ color: 'var(--ink-light)', fontSize: '14px', lineHeight: 1.65, margin: 0 }}>{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        background: 'linear-gradient(135deg, var(--gold) 0%, #a87028 100%)',
        padding: '80px 40px',
        textAlign: 'center',
      }}>
        <h2 className="font-display" style={{ color: 'white', fontSize: '36px', fontWeight: 700, marginBottom: '16px' }}>
          Ready to get started?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '17px', marginBottom: '36px' }}>
          All four tools are waiting for you. No setup required.
        </p>
        <button
          onClick={() => router.push('/dashboard')}
          style={{
            background: 'white', color: 'var(--ink)', border: 'none',
            borderRadius: '6px', padding: '14px 40px',
            fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: '16px',
            cursor: 'pointer',
          }}
        >
          Open LawDesk →
        </button>
      </section>

      {/* FOOTER */}
      <footer style={{ background: 'var(--ink)', padding: '32px 40px', textAlign: 'center' }}>
        <span className="font-display" style={{ color: 'var(--gold)', fontSize: '18px', marginRight: '8px' }}>⚖️ LawDesk</span>
        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>
          — Private legal tools. Your files never leave your device.
        </span>
      </footer>
    </div>
  );
}
