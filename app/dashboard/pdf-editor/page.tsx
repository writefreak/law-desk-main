'use client';
import { useState, useCallback, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { PDFDocument } from 'pdf-lib';

type PageItem = {
  pageIndex: number;
  fileIndex: number;
  fileName: string;
  dataUrl: string;
  selected: boolean;
};

export default function PdfEditorPage() {
  const [pages, setPages] = useState<PageItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('');
  const [pdfBytes, setPdfBytes] = useState<Uint8Array[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const dragIndexRef = useRef<number | null>(null);

  const renderPdfPage = async (pdfBytes: Uint8Array, pageIndex: number): Promise<string> => {
    // Dynamically import pdfjs to avoid SSR issues
    const pdfjsLib = await import('pdfjs-dist');
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
    const pdf = await pdfjsLib.getDocument({ data: pdfBytes }).promise;
    const page = await pdf.getPage(pageIndex + 1);
    const viewport = page.getViewport({ scale: 0.5 });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext('2d')!;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await page.render({ canvasContext: ctx, viewport } as any).promise;
    return canvas.toDataURL('image/jpeg', 0.7);
  };

  const processFiles = async (files: File[]) => {
    setLoading(true);
    setError('');
    setSuccess('');
    const newPdfBytes: Uint8Array[] = [...pdfBytes];
    const newPages: PageItem[] = [...pages];
    const fileStartIndex = pdfBytes.length;

    try {
      for (let fi = 0; fi < files.length; fi++) {
        const file = files[fi];
        setLoadingMsg(`Loading ${file.name}...`);
        const buffer = await file.arrayBuffer();
        const bytes = new Uint8Array(buffer);
        const pdfDoc = await PDFDocument.load(bytes);
        const pageCount = pdfDoc.getPageCount();
        newPdfBytes.push(bytes);

        for (let pi = 0; pi < pageCount; pi++) {
          setLoadingMsg(`Rendering page ${pi + 1} of ${pageCount} from ${file.name}...`);
          const dataUrl = await renderPdfPage(bytes, pi);
          newPages.push({
            pageIndex: pi,
            fileIndex: fileStartIndex + fi,
            fileName: file.name,
            dataUrl,
            selected: false,
          });
        }
      }
      setPdfBytes(newPdfBytes);
      setPages(newPages);
    } catch {
      setError('Could not read one or more PDF files. Please make sure they are valid PDF documents.');
    } finally {
      setLoading(false);
      setLoadingMsg('');
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    onDrop: processFiles,
    disabled: loading,
  });

  const toggleSelect = (idx: number) => {
    setPages(p => p.map((page, i) => i === idx ? { ...page, selected: !page.selected } : page));
  };

  const deleteSelected = () => {
    setPages(p => p.filter(pg => !pg.selected));
  };

  const deleteOne = (idx: number) => {
    setPages(p => p.filter((_, i) => i !== idx));
  };

  const handleDragStart = (idx: number) => { dragIndexRef.current = idx; };

  const handleDrop = (targetIdx: number) => {
    const from = dragIndexRef.current;
    if (from === null || from === targetIdx) return;
    setPages(p => {
      const arr = [...p];
      const [moved] = arr.splice(from, 1);
      arr.splice(targetIdx, 0, moved);
      return arr;
    });
    dragIndexRef.current = null;
  };

  const exportPdf = async () => {
    if (pages.length === 0) return;
    setLoading(true);
    setLoadingMsg('Building your PDF...');
    try {
      const merged = await PDFDocument.create();
      for (const pg of pages) {
        const srcBytes = pdfBytes[pg.fileIndex];
        const srcDoc = await PDFDocument.load(srcBytes);
        const [copied] = await merged.copyPages(srcDoc, [pg.pageIndex]);
        merged.addPage(copied);
      }
      const finalBytes = await merged.save();
      const blob = new Blob([finalBytes as unknown as ArrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'edited-document.pdf';
      a.click();
      URL.revokeObjectURL(url);
      setSuccess('Your PDF has been downloaded successfully!');
    } catch {
      setError('Something went wrong while saving. Please try again.');
    } finally {
      setLoading(false);
      setLoadingMsg('');
    }
  };

  const clearAll = () => {
    setPages([]);
    setPdfBytes([]);
    setError('');
    setSuccess('');
  };

  const selectedCount = pages.filter(p => p.selected).length;

  return (
    <div>
      <div className="animate-fade-up" style={{ marginBottom: '32px' }}>
        <h1 className="font-display" style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>
          📄 PDF Editor
        </h1>
        <p style={{ color: 'var(--ink-light)', fontSize: '15px' }}>
          Upload one or more PDF files, then drag pages to reorder them or remove the ones you don't need.
        </p>
      </div>

      {/* Upload zone */}
      <div
        {...getRootProps()}
        style={{
          border: '2px dashed rgba(15,25,35,0.2)',
          borderRadius: '12px',
          padding: '48px 24px',
          textAlign: 'center',
          cursor: loading ? 'default' : 'pointer',
          background: isDragActive ? 'var(--gold-pale)' : 'var(--white)',
          borderColor: isDragActive ? 'var(--gold)' : 'rgba(15,25,35,0.2)',
          transition: 'all 0.2s ease',
          marginBottom: '28px',
        }}
      >
        <input {...getInputProps()} />
        {loading ? (
          <div>
            <div className="loading-shimmer" style={{ height: '4px', borderRadius: '2px', marginBottom: '20px' }} />
            <p style={{ fontWeight: 500 }}>{loadingMsg}</p>
          </div>
        ) : pages.length > 0 ? (
          <div>
            <p style={{ color: 'var(--gold)', fontWeight: 600 }}>✓ {pages.length} pages loaded</p>
            <p style={{ color: 'var(--ink-light)', fontSize: '14px', marginTop: '4px' }}>
              Drop another PDF here to add more pages
            </p>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📂</div>
            <p style={{ fontWeight: 600, fontSize: '17px', marginBottom: '8px' }}>
              Drop your PDF file here
            </p>
            <p style={{ color: 'var(--ink-light)', fontSize: '14px' }}>
              or click anywhere in this box to choose a file from your computer
            </p>
          </div>
        )}
      </div>

      {/* Error / Success */}
      {error && (
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '14px 18px', marginBottom: '20px', color: '#991b1b', fontSize: '14px' }}>
          ⚠️ {error}
        </div>
      )}
      {success && (
        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '14px 18px', marginBottom: '20px', color: '#166534', fontSize: '14px' }}>
          ✅ {success}
        </div>
      )}

      {/* Pages */}
      {pages.length > 0 && (
        <div className="card" style={{ padding: '24px' }}>
          {/* Actions bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 600, fontSize: '15px' }}>
              {pages.length} page{pages.length !== 1 ? 's' : ''}
            </span>
            {selectedCount > 0 && (
              <button
                onClick={deleteSelected}
                style={{
                  background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca',
                  borderRadius: '6px', padding: '7px 14px', fontSize: '13px',
                  cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
                }}
              >
                🗑 Remove {selectedCount} selected
              </button>
            )}
            <div style={{ marginLeft: 'auto', display: 'flex', gap: '10px' }}>
              <button className="btn-outline" onClick={clearAll} style={{ padding: '8px 18px', fontSize: '13px' }}>
                Start Over
              </button>
              <button className="btn-gold" onClick={exportPdf} disabled={loading} style={{ padding: '8px 18px', fontSize: '13px' }}>
                ⬇ Download PDF
              </button>
            </div>
          </div>
          <p style={{ color: 'var(--ink-light)', fontSize: '13px', marginBottom: '16px' }}>
            💡 <strong>Tip:</strong> Click a page to select it, then remove it. Drag pages to reorder them. When done, click Download PDF.
          </p>

          {/* Pages grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '16px' }}>
            {pages.map((pg, idx) => (
              <div
                key={idx}
                draggable
                onDragStart={() => handleDragStart(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(idx)}
                onClick={() => toggleSelect(idx)}
                style={{
                  position: 'relative',
                  cursor: 'grab',
                  userSelect: 'none',
                }}
              >
                <div
                  className={`pdf-page-thumb${pg.selected ? ' selected' : ''}`}
                  style={{
                    background: pg.selected ? 'var(--gold-pale)' : 'var(--parchment)',
                    outline: pg.selected ? '2px solid var(--gold)' : 'none',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pg.dataUrl} alt={`Page ${idx + 1}`} style={{ width: '100%', display: 'block' }} />
                </div>
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  marginTop: '6px',
                }}>
                  <span style={{ fontSize: '12px', color: 'var(--ink-light)' }}>
                    pg {idx + 1}
                  </span>
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteOne(idx); }}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      fontSize: '14px', padding: '2px', opacity: 0.5,
                    }}
                    title="Remove this page"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
