'use client';
import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

export default function BgRemoverPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onDrop = useCallback((accepted: File[]) => {
    const f = accepted[0];
    if (!f) return;
    setFile(f);
    setResult(null);
    setError('');
    const url = URL.createObjectURL(f);
    setPreview(url);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/jpeg': ['.jpg', '.jpeg'], 'image/png': ['.png'], 'image/webp': ['.webp'] },
    maxFiles: 1,
    onDrop,
    disabled: loading,
  });

  const removeBackground = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await fetch('/api/remove-bg', { method: 'POST', body: formData });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed');
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setResult(url);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      setError('Background removal failed: ' + msg + '. Please try again with a clear photo.');
    } finally {
      setLoading(false);
    }
  };

  const download = () => {
    if (!result) return;
    const a = document.createElement('a');
    a.href = result;
    a.download = 'photo-no-background.png';
    a.click();
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError('');
  };

  return (
    <div>
      <div className="animate-fade-up" style={{ marginBottom: '32px' }}>
        <h1 className="font-display" style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>
          ✂️ Background Remover
        </h1>
        <p style={{ color: 'var(--ink-light)', fontSize: '15px' }}>
          Upload a photo to automatically remove the background — perfect for passport photos, affidavits, and official documents.
        </p>
      </div>

      {/* Upload */}
      {!preview && (
        <div
          {...getRootProps()}
          style={{
            border: '2px dashed rgba(15,25,35,0.2)',
            borderRadius: '12px',
            padding: '64px 24px',
            textAlign: 'center',
            cursor: 'pointer',
            background: isDragActive ? '#faf5ff' : 'var(--white)',
            borderColor: isDragActive ? '#7b5ea7' : 'rgba(15,25,35,0.2)',
            transition: 'all 0.2s ease',
          }}
        >
          <input {...getInputProps()} />
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🖼️</div>
          <p style={{ fontWeight: 600, fontSize: '17px', marginBottom: '8px' }}>
            Drop a photo here
          </p>
          <p style={{ color: 'var(--ink-light)', fontSize: '14px' }}>
            JPEG, PNG, or WebP — best results with photos that have a person or object in the foreground
          </p>
        </div>
      )}

      {/* Preview + result */}
      {preview && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
            {/* Original */}
            <div className="card" style={{ padding: '20px' }}>
              <p style={{ fontWeight: 600, fontSize: '14px', marginBottom: '12px', color: 'var(--ink-light)' }}>
                ORIGINAL PHOTO
              </p>
              <div style={{
                borderRadius: '8px', overflow: 'hidden',
                background: 'repeating-conic-gradient(#e5e7eb 0% 25%, white 0% 50%) 0 0 / 20px 20px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                minHeight: '200px',
              }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview} alt="Original" style={{ maxWidth: '100%', maxHeight: '340px', display: 'block' }} />
              </div>
            </div>

            {/* Result */}
            <div className="card" style={{ padding: '20px' }}>
              <p style={{ fontWeight: 600, fontSize: '14px', marginBottom: '12px', color: 'var(--ink-light)' }}>
                WITH BACKGROUND REMOVED
              </p>
              <div style={{
                borderRadius: '8px', overflow: 'hidden',
                background: 'repeating-conic-gradient(#e5e7eb 0% 25%, white 0% 50%) 0 0 / 20px 20px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                minHeight: '200px',
              }}>
                {loading ? (
                  <div style={{ textAlign: 'center', padding: '40px' }}>
                    <div className="loading-shimmer" style={{ height: '160px', borderRadius: '8px', marginBottom: '12px' }} />
                    <p style={{ color: 'var(--ink-light)', fontSize: '14px' }}>Removing background...</p>
                  </div>
                ) : result ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={result} alt="Background removed" style={{ maxWidth: '100%', maxHeight: '340px', display: 'block' }} />
                ) : (
                  <div style={{ textAlign: 'center', padding: '40px', color: 'var(--ink-light)' }}>
                    <div style={{ fontSize: '40px', marginBottom: '12px' }}>👆</div>
                    <p style={{ fontSize: '14px' }}>Click the button below to remove the background</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '14px 18px', marginBottom: '20px', color: '#991b1b', fontSize: '14px' }}>
              ⚠️ {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {!result && !loading && (
              <button className="btn-gold" onClick={removeBackground} style={{ fontSize: '15px' }}>
                ✂️ Remove Background
              </button>
            )}
            {result && (
              <button className="btn-gold" onClick={download} style={{ background: 'var(--sage)', fontSize: '15px' }}>
                ⬇ Download Photo
              </button>
            )}
            <button className="btn-outline" onClick={reset} style={{ padding: '12px 18px', fontSize: '14px' }}>
              Try Another Photo
            </button>
          </div>
        </div>
      )}

      {/* Info box */}
      <div className="card" style={{
        padding: '20px 24px', marginTop: '32px',
        background: '#faf5ff', border: '1px solid rgba(123,94,167,0.2)',
        display: 'flex', gap: '16px', alignItems: 'flex-start',
      }}>
        <span style={{ fontSize: '22px' }}>💡</span>
        <div>
          <p style={{ fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>Best results</p>
          <p style={{ color: 'var(--ink-light)', fontSize: '13px', lineHeight: 1.6 }}>
            This tool works best with photos that have a clear subject (person or object) against a simple background. 
            For passport photos, make sure the person is facing forward and the lighting is even.
          </p>
        </div>
      </div>
    </div>
  );
}
