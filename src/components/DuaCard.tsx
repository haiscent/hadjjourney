import React, { useEffect, useRef, useState } from 'react';
import { Copy, Check, BookOpen, Volume2, Square } from 'lucide-react';
import { DuaItem } from '../data/hajjData';

interface DuaCardProps {
  dua: DuaItem;
  highlightBadge?: string;
}

export const DuaCard: React.FC<DuaCardProps> = ({ dua, highlightBadge }) => {
  const [copied, setCopied] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleCopy = () => {
    const text = `${dua.title}\n${dua.arabic}\n${dua.transliteration}\n"${dua.translation}"`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSpeakArabic = () => {
    if (playing && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setPlaying(false);
      return;
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const audio = new Audio(`/audio/duas/${dua.id}.mp3`);
    audioRef.current = audio;
    audio.onended = () => setPlaying(false);
    audio.onerror = () => setPlaying(false);
    setPlaying(true);
    audio.play().catch(() => setPlaying(false));
  };

  return (
    <div
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #FBF8F1 100%)',
        border: '1px solid var(--border)',
        borderLeft: '4px solid var(--gold)',
        borderRadius: '14px',
        padding: '16px 18px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', flexWrap: 'wrap' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 800, fontSize: '0.96rem', color: 'var(--bg-emerald-deep)' }}>{dua.title}</span>
            {highlightBadge && (
              <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', background: 'var(--bg-emerald-soft)', color: '#256b94' }}>
                {highlightBadge}
              </span>
            )}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '2px' }}>{dua.occasion}</div>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            className={`pill-btn ${playing ? 'active-gold' : ''}`}
            style={{ padding: '4px 10px', fontSize: '0.74rem' }}
            title="Listen to natural Arabic recitation"
            onClick={handleSpeakArabic}
          >
            {playing ? <Square size={12} /> : <Volume2 size={13} />}
            {playing ? 'Stop' : 'Listen'}
          </button>
          <button
            type="button"
            className="pill-btn"
            style={{ padding: '4px 10px', fontSize: '0.74rem' }}
            onClick={handleCopy}
          >
            {copied ? <Check size={13} color="#256b94" /> : <Copy size={13} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Arabic */}
      <div
        className="font-arabic"
        style={{
          fontSize: '1.52rem',
          color: '#141B17',
          background: '#F6F0E2',
          padding: '12px 16px',
          borderRadius: '10px',
          textAlign: 'right',
        }}
      >
        {dua.arabic}
      </div>

      {/* Transliteration */}
      <div style={{ fontSize: '0.88rem', color: '#2b6d94', fontStyle: 'italic', fontWeight: 600 }}>
        {dua.transliteration}
      </div>

      {/* Translation */}
      <div style={{ fontSize: '0.86rem', color: 'var(--ink)' }}>
        “{dua.translation}”
      </div>

      {/* Etiquette */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '0.78rem', color: 'var(--ink-muted)', borderTop: '1px dashed var(--border)', paddingTop: '8px' }}>
        <BookOpen size={14} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--gold)' }} />
        <span><strong>How to recite:</strong> {dua.howToRecite}</span>
      </div>
    </div>
  );
};
