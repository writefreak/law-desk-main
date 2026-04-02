'use client';
import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { PDFDocument } from 'pdf-lib';

type ConvertOption = {
  label: string;
  from: string[];
  to: string;
  desc: string;
};

const CONVERSIONS: ConvertOption[] = [
  { label: 'Images → PDF', from: ['image/jpeg', 'image/png', 'image/webp'], to: 'pdf', desc: 'Combine one or more images into a single PDF document' },
  { label: 'PDF → Images', from: ['application/pdf'], to: 'images', desc: 'Extract each page of a PDF as a separate image' },
  { label: 'PNG → JPEG', from: ['image/png'], to: 'jpeg', desc: 'Convert PNG images to smaller JPEG format' },
  { label: 'JPEG → PNG', from: ['image/jpeg'], to: 'png', desc: 'Convert JPEG images to PNG format' },
];

export default function FileConverterPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [selected, setSelected] = useState<ConvertOption | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const onDrop = useCallback((accepted: File[]) => {
    setFiles(accepted);
    setError('');
    setSuccess('');
    setSelected(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    disabled: loading,
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
    },
  });

  const availableConversions = files.length > 0
    ? CONVERSIONS.filter(c => files.every(f => c.from.includes(f.type)))
    : [];

  const convert = async () => {
    if (!selected || files.length === 0) return;
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      if (selected.to === 'pdf') {
        setLoadingMsg('Creating PDF from images...');
        const pdfDoc = await PDFDocument.create();
        for (const file of files) {
          const bytes = new Uint8Array(await file.arrayBuffer());
          let img;
          if (file.type === 'image/jpeg') {
            img = await pdfDoc.embedJpg(bytes);
          } else {
            img = await pdfDoc.embedPng(bytes);
          }
          const page = pdfDoc.addPage([img.width, img.height]);
          page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
        }
        const pdfBytes = await pdfDoc.save();
        download(pdfBytes as Uint8Array<ArrayBuffer>, 'converted-document.pdf', 'application/pdf');
        setSuccess('Your PDF has been downloaded!');

      } else if (selected.to === 'images') {
        setLoadingMsg('Extracting pages from PDF...');
        const pdfjsLib = await import('pdfjs-dist');
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
        const bytes = new Uint8Array(await files[0].arrayBuffer());
        const pdf = await pdfjsLib.getDocument({ data: bytes }).promise;
        for (let i = 0; i < pdf.numPages; i++) {
          setLoadingMsg(`Exporting page ${i + 1} of ${pdf.numPages}...`);
          const page = await pdf.getPage(i + 1);
          const viewport = page.getViewport({ scale: 2 });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx2 = canvas.getContext('2d')!;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          await page.render({ canvasContext: ctx2, viewport } as any).promise;
          const blob = await new Promise<Blob>(res => canvas.toBlob(b => res(b!), 'image/jpeg', 0.9));
          const arr = new Uint8Array(await blob.arrayBuffer());
          download(arr as Uint8Array<ArrayBuffer>, `page-${i + 1}.jpg`, 'image/jpeg');
        }
        setSuccess(`${pdf.numPages} image(s) downloaded!`);

      } else if (selected.to === 'jpeg') {
        for (const file of files) {
          setLoadingMsg(`Converting ${file.name}...`);
          const img = await loadImage(file);
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          const ctx = canvas.getContext('2d')!;
          ctx.fillStyle = 'white';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
          const blob = await new Promise<Blob>(res => canvas.toBlob(b => res(b!), 'image/jpeg', 0.92));
          const arr = new Uint8Array(await blob.arrayBuffer());
          download(arr as Uint8Array<ArrayBuffer>, file.name.replace(/\.\w+$/, '.jpg'), 'image/jpeg');
        }
        setSuccess('Image(s) converted and downloaded!');

      } else if (selected.to === 'png') {
        for (const file of files) {
          setLoadingMsg(`Converting ${file.name}...`);
          const img = await loadImage(file);
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          canvas.getContext('2d')!.drawImage(img, 0, 0);
          const blob = await new Promise<Blob>(res => canvas.toBlob(b => res(b!), 'image/png'));
          const arr = new Uint8Array(await blob.arrayBuffer());
          download(arr as Uint8Array<ArrayBuffer>, file.name.replace(/\.\w+$/, '.png'), 'image/png');
        }
        setSuccess('Image(s) converted and downloaded!');
      }
    } catch {
      setError('Something went wrong during conversion. Please check your files and try again.');
    } finally {
      setLoading(false);
      setLoadingMsg('');
    }
  };

  return (
    <div>
      <div className="animate-fade-up" style={{ marginBottom: '32px' }}>
        <h1 className="font-display" style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>
          🔄 File Converter
        </h1>
        <p style={{ color: 'var(--ink-light)', fontSize: '15px' }}>
          Upload your file, choose what you want to convert it to, and download the result.
        </p>
      </div>

      {/* Upload */}
      <div
        {...getRootProps()}
        style={{
          border: '2px dashed rgba(15,25,35,0.2)',
          borderRadius: '12px',
          padding: '48px 24px',
          textAlign: 'center',
          cursor: loading ? 'default' : 'pointer',
          background: isDragActive ? '#f0fdf4' : 'var(--white)',
          borderColor: isDragActive ? 'var(--sage)' : files.length > 0 ? 'var(--sage)' : 'rgba(15,25,35,0.2)',
          transition: 'all 0.2s ease',
          marginBottom: '28px',
        }}
      >
        <input {...getInputProps()} />
        {files.length > 0 ? (
          <div>
            <div style={{ marginBottom: '12px' }}>
              {files.map((f, i) => (
                <div key={i} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  background: 'var(--mist)', borderRadius: '6px', padding: '6px 12px',
                  margin: '4px', fontSize: '13px', fontWeight: 500,
                }}>
                  📎 {f.name}
                </div>
              ))}
            </div>
            <p style={{ color: 'var(--ink-light)', fontSize: '13px' }}>Click here to choose different files</p>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📂</div>
            <p style={{ fontWeight: 600, fontSize: '17px', marginBottom: '8px' }}>
              Drop your file here
            </p>
            <p style={{ color: 'var(--ink-light)', fontSize: '14px' }}>
              Supports PDF, JPEG, PNG, and WebP files
            </p>
          </div>
        )}
      </div>

      {/* Conversion options */}
      {files.length > 0 && (
        <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
          <p style={{ fontWeight: 600, fontSize: '15px', marginBottom: '16px' }}>
            What would you like to do?
          </p>
          {availableConversions.length === 0 ? (
            <div style={{ color: 'var(--ink-light)', fontSize: '14px', padding: '12px', background: 'var(--parchment)', borderRadius: '8px' }}>
              ⚠️ No conversions available for this file type combination. Try uploading a different file.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px' }}>
              {availableConversions.map((opt) => (
                <div
                  key={opt.to}
                  onClick={() => setSelected(opt)}
                  style={{
                    border: `2px solid ${selected?.to === opt.to ? 'var(--sage)' : 'rgba(15,25,35,0.12)'}`,
                    background: selected?.to === opt.to ? '#f0fdf4' : 'var(--white)',
                    borderRadius: '10px',
                    padding: '16px',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  <p style={{ fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>{opt.label}</p>
                  <p style={{ color: 'var(--ink-light)', fontSize: '12px' }}>{opt.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Convert button */}
      {selected && (
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button
            className="btn-gold"
            onClick={convert}
            disabled={loading}
            style={{ fontSize: '15px' }}
          >
            {loading ? loadingMsg : `Convert to ${selected.to.toUpperCase()} →`}
          </button>
          <button
            className="btn-outline"
            onClick={() => { setFiles([]); setSelected(null); setError(''); setSuccess(''); }}
            style={{ padding: '12px 18px', fontSize: '14px' }}
          >
            Start Over
          </button>
        </div>
      )}

      {error && (
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '14px 18px', marginTop: '20px', color: '#991b1b', fontSize: '14px' }}>
          ⚠️ {error}
        </div>
      )}
      {success && (
        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '14px 18px', marginTop: '20px', color: '#166534', fontSize: '14px' }}>
          ✅ {success}
        </div>
      )}
    </div>
  );
}

function download(bytes: Uint8Array<ArrayBuffer>, filename: string, type: string) {
  const blob = new Blob([bytes], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = reject;
    img.src = url;
  });
}
