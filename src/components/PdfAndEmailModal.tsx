import React, { useEffect, useState } from 'react';
import {
  FileDown,
  Mail,
  X,
  CheckCircle2,
  Printer,
  Share2,
  Copy,
  Check,
  ExternalLink,
  Loader2,
  Send,
} from 'lucide-react';
import { EntryCity, GenderView, HajjType } from '../data/hajjData';
import { buildPlainTextEmailGuide, generateHajjPdf } from '../utils/hajjPdfGenerator';

interface PdfAndEmailModalProps {
  isOpen: boolean;
  initialMode: 'pdf' | 'email';
  onClose: () => void;
  entryCity: EntryCity;
  hajjType: HajjType;
  genderView: GenderView;
  showMadhabNotes: boolean;
}

export const PdfAndEmailModal: React.FC<PdfAndEmailModalProps> = ({
  isOpen,
  initialMode,
  onClose,
  entryCity,
  hajjType,
  genderView,
  showMadhabNotes,
}) => {
  const [activeTab, setActiveTab] = useState<'pdf' | 'email'>(initialMode);
  const [recipientEmail, setRecipientEmail] = useState('');
  const [subject, setSubject] = useState(
    `hadjjourney.com Step-by-Step Hajj Guide (${entryCity === 'madinah' ? 'Madinah Route' : 'Jeddah Route'} • ${hajjType.toUpperCase()})`
  );
  const [includeDuasInEmail, setIncludeDuasInEmail] = useState(true);
  const [autoDownloadPdfOnEmail, setAutoDownloadPdfOnEmail] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [lastGeneratedFile, setLastGeneratedFile] = useState<{ blob: Blob; filename: string } | null>(null);
  const [copiedEmailBody, setCopiedEmailBody] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialMode);
      setStatusNotice(null);
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    setSubject(
      `hadjjourney.com Step-by-Step Hajj Guide (${entryCity === 'madinah' ? 'Madinah Route' : 'Jeddah Route'} • ${hajjType.toUpperCase()})`
    );
    setLastGeneratedFile(null);
  }, [entryCity, hajjType]);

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
          title: subject,
          text: 'Step-by-step Hajj guide PDF attached.',
          files: [file],
        });
        setStatusNotice('Opened native system share sheet with PDF attached.');
      } catch {
        // User cancelled share sheet
      }
    } else {
      triggerDownload(fileRes.blob, fileRes.filename);
      setStatusNotice('Your browser does not support direct file sharing — downloaded the PDF so you can attach it directly.');
    }
  };

  const buildEmailBody = () => {
    const raw = buildPlainTextEmailGuide(entryCity, hajjType, includeDuasInEmail);
    // Keep URL-safe length for mailto/Gmail URLs while preserving all 9 stages clearly
    return raw.length > 6500 ? `${raw.slice(0, 6400)}\n\n[Full Arabic script & tables are in the attached PDF]` : raw;
  };

  const handleOpenMailClient = async (provider: 'mailto' | 'gmail') => {
    if (autoDownloadPdfOnEmail) {
      const res = lastGeneratedFile || (await handleGeneratePdf(false));
      if (res) {
        triggerDownload(res.blob, res.filename);
      }
    }

    const body = buildEmailBody();
    const to = recipientEmail.trim();

    if (provider === 'gmail') {
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      setStatusNotice(
        autoDownloadPdfOnEmail
          ? 'Opened Gmail compose & downloaded the PDF — drag the downloaded PDF into Gmail to attach it.'
          : 'Opened Gmail compose pre-filled with your step-by-step Hajj guide.'
      );
    } else {
      const mailtoUrl = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      setStatusNotice(
        autoDownloadPdfOnEmail
          ? 'Opened your default email app & downloaded the PDF so you can attach it.'
          : 'Opened your default email app pre-filled with your step-by-step Hajj guide.'
      );
    }
  };

  const handleCopyBody = () => {
    navigator.clipboard?.writeText(buildPlainTextEmailGuide(entryCity, hajjType, includeDuasInEmail));
    setCopiedEmailBody(true);
    setTimeout(() => setCopiedEmailBody(false), 1800);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(11, 59, 46, 0.55)',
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
        style={{ width: '100%', maxWidth: '640px', maxHeight: '90vh', overflowY: 'auto', padding: '22px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
              Export & Share Your Hajj Guide
            </span>
            <h3 className="font-serif-display" style={{ margin: '2px 0 0', fontSize: '1.5rem', color: 'var(--bg-emerald-deep)' }}>
              On-Demand Complete Hajj PDF & Direct Email
            </h3>
          </div>
          <button type="button" className="pill-btn" style={{ padding: '6px 10px' }} onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        {/* Modal Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <button
            type="button"
            className={`pill-btn ${activeTab === 'pdf' ? 'active' : ''}`}
            onClick={() => setActiveTab('pdf')}
          >
            <FileDown size={15} /> Step-by-Step PDF
          </button>
          <button
            type="button"
            className={`pill-btn ${activeTab === 'email' ? 'active' : ''}`}
            onClick={() => setActiveTab('email')}
          >
            <Mail size={15} /> Email Directly to User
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

        {activeTab === 'pdf' ? (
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
                <Share2 size={15} /> Share / Mail PDF File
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
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--bg-emerald-deep)', marginBottom: '4px' }}>
                Recipient Email Address
              </label>
              <input
                type="email"
                placeholder="pilgrim@example.com"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: '1px solid var(--border)',
                  fontSize: '0.88rem',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--bg-emerald-deep)', marginBottom: '4px' }}>
                Email Subject
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: '1px solid var(--border)',
                  fontSize: '0.86rem',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.83rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={includeDuasInEmail}
                  onChange={(e) => setIncludeDuasInEmail(e.target.checked)}
                />
                Include key du‘as & transliterations directly in the email body
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={autoDownloadPdfOnEmail}
                  onChange={(e) => setAutoDownloadPdfOnEmail(e.target.checked)}
                />
                Automatically generate & download the full 10-page PDF so I can attach it
              </label>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
              <button
                type="button"
                className="pill-btn active"
                disabled={generating}
                onClick={() => handleOpenMailClient('gmail')}
              >
                <ExternalLink size={15} /> Email via Gmail
              </button>

              <button
                type="button"
                className="pill-btn active-gold"
                disabled={generating}
                onClick={() => handleOpenMailClient('mailto')}
              >
                <Send size={15} /> Open in Mail App
              </button>

              <button
                type="button"
                className="pill-btn"
                disabled={generating}
                onClick={handleSharePdfAttachment}
              >
                <Share2 size={15} /> Share PDF Attachment
              </button>

              <button type="button" className="pill-btn" onClick={handleCopyBody}>
                {copiedEmailBody ? <Check size={15} color="#0b3b2e" /> : <Copy size={15} />}
                {copiedEmailBody ? 'Copied Text' : 'Copy Full Guide Text'}
              </button>
            </div>
          </div>
        )}

        {generating && progressMsg && (
          <div style={{ marginTop: '12px', padding: '10px 12px', borderRadius: '10px', background: 'var(--gold-soft)', fontSize: '0.82rem', fontWeight: 600, color: '#785313' }}>
            {progressMsg}
          </div>
        )}

        {statusNotice && (
          <div style={{ marginTop: '12px', padding: '10px 12px', borderRadius: '10px', background: 'var(--bg-emerald-soft)', border: '1px solid #b7d8cb', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '8px', color: '#0b3b2e' }}>
            <CheckCircle2 size={16} style={{ flexShrink: 0 }} />
            <span>{statusNotice}</span>
          </div>
        )}
      </div>
    </div>
  );
};
