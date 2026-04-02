'use client';
import { useRouter } from 'next/navigation';

const tools = [
  {
    href: '/dashboard/pdf-editor',
    icon: '📄',
    title: 'PDF Editor',
    desc: 'Reorder pages, merge multiple PDFs, or delete pages you don\'t need.',
    color: '#c9923a',
    tags: ['Reorder Pages', 'Merge PDFs', 'Delete Pages'],
  },
  {
    href: '/dashboard/file-converter',
    icon: '🔄',
    title: 'File Converter',
    desc: 'Convert documents between different file formats quickly.',
    color: '#3d6b5e',
    tags: ['PDF → Word', 'Image → PDF', 'Word → PDF'],
  },
  {
    href: '/dashboard/bg-remover',
    icon: '✂️',
    title: 'Background Remover',
    desc: 'Clean up photos for passports, affidavits, and legal documents.',
    color: '#7b5ea7',
    tags: ['Passport Photos', 'ID Cards', 'Affidavit Photos'],
  },
  {
    href: '/dashboard/phrase-lookup',
    icon: '⚖️',
    title: 'Legal Phrase Lookup',
    desc: 'Get plain-English explanations for legal terms, Latin phrases, and contract clauses.',
    color: '#2563a8',
    tags: ['Latin Terms', 'Contract Clauses', 'Plain English'],
  },
];

export default function DashboardPage() {
  const router = useRouter();

  return (
    <div>
      {/* Welcome */}
      <div className="animate-fade-up" style={{ marginBottom: '40px' }}>
        <h1 className="font-display" style={{ fontSize: '32px', fontWeight: 700, marginBottom: '8px' }}>
          Good day. What can we help with?
        </h1>
        <p style={{ color: 'var(--ink-light)', fontSize: '16px' }}>
          Choose a tool below to get started. Everything is simple and fast.
        </p>
      </div>

      {/* Tool grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
        marginBottom: '48px',
      }}>
        {tools.map((tool, i) => (
          <div
            key={tool.href}
            className={`tool-card animate-fade-up-delay-${i + 1}`}
            onClick={() => router.push(tool.href)}
            style={{ position: 'relative', overflow: 'hidden' }}
          >
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
              background: tool.color, borderRadius: '16px 16px 0 0',
            }} />
            <div style={{
              width: '52px', height: '52px', borderRadius: '12px',
              background: tool.color + '18',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '24px', marginBottom: '18px',
            }}>
              {tool.icon}
            </div>
            <h3 className="font-display" style={{ fontSize: '20px', fontWeight: 600, marginBottom: '10px' }}>
              {tool.title}
            </h3>
            <p style={{ color: 'var(--ink-light)', fontSize: '14px', lineHeight: 1.65, marginBottom: '20px' }}>
              {tool.desc}
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {tool.tags.map((tag) => (
                <span key={tag} style={{
                  background: tool.color + '15',
                  color: tool.color,
                  borderRadius: '4px',
                  padding: '3px 10px',
                  fontSize: '12px',
                  fontWeight: 500,
                }}>
                  {tag}
                </span>
              ))}
            </div>
            <div style={{
              marginTop: '24px',
              color: tool.color,
              fontSize: '14px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              Open tool <span>→</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick tip */}
      <div className="card" style={{
        padding: '20px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        background: 'var(--gold-pale)',
        border: '1px solid rgba(201,146,58,0.2)',
      }}>
        <span style={{ fontSize: '22px' }}>💡</span>
        <div>
          <p style={{ fontWeight: 600, fontSize: '14px', marginBottom: '2px' }}>Quick Tip</p>
          <p style={{ color: 'var(--ink-light)', fontSize: '13px' }}>
            All tools work by uploading a file, making your changes, and then downloading the result. Nothing is saved anywhere — every session is completely fresh.
          </p>
        </div>
      </div>
    </div>
  );
}
