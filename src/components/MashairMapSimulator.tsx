import React from 'react';
import { Compass, AlertTriangle, Moon, Sun } from 'lucide-react';

interface MashairMapSimulatorProps {
  activeStage: 'mina8' | 'arafah9' | 'muzdalifah9' | 'day10' | 'tashriq';
}

const STAGE_INFO = {
  mina8: {
    title: '8th Dhul Hijjah (Yawm al-Tarwiyah): Makkah → Mina',
    badge: 'Qasr WITHOUT Jam‘ (2-2-3-2-2)',
    desc: 'Travel ~8 km east to the Tent City of Mina before Dhuhr. Pray Dhuhr, Asr, Maghrib, Isha, and 9th Fajr inside Mina at their normal times.',
  },
  arafah9: {
    title: '9th Dhul Hijjah (Day): Mina → Arafah (Wuquf Until Sunset)',
    badge: 'Dhuhr (2) + Asr (2) Combined at Dhuhr!',
    desc: 'Stay inside Arafah boundaries (NOT Wadi Uranah!). Face the Qiblah (northwest toward Makkah) with raised hands until exact sunset. Do NOT pray Maghrib in Arafah.',
  },
  muzdalifah9: {
    title: '9th Night → 10th Dawn: Arafah → Muzdalifah',
    badge: 'Maghrib (3) + Isha (2) Combined Upon Arrival',
    desc: 'Move calmly after sunset to Muzdalifah. Combine Maghrib & Isha, sleep under open sky, collect pebbles, pray Fajr early, and stand at Mash‘ar al-Haram until bright pre-sunrise.',
  },
  day10: {
    title: '10th Dhul Hijjah (Yawm al-Nahr): Muzdalifah → Mina → Makkah → Mina',
    badge: 'Aqabah → Hady → Halq → Tawaf al-Ifadah',
    desc: 'Before sunrise, head to Mina to stone Jamarah al-Aqabah (7 pebbles), offer Hady, shave/trim, go to Makkah for Tawaf al-Ifadah (+ Sa‘i for Tamattu‘), and return to Mina.',
  },
  tashriq: {
    title: '11th–13th Dhul Hijjah: Overnight in Mina & Stoning All 3 Jamarat',
    badge: 'After Zawal: Small → Middle → Large (21/day)',
    desc: 'Sleep in Mina (Mabit). After solar noon each day, stone Small (+ Qiblah du‘a), Middle (+ Qiblah du‘a), and Large (no du‘a). Depart 12th before sunset or stay for 13th.',
  },
};

export const MashairMapSimulator: React.FC<MashairMapSimulatorProps> = ({ activeStage }) => {
  const info = STAGE_INFO[activeStage];

  return (
    <div className="card" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
            Sacred Sites Route Map (Al-Mashair al-Muqaddasah)
          </span>
          <h3 className="font-serif-display" style={{ margin: '2px 0 0', fontSize: '1.4rem', color: 'var(--bg-emerald-deep)' }}>
            {info.title}
          </h3>
        </div>
        <span style={{ background: 'var(--bg-emerald-deep)', color: '#fff', padding: '5px 12px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 700 }}>
          {info.badge}
        </span>
      </div>

      <div style={{ background: '#F6F1E3', borderRadius: '16px', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <svg viewBox="0 0 660 250" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <marker id="routeArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#256b94" />
            </marker>
            <marker id="routeArrowGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#B88B3A" />
            </marker>
          </defs>

          {/* Topographic contour hints */}
          <rect x="0" y="0" width="660" height="250" fill="#F5EFE2" />
          <path d="M 0,40 Q 160,15 320,45 T 660,35" fill="none" stroke="#E5DCC7" strokeWidth="1.5" />
          <path d="M 0,215 Q 200,190 420,220 T 660,205" fill="none" stroke="#E5DCC7" strokeWidth="1.5" />

          {/* Makkah / Haram */}
          <g transform="translate(65, 130)">
            <circle r="32" fill={activeStage === 'day10' ? 'rgba(184,139,58,0.18)' : '#EFE7D4'} stroke="#181A18" strokeWidth="2" />
            <rect x="-8" y="-8" width="16" height="16" fill="#181A18" stroke="#D4A853" strokeWidth="1.8" />
            <text x="0" y="47" textAnchor="middle" fontSize="11" fontWeight="800" fill="#181A18">MAKKAH</text>
            <text x="0" y="59" textAnchor="middle" fontSize="8.5" fill="#5A655F">Masjid al-Haram</text>
          </g>

          {/* Jamarat Bridge (West edge of Mina) */}
          <g transform="translate(178, 130)">
            <rect x="-26" y="-22" width="52" height="44" rx="8" fill={activeStage === 'day10' || activeStage === 'tashriq' ? '#256B94' : '#fff'} stroke="#256B94" strokeWidth="2" />
            <circle cx="-12" cy="0" r="4" fill="#D4A853" />
            <circle cx="0" cy="0" r="4" fill="#D4A853" />
            <circle cx="12" cy="0" r="4" fill="#D4A853" />
            <text x="0" y="36" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#256B94">JAMARAT</text>
            <text x="0" y="47" textAnchor="middle" fontSize="8" fill="#5A655F">3 Pillars</text>
          </g>

          {/* Mina Tent City */}
          <g transform="translate(268, 130)">
            <rect
              x="-44"
              y="-36"
              width="88"
              height="72"
              rx="14"
              fill={activeStage === 'mina8' || activeStage === 'tashriq' ? 'rgba(45,117,158,0.14)' : '#FDFBF5'}
              stroke={activeStage === 'mina8' || activeStage === 'tashriq' ? '#256B94' : '#B8A98E'}
              strokeWidth={activeStage === 'mina8' || activeStage === 'tashriq' ? '2.8' : '1.8'}
            />
            <text x="0" y="-6" textAnchor="middle" fontSize="12" fontWeight="800" fill="#256B94">MINA</text>
            <text x="0" y="8" textAnchor="middle" fontSize="8.5" fill="#5A655F">8th, 10th–13th</text>
            <text x="0" y="20" textAnchor="middle" fontSize="8" fill="#8A621C">~8 km E of Makkah</text>
          </g>

          {/* Wadi Muhassir */}
          <line x1="340" y1="68" x2="340" y2="192" stroke="#9E2A2B" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="340" y="58" textAnchor="middle" fontSize="8" fontWeight="700" fill="#9E2A2B">Wadi Muhassir</text>

          {/* Muzdalifah */}
          <g transform="translate(415, 130)">
            <rect
              x="-46"
              y="-36"
              width="92"
              height="72"
              rx="14"
              fill={activeStage === 'muzdalifah9' ? 'rgba(45,117,158,0.18)' : '#FDFBF5'}
              stroke={activeStage === 'muzdalifah9' ? '#256B94' : '#B8A98E'}
              strokeWidth={activeStage === 'muzdalifah9' ? '2.8' : '1.8'}
            />
            <text x="0" y="-6" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#256B94">MUZDALIFAH</text>
            <text x="0" y="8" textAnchor="middle" fontSize="8.5" fill="#5A655F">9th Night → Fajr</text>
            <text x="0" y="20" textAnchor="middle" fontSize="8" fill="#8A621C">Mash‘ar al-Haram</text>
          </g>

          {/* Wadi Uranah warning */}
          <rect x="480" y="76" width="22" height="108" fill="rgba(158, 42, 43, 0.14)" stroke="#9e2a2b" strokeWidth="1" strokeDasharray="3 2" />
          <text x="491" y="65" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#9e2a2b">Wadi Uranah</text>
          <text x="491" y="198" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#9e2a2b">(OUTSIDE!)</text>

          {/* Arafah */}
          <g transform="translate(574, 130)">
            <rect
              x="-58"
              y="-44"
              width="116"
              height="88"
              rx="16"
              fill={activeStage === 'arafah9' ? 'rgba(184,139,58,0.2)' : '#FDFBF5'}
              stroke={activeStage === 'arafah9' ? '#B88B3A' : '#B8A98E'}
              strokeWidth={activeStage === 'arafah9' ? '3' : '1.8'}
            />
            {/* Jabal al-Rahmah icon */}
            <path d="M 24,-22 L 36,-36 L 48,-22 Z" fill="#C4B497" />
            <text x="36" y="-12" textAnchor="middle" fontSize="7" fontWeight="700" fill="#5A4520">Jabal Rahmah</text>

            <text x="-20" y="-2" textAnchor="middle" fontSize="12" fontWeight="800" fill="#256B94">ARAFAH</text>
            <text x="-12" y="13" textAnchor="middle" fontSize="8.3" fill="#5A655F">9th Day until Sunset</text>
            <text x="-12" y="26" textAnchor="middle" fontSize="8" fontWeight="700" fill="#8A621C">◀ Face Qiblah (NW)</text>
          </g>

          {/* Route Arrows based on Active Stage */}
          {activeStage === 'mina8' && (
            <path d="M 98,118 Q 160,82 222,115" fill="none" stroke="#256B94" strokeWidth="3.2" markerEnd="url(#routeArrow)" />
          )}
          {activeStage === 'arafah9' && (
            <path d="M 314,104 Q 415,50 515,104" fill="none" stroke="#B88B3A" strokeWidth="3.5" markerEnd="url(#routeArrowGold)" />
          )}
          {activeStage === 'muzdalifah9' && (
            <path d="M 516,130 L 465,130" fill="none" stroke="#256B94" strokeWidth="3.5" markerEnd="url(#routeArrow)" />
          )}
          {activeStage === 'day10' && (
            <>
              <path d="M 368,125 L 208,125" fill="none" stroke="#256B94" strokeWidth="3" markerEnd="url(#routeArrow)" />
              <path d="M 150,118 Q 120,85 92,108" fill="none" stroke="#B88B3A" strokeWidth="2.8" markerEnd="url(#routeArrowGold)" />
              <path d="M 92,162 Q 178,236 258,170" fill="none" stroke="#256B94" strokeWidth="2.5" strokeDasharray="5 3" markerEnd="url(#routeArrow)" />
            </>
          )}
          {activeStage === 'tashriq' && (
            <path d="M 224,130 L 206,130" fill="none" stroke="#256B94" strokeWidth="3.5" markerEnd="url(#routeArrow)" />
          )}
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px', marginTop: '12px', fontSize: '0.83rem' }}>
        <div style={{ padding: '10px 12px', borderRadius: '12px', background: 'var(--bg-sand)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--bg-emerald-deep)', marginBottom: '3px' }}>
            {activeStage === 'muzdalifah9' ? <Moon size={15} /> : <Sun size={15} />} Stage Summary
          </div>
          {info.desc}
        </div>
        {activeStage === 'arafah9' && (
          <div style={{ padding: '10px 12px', borderRadius: '12px', background: 'var(--danger-soft)', border: '1px solid #e7b5b5' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#9e2a2b', marginBottom: '3px' }}>
              <AlertTriangle size={15} /> Wadi Uranah & Qiblah Cue
            </div>
            The front half of Masjid Namirah sits inside <strong>Wadi Uranah</strong> (outside Arafah). Verify boundary signs, and face the <strong>Qiblah</strong> (toward Makkah), not Jabal al-Rahmah!
          </div>
        )}
        {activeStage === 'muzdalifah9' && (
          <div style={{ padding: '10px 12px', borderRadius: '12px', background: 'var(--gold-soft)', border: '1px solid #e6d3a5' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#8a621c', marginBottom: '3px' }}>
              <Compass size={15} /> Pebble & Open Sky Note
            </div>
            Collect 7 chickpea-sized pebbles for the 10th (or 49/70 total). At Fajr, stand facing Qiblah at Mash‘ar al-Haram making du‘a until bright pre-sunrise.
          </div>
        )}
      </div>
    </div>
  );
};
