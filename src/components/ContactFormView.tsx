import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Mail,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import { EntryCity, HajjType } from '../data/hajjData';

interface ContactFormViewProps {
  entryCity: EntryCity;
  hajjType: HajjType;
}

const TOPICS = [
  'General Question about Hajj',
  'Madinah vs. Jeddah / Miqat Question',
  'Hajj Type (Tamattu‘ / Qiran / Ifrad)',
  'Scholarly / Content Feedback',
  'Group / Educator Partnership',
];

const DEFAULT_CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/admin@hadjjourney.com';

export const ContactFormView: React.FC<ContactFormViewProps> = ({ entryCity, hajjType }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedFallback, setCopiedFallback] = useState(false);

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || DEFAULT_CONTACT_ENDPOINT;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitted(false);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill out your name, email address, and message.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          arrival_route: entryCity === 'madinah' ? 'Madinah (MED)' : 'Jeddah (JED)',
          hajj_type: hajjType,
          message: message.trim(),
          _subject: `[hadjjourney.com] ${topic} — from ${name.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && data.success === 'false')) {
        throw new Error(data?.message || `Delivery service responded with status ${response.status}`);
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setErrorMsg(
        `Could not submit form automatically (${err instanceof Error ? err.message : 'network error'}). You can copy your message below and send it directly to admin@hadjjourney.com.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyFallback = () => {
    const text = `To: admin@hadjjourney.com\nSubject: [hadjjourney.com] ${topic}\nName: ${name}\nEmail: ${email}\nRoute: ${entryCity} | Nusuk: ${hajjType}\n\n${message}`;
    navigator.clipboard?.writeText(text);
    setCopiedFallback(true);
    setTimeout(() => setCopiedFallback(false), 1800);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px', alignItems: 'start' }}>
      {/* Contact Form Card */}
      <div className="card" style={{ padding: '24px' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
          Direct Inquiry • hadjjourney.com
        </span>
        <h2 className="font-serif-display" style={{ margin: '4px 0 6px', fontSize: '1.7rem', color: 'var(--bg-emerald-deep)' }}>
          Contact Us
        </h2>
        <p style={{ margin: '0 0 16px', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
          Have a question about the Hajj steps, Madinah vs. Jeddah Miqat routing, or suggestions for <strong>hadjjourney.com</strong>? Submit your details below to send directly to <strong>admin@hadjjourney.com</strong>.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
          <div>
            <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--bg-emerald-deep)', marginBottom: '4px' }}>
              Your Name *
            </label>
            <input
              id="contact-name"
              type="text"
              required
              placeholder="e.g., Abdullah Rahman"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '10px',
                border: '1px solid var(--border)',
                fontSize: '0.9rem',
                background: '#fff',
              }}
            />
          </div>

          <div>
            <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--bg-emerald-deep)', marginBottom: '4px' }}>
              Your Email Address *
            </label>
            <input
              id="contact-email"
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '10px',
                border: '1px solid var(--border)',
                fontSize: '0.9rem',
                background: '#fff',
              }}
            />
          </div>

          <div>
            <label htmlFor="contact-topic" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--bg-emerald-deep)', marginBottom: '4px' }}>
              Topic
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '10px',
                border: '1px solid var(--border)',
                fontSize: '0.9rem',
                background: '#fff',
              }}
            >
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div style={{ padding: '9px 12px', borderRadius: '10px', background: 'var(--bg-sand)', fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
            Included context: <strong>{entryCity === 'madinah' ? 'Madinah (MED) Arrival' : 'Jeddah (JED) Arrival'}</strong> •{' '}
            <strong>{hajjType.toUpperCase()}</strong>
          </div>

          <div>
            <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--bg-emerald-deep)', marginBottom: '4px' }}>
              Message *
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              placeholder="Write your question, feedback, or details here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '10px',
                border: '1px solid var(--border)',
                fontSize: '0.9rem',
                background: '#fff',
                resize: 'vertical',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <button
            type="submit"
            className="pill-btn active"
            disabled={submitting}
            style={{ justifyContent: 'center', padding: '11px 18px', fontSize: '0.92rem' }}
          >
            {submitting ? <Loader2 size={16} /> : <Send size={16} />}
            {submitting ? 'Sending to admin@hadjjourney.com...' : 'Send Message to admin@hadjjourney.com'}
          </button>
        </form>

        {submitted && (
          <div style={{ marginTop: '14px', padding: '12px 14px', borderRadius: '12px', background: 'var(--bg-emerald-soft)', border: '1px solid #add4ec', color: '#256b94', fontSize: '0.85rem', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
            <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Message sent!</strong> Your details have been submitted to <strong>admin@hadjjourney.com</strong>.
            </div>
          </div>
        )}

        {errorMsg && (
          <div style={{ marginTop: '14px', padding: '12px 14px', borderRadius: '12px', background: 'var(--danger-soft)', border: '1px solid #e7b5b5', color: '#7a1c1d', fontSize: '0.84rem' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', marginBottom: '8px' }}>
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{errorMsg}</span>
            </div>
            <button type="button" className="pill-btn" style={{ fontSize: '0.78rem' }} onClick={handleCopyFallback}>
              {copiedFallback ? <Check size={14} color="#256b94" /> : <Copy size={14} />}
              {copiedFallback ? 'Copied Message' : 'Copy Message Details'}
            </button>
          </div>
        )}
      </div>

      {/* Info & Delivery Card */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div className="card" style={{ padding: '20px', background: 'var(--bg-sand)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, color: 'var(--bg-emerald-deep)', marginBottom: '8px' }}>
            <Mail size={18} color="var(--gold)" /> Recipient Address
          </div>
          <p style={{ margin: '0 0 8px', fontSize: '0.9rem' }}>
            All submissions from this contact form are routed directly to:
          </p>
          <div style={{ padding: '10px 14px', borderRadius: '10px', background: '#fff', border: '1px solid var(--border)', fontWeight: 700, color: 'var(--bg-emerald-deep)', fontSize: '0.95rem' }}>
            admin@hadjjourney.com
          </div>
        </div>

        <div className="card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, color: 'var(--bg-emerald-deep)', marginBottom: '8px' }}>
            <ShieldCheck size={18} color="var(--gold)" /> Official Nusuk Portal &amp; Inquiry Support
          </div>
          <p style={{ margin: '0 0 10px', fontSize: '0.84rem', color: 'var(--ink-muted)', lineHeight: 1.65 }}>
            For official government Hajj visas, Rawdah bookings, and Mashair camp allocations, always verify through the Kingdom of Saudi Arabia’s official portal:
          </p>
          <a
            href="https://www.nusuk.sa"
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn active"
            style={{ textDecoration: 'none', marginBottom: '12px', fontSize: '0.82rem' }}
          >
            Visit Official Nusuk Portal (nusuk.sa)
          </a>
          <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-muted)', lineHeight: 1.6 }}>
            When emailing <strong>hadjjourney.com</strong>, your currently selected arrival city and Nusuk context are automatically attached so our team can respond accurately.
          </p>
        </div>
      </div>
    </div>
  );
};
