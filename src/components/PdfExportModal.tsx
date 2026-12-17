import React, { useEffect, useState } from 'react';
import {
  FileDown,
  X,
  CheckCircle2,
  Printer,
  Share2,
  Loader2,
} from 'lucide-react';
import { EntryCity, GenderView, HajjType } from '../data/hajjData';
import { generateHajjPdf } from '../utils/hajjPdfGenerator';

interface PdfExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  entryCity: EntryCity;
  hajjType: HajjType;
  genderView: GenderView;
  showMadhabNotes: boolean;
}

export const PdfExportModal: React.FC<PdfExportModalProps> = ({
  isOpen,
  onClose,
  entryCity,
  hajjType,
  genderView,
  showMadhabNotes,
}) => {
  const [generating, setGenerating] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [lastGeneratedFile, setLastGeneratedFile] = useState<{ blob: Blob; filename: string } | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStatusNotice(null);
    }
  }, [isOpen]);

  useEffect(() => {
    setLastGeneratedFile(null);
  }, [entryCity, hajjType, genderView, showMadhabNotes]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const handleGeneratePdf = async (downloadImmediately = true) => {
    setGenerating(true);
    setStatusNotice(null);
    try {
      const result = await generateHajjPdf({
        entryCity,
        hajjType,
        genderView,
        includeMadhabNotes: showMadhabNotes,
        onProgress: (cur, total, label) => {
          setProgressMsg(`Rendering page ${cur} of ${total}: ${label}`);
        },
      });
      setLastGeneratedFile(result);
      if (downloadImmediately) {
        triggerDownload(result.blob, result.filename);
        setStatusNotice(`Downloaded ${result.filename} (10 pages, tailored to your selections).`);
      }
      return result;
    } catch (err) {
      setStatusNotice(`Could not generate PDF: ${err instanceof Error ? err.message : 'Unknown error'}`);
      return null;
    } finally {
      setGenerating(false);
      setProgressMsg('');
    }
  };

  const handleSharePdfAttachment = async () => {
    const fileRes = lastGeneratedFile || (await handleGeneratePdf(false));
    if (!fileRes) return;
    const file = new File([fileRes.blob], fileRes.filename, { type: 'application/pdf' });
    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({
          title: `hadjjourney.com Step-by-Step Guide (${entryCity.toUpperCase()} • ${hajjType.toUpperCase()})`,
          text: 'Complete 10-page step-by-step Hajj guide PDF.',
          files: [file],
        });
        setStatusNotice('Opened native system share sheet with PDF attached.');
      } catch {
        // User cancelled share sheet
      }
    } else {
      triggerDownload(fileRes.blob, fileRes.filename);
      setStatusNotice('Direct file sharing is unavailable in this browser — downloaded the PDF file directly.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(45, 117, 158, 0.45)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        className="card"
        style={{ width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', padding: '22px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
              Export Printable Guide
            </span>
            <h3 id="pdf-modal-title" className="font-serif-display" style={{ margin: '2px 0 0', fontSize: '1.5rem', color: 'var(--bg-emerald-deep)' }}>
              On-Demand Complete Hajj PDF
            </h3>
          </div>
          <button type="button" className="pill-btn" style={{ padding: '6px 10px' }} onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        {/* Current Profile Summary */}
        <div style={{ padding: '10px 14px', borderRadius: '12px', background: 'var(--bg-sand)', fontSize: '0.82rem', marginBottom: '14px' }}>
          <strong>Included Configuration:</strong>{' '}
          {entryCity === 'madinah' ? 'Madinah (MED) Arrival' : 'Jeddah (JED) Arrival'} •{' '}
          {hajjType === 'tamattu' ? 'Hajj al-Tamattu‘' : hajjType === 'qiran' ? 'Hajj al-Qiran' : 'Hajj al-Ifrad'} •{' '}
          {genderView === 'both' ? 'Men & Women Rulings' : genderView === 'men' ? 'Men’s Rulings' : 'Women’s Rulings'} •{' '}
          {showMadhabNotes ? 'Madhab Notes Included' : 'Concise View'}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ padding: '14px', borderRadius: '12px', background: 'var(--bg-parchment)', border: '1px solid var(--border)', fontSize: '0.85rem' }}>
            Generates a formatted <strong>10-page A4 PDF</strong> covering:
            <ul style={{ margin: '6px 0 0', paddingLeft: '18px' }}>
              <li>Cover summary + Madinah vs. Jeddah entry alert + full Hijri calendar table</li>
              <li>Every stage (Pre-departure → Miqat → Makkah → 8th Mina → 9th Arafah → Muzdalifah → 10th Eid → 11th–13th Tashriq → Farewell Tawaf)</li>
              <li>Full Arabic script with tashkeel, phonetic transliteration, English translation, physical movements, and mistakes to avoid</li>
            </ul>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button
              type="button"
              className="pill-btn active"
              disabled={generating}
              onClick={() => handleGeneratePdf(true)}
            >
              {generating ? <Loader2 size={15} /> : <FileDown size={15} />}
              {generating ? 'Generating PDF...' : 'Download Complete PDF Now'}
            </button>

            <button
              type="button"
              className="pill-btn"
              disabled={generating}
              onClick={handleSharePdfAttachment}
            >
              <Share2 size={15} /> Share PDF File
            </button>

            <button
              type="button"
              className="pill-btn"
              onClick={() => window.print()}
            >
              <Printer size={15} /> Print Current View
            </button>
          </div>
        </div>

        {generating && progressMsg && (
          <div style={{ marginTop: '12px', padding: '10px 12px', borderRadius: '10px', background: 'var(--gold-soft)', fontSize: '0.82rem', fontWeight: 600, color: '#785313' }}>
            {progressMsg}
          </div>
        )}

        {statusNotice && (
          <div style={{ marginTop: '12px', padding: '10px 12px', borderRadius: '10px', background: 'var(--bg-emerald-soft)', border: '1px solid #add4ec', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '8px', color: '#256b94' }}>
            <CheckCircle2 size={16} style={{ flexShrink: 0 }} />
            <span>{statusNotice}</span>
          </div>
        )}
      </div>
    </div>
  );
};
