'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: '🏠', exact: true },
  { href: '/dashboard/pdf-editor', label: 'PDF Editor', icon: '📄' },
  { href: '/dashboard/file-converter', label: 'File Converter', icon: '🔄' },
  { href: '/dashboard/bg-remover', label: 'Background Remover', icon: '✂️' },
  { href: '/dashboard/phrase-lookup', label: 'Legal Phrase Lookup', icon: '⚖️' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (item: typeof navItems[0]) => {
    if (item.exact) return pathname === item.href;
    return pathname.startsWith(item.href);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--parchment)' }}>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(15,25,35,0.5)',
            zIndex: 40, display: 'none',
          }}
          className="mobile-overlay"
        />
      )}

      {/* SIDEBAR */}
      <aside style={{
        width: '240px',
        background: 'var(--ink)',
        position: 'fixed',
        top: 0, bottom: 0, left: 0,
        display: 'flex',
        flexDirection: 'column',
        zIndex: 50,
        flexShrink: 0,
      }}>
        {/* Logo */}
        <div
          style={{ padding: '28px 24px 20px', cursor: 'pointer' }}
          onClick={() => router.push('/')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '22px' }}>⚖️</span>
            <span className="font-display" style={{ color: 'var(--gold)', fontSize: '20px', fontWeight: 700 }}>
              LawDesk
            </span>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px', marginTop: '4px', marginLeft: '32px' }}>
            Legal Document Suite
          </p>
        </div>

        <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', margin: '0 24px 16px' }} />

        {/* Nav */}
        <nav style={{ flex: 1, padding: '0 12px' }}>
          {navItems.map((item) => {
            const active = isActive(item);
            return (
              <button
                key={item.href}
                onClick={() => router.push(item.href)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '11px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  background: active ? 'rgba(201,146,58,0.15)' : 'transparent',
                  color: active ? 'var(--gold-light)' : 'rgba(255,255,255,0.55)',
                  fontSize: '14px',
                  fontWeight: active ? 600 : 400,
                  cursor: 'pointer',
                  textAlign: 'left',
                  marginBottom: '2px',
                  transition: 'all 0.15s ease',
                  fontFamily: 'DM Sans, sans-serif',
                  borderLeft: active ? '3px solid var(--gold)' : '3px solid transparent',
                }}
              >
                <span style={{ fontSize: '16px' }}>{item.icon}</span>
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div style={{ padding: '20px 24px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '11px', lineHeight: 1.5 }}>
            🔒 Files stay on your device
          </p>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ marginLeft: '240px', flex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* Top bar */}
        <header style={{
          background: 'var(--white)',
          borderBottom: '1px solid rgba(15,25,35,0.07)',
          padding: '0 36px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 30,
        }}>
          <div>
            <span style={{ color: 'var(--ink-light)', fontSize: '13px' }}>
              {navItems.find(n => isActive(n))?.label || 'Dashboard'}
            </span>
          </div>
          <div style={{
            background: 'var(--gold-pale)',
            border: '1px solid rgba(201,146,58,0.2)',
            borderRadius: '20px',
            padding: '4px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <span style={{ fontSize: '11px' }}>🔒</span>
            <span style={{ color: 'var(--gold)', fontSize: '11px', fontWeight: 500 }}>Private & Secure</span>
          </div>
        </header>

        <div style={{ flex: 1, padding: '36px' }}>
          {children}
        </div>
      </main>
    </div>
  );
}
