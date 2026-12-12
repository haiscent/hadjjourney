import React, { useState } from 'react';
import { ShieldAlert, Check, Ban, User } from 'lucide-react';
import { GenderView } from '../data/hajjData';

interface IhramPostureGuideProps {
  genderView: GenderView;
}

export const IhramPostureGuide: React.FC<IhramPostureGuideProps> = ({ genderView }) => {
  const [menMode, setMenMode] = useState<'miqat' | 'tawaf'>('miqat');

  const showMen = genderView === 'both' || genderView === 'men';
  const showWomen = genderView === 'both' || genderView === 'women';

  return (
    <div className="card" style={{ padding: '20px', marginTop: '16px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
            Visual Ihram Clothing & Prohibitions Guide
          </span>
          <h3 className="font-serif-display" style={{ margin: '2px 0 0', fontSize: '1.35rem', color: 'var(--bg-emerald-deep)' }}>
            How to Wear Ihram & What Is Forbidden (Mahzurat al-Ihram)
          </h3>
        </div>
        {showMen && (
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              className={`pill-btn ${menMode === 'miqat' ? 'active' : ''}`}
              style={{ fontSize: '0.78rem', padding: '5px 11px' }}
              onClick={() => setMenMode('miqat')}
            >
              At Miqat & Prayers (Both Shoulders Covered)
            </button>
            <button
              type="button"
              className={`pill-btn ${menMode === 'tawaf' ? 'active-gold' : ''}`}
              style={{ fontSize: '0.78rem', padding: '5px 11px' }}
              onClick={() => setMenMode('tawaf')}
            >
              During Tawaf Only (Idtiba‘)
            </button>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: showMen && showWomen ? 'repeat(auto-fit, minmax(230px, 1fr))' : '1fr', gap: '14px' }}>
        {showMen && (
          <div style={{ background: 'var(--bg-sand)', borderRadius: '14px', padding: '14px', border: '1px solid var(--border)', display: 'flex', gap: '14px', alignItems: 'center' }}>
            <svg viewBox="0 0 120 175" style={{ width: '105px', flexShrink: 0 }}>
              {/* Head (uncovered) */}
              <circle cx="60" cy="24" r="14" fill="#E8C6A8" stroke="#8F6B4E" strokeWidth="1.5" />
              <path d="M 48,18 Q 60,10 72,18" fill="none" stroke="#3B2F2F" strokeWidth="3" />
              {/* Neck & Torso */}
              <rect x="42" y="40" width="36" height="48" rx="6" fill="#E8C6A8" />
              {/* Arms */}
              <rect x="26" y="42" width="14" height="44" rx="6" fill="#E8C6A8" />
              <rect x="80" y="42" width="14" height="44" rx="6" fill="#E8C6A8" />
              {/* Rida (Upper cloth) */}
              {menMode === 'miqat' ? (
                <path d="M 36,40 L 84,40 L 82,88 L 38,88 Z" fill="#FFFFFF" stroke="#C9C0AF" strokeWidth="1.8" />
              ) : (
                <>
                  {/* Idtiba: right shoulder bare (viewer's left side), passed under right arm over left shoulder */}
                  <path d="M 56,40 L 84,40 L 82,88 L 38,88 L 38,62 Z" fill="#FFFFFF" stroke="#B88B3A" strokeWidth="2" />
                  <text x="27" y="34" fontSize="8" fontWeight="800" fill="#9e2a2b">Right bare</text>
                </>
              )}
              {/* Belt */}
              <rect x="38" y="84" width="44" height="6" rx="2" fill="#5A655F" />
              {/* Izar (Lower cloth) */}
              <path d="M 38,90 L 82,90 L 84,146 L 36,146 Z" fill="#FFFFFF" stroke="#C9C0AF" strokeWidth="1.8" />
              {/* Legs & Sandals exposing instep/ankles */}
              <rect x="44" y="146" width="11" height="16" fill="#E8C6A8" />
              <rect x="65" y="146" width="11" height="16" fill="#E8C6A8" />
              <path d="M 41,162 L 58,162 L 58,166 L 41,166 Z" fill="#4A3828" />
              <path d="M 62,162 L 79,162 L 79,166 L 62,166 Z" fill="#4A3828" />
            </svg>
            <div style={{ fontSize: '0.82rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--bg-emerald-deep)', marginBottom: '4px' }}>
                <User size={15} /> Men’s Ihram ({menMode === 'miqat' ? 'Normal State' : 'Idtiba‘ — Tawaf Only'})
              </div>
              <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <li>2 unstitched cloths: <strong>Izar</strong> (lower) & <strong>Rida</strong> (upper).</li>
                <li><strong>Head & face bare</strong> (shade via umbrella/tent is allowed).</li>
                <li>{menMode === 'miqat' ? 'Keep BOTH shoulders covered at Miqat, during prayers, and in Mina/Arafah.' : 'Uncover right shoulder ONLY during Tawaf followed by Sa‘i; cover again for 2 rak‘ahs!'}</li>
                <li>Sandals must expose ankle bones & top of foot.</li>
              </ul>
            </div>
          </div>
        )}

        {showWomen && (
          <div style={{ background: 'var(--bg-sand)', borderRadius: '14px', padding: '14px', border: '1px solid var(--border)', display: 'flex', gap: '14px', alignItems: 'center' }}>
            <svg viewBox="0 0 144 175" style={{ width: '118px', flexShrink: 0 }}>
              {/* Hijab framing uncovered face */}
              <path d="M 40,26 Q 60,4 80,26 L 88,68 Q 60,76 32,68 Z" fill="#356687" />
              {/* Uncovered face */}
              <ellipse cx="60" cy="28" rx="10" ry="12" fill="#E8C6A8" />
              <text x="86" y="25" fontSize="8.2" fontWeight="700" fill="#256B94">Face bare</text>
              {/* Loose abaya / modest dress */}
              <path d="M 35,54 L 85,54 L 94,154 L 26,154 Z" fill="#4B7D9E" stroke="#256B94" strokeWidth="1.5" />
              {/* Bare hands */}
              <circle cx="30" cy="100" r="5" fill="#E8C6A8" />
              <circle cx="90" cy="100" r="5" fill="#E8C6A8" />
              <text x="97" y="104" fontSize="8" fontWeight="700" fill="#256B94">No gloves</text>
              {/* Comfortable closed shoes + socks */}
              <rect x="44" y="154" width="13" height="11" rx="4" fill="#1E2421" />
              <rect x="63" y="154" width="13" height="11" rx="4" fill="#1E2421" />
            </svg>
            <div style={{ fontSize: '0.82rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--bg-emerald-deep)', marginBottom: '4px' }}>
                <User size={15} /> Women’s Ihram
              </div>
              <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <li>Wear any modest, loose, stitched clothing (need not be white).</li>
                <li><strong>No stitched Niqab</strong> on face and <strong>no gloves</strong> on hands.</li>
                <li>Cover hair with hijab; may drape cloth briefly over face if non-mahram men pass closely.</li>
                <li>Regular comfortable socks and closed walking shoes are completely permitted.</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Prohibited vs Permitted */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginTop: '14px' }}>
        <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'var(--danger-soft)', border: '1px solid #e7b5b5', fontSize: '0.82rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#9e2a2b', marginBottom: '6px' }}>
            <Ban size={15} /> Forbidden While in Ihram (Mahzurat)
          </div>
          <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <li>Applying perfume, scented soap, lotion, or scented wet wipes.</li>
            <li>Cutting/plucking hair or clipping nails intentionally.</li>
            <li>Men: stitched/fitted garments (underwear, shirts, socks, caps).</li>
            <li>Women: stitched face veil (niqab) or gloves.</li>
            <li>Hunting land animals, marital intimacy/foreplay, marriage proposals/contracts, and quarreling.</li>
          </ul>
        </div>

        <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'var(--bg-emerald-soft)', border: '1px solid #add4ec', fontSize: '0.82rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#256b94', marginBottom: '6px' }}>
            <Check size={15} /> Permitted in Ihram (Common Misconceptions)
          </div>
          <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <li>Bathing/showering with <strong>unscented</strong> soap and brushing teeth.</li>
            <li>Changing into a clean spare set of Ihram cloths if soiled.</li>
            <li>Using an umbrella, sunglasses, wristwatch, waist belt, safety pins, and medical bandages.</li>
            <li>Accidental hair falling while gently washing or scratching without pulling.</li>
          </ul>
        </div>
      </div>
      <div style={{ marginTop: '10px', fontSize: '0.78rem', color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <ShieldAlert size={14} color="var(--gold)" /> If someone forgets or is ignorant of a prohibition (e.g., accidentally uses scented soap), stop immediately upon remembering — majority consensus holds there is no penalty (Fidyah) for forgetfulness.
      </div>
    </div>
  );
};
