import React, { useState } from 'react';
import { RotateCcw, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

interface JamaratSimulatorProps {
  dayMode: 'day10' | 'tashriq';
}

export const JamaratSimulator: React.FC<JamaratSimulatorProps> = ({ dayMode }) => {
  // For Day 10: only Jamarah al-Kubra (Aqabah)
  // For Tashriq (11-13): Sughra -> Wusta -> Kubra
  const [activePillar, setActivePillar] = useState<'sughra' | 'wusta' | 'kubra'>(
    dayMode === 'day10' ? 'kubra' : 'sughra'
  );
  const [counts, setCounts] = useState<{ sughra: number; wusta: number; kubra: number }>({
    sughra: 0,
    wusta: 0,
    kubra: 0,
  });
  const [stayFor13th, setStayFor13th] = useState<boolean>(false);

  const currentCount = counts[activePillar];

  const handleThrow = () => {
    if (currentCount >= 7) return;
    setCounts((prev) => ({
      ...prev,
      [activePillar]: prev[activePillar] + 1,
    }));
  };

  const handleReset = () => {
    setCounts({ sughra: 0, wusta: 0, kubra: 0 });
    setActivePillar(dayMode === 'day10' ? 'kubra' : 'sughra');
  };

  const pillarMeta = {
    sughra: {
      name: '1. Al-Jamarah al-Sughra (Small)',
      afterAction: 'Move slightly ahead & aside out of the stream, face the QIBLAH, raise hands, and make a LONG Du‘a!',
      duaPause: true,
    },
    wusta: {
      name: '2. Al-Jamarah al-Wusta (Middle)',
      afterAction: 'Move slightly aside to the left, face the QIBLAH, raise hands, and make a LONG Du‘a!',
      duaPause: true,
    },
    kubra: {
      name: dayMode === 'day10' ? 'Al-Jamarah al-Kubra (Al-Aqabah — ONLY Pillar on 10th)' : '3. Al-Jamarah al-Kubra (Al-Aqabah / Large)',
      afterAction:
        dayMode === 'day10'
          ? 'STOP reciting Talbiyah on the 1st pebble! Walk away immediately after the 7th pebble — NO Du‘a pause here!'
          : 'Walk away immediately after the 7th pebble — do NOT stop for Du‘a after Al-Aqabah!',
      duaPause: false,
    },
  };

  const activeInfo = pillarMeta[activePillar];

  return (
    <div className="card" style={{ padding: '20px', marginTop: '16px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
            Interactive Rami al-Jamarat Simulator
          </span>
          <h3 className="font-serif-display" style={{ margin: '2px 0 0', fontSize: '1.35rem', color: 'var(--bg-emerald-deep)' }}>
            {dayMode === 'day10'
              ? '10th Dhul Hijjah: Stone Jamarah al-Aqabah ONLY (7 Pebbles)'
              : '11th–13th Dhul Hijjah: Strict Order Small → Middle → Large (21/Day)'}
          </h3>
        </div>
        <button type="button" className="pill-btn" onClick={handleReset}>
          <RotateCcw size={14} /> Reset Throws
        </button>
      </div>

      {/* 3-Pillar Bridge SVG */}
      <div style={{ background: '#F6F1E3', borderRadius: '16px', border: '1px solid var(--border)', padding: '12px', marginBottom: '14px' }}>
        <svg viewBox="0 0 600 170" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Bridge deck */}
          <rect x="20" y="32" width="560" height="106" rx="18" fill="#FDFBF5" stroke="#E3DBC8" strokeWidth="2" />
          <text x="40" y="22" fontSize="9.5" fontWeight="700" fill="#5A655F">
            ◀ Coming from Mina
          </text>
          <text x="560" y="22" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#0B3B2E">
            Toward Makkah (Qiblah) ▶
          </text>

          {/* Small */}
          <g
            transform="translate(130, 85)"
            style={{ cursor: dayMode === 'day10' ? 'not-allowed' : 'pointer', opacity: dayMode === 'day10' ? 0.35 : 1 }}
            onClick={() => dayMode !== 'day10' && setActivePillar('sughra')}
          >
            <ellipse rx="46" ry="28" fill={activePillar === 'sughra' ? '#E7F1ED' : '#EFE7D4'} stroke={activePillar === 'sughra' ? '#0B3B2E' : '#B8A98E'} strokeWidth="2.5" />
            <rect x="-18" y="-8" width="36" height="16" rx="6" fill="#5A655F" />
            <text x="0" y="42" textAnchor="middle" fontSize="10" fontWeight="800" fill="#181A18">1. Sughra ({counts.sughra}/7)</text>
            {/* Pebbles inside */}
            {Array.from({ length: counts.sughra }).map((_, i) => (
              <circle key={i} cx={-24 + i * 8} cy={14} r="3" fill="#B88B3A" />
            ))}
          </g>

          {/* Arrow 1 -> 2 */}
          <path d="M 190,85 L 235,85" stroke="#B88B3A" strokeWidth="2" strokeDasharray="4 3" />

          {/* Middle */}
          <g
            transform="translate(300, 85)"
            style={{ cursor: dayMode === 'day10' ? 'not-allowed' : 'pointer', opacity: dayMode === 'day10' ? 0.35 : 1 }}
            onClick={() => dayMode !== 'day10' && setActivePillar('wusta')}
          >
            <ellipse rx="46" ry="28" fill={activePillar === 'wusta' ? '#E7F1ED' : '#EFE7D4'} stroke={activePillar === 'wusta' ? '#0B3B2E' : '#B8A98E'} strokeWidth="2.5" />
            <rect x="-18" y="-8" width="36" height="16" rx="6" fill="#5A655F" />
            <text x="0" y="42" textAnchor="middle" fontSize="10" fontWeight="800" fill="#181A18">2. Wusta ({counts.wusta}/7)</text>
            {Array.from({ length: counts.wusta }).map((_, i) => (
              <circle key={i} cx={-24 + i * 8} cy={14} r="3" fill="#B88B3A" />
            ))}
          </g>

          {/* Arrow 2 -> 3 */}
          <path d="M 360,85 L 405,85" stroke="#B88B3A" strokeWidth="2" strokeDasharray="4 3" />

          {/* Large / Aqabah */}
          <g
            transform="translate(470, 85)"
            style={{ cursor: 'pointer' }}
            onClick={() => setActivePillar('kubra')}
          >
            <ellipse rx="46" ry="28" fill={activePillar === 'kubra' ? '#E7F1ED' : '#EFE7D4'} stroke={activePillar === 'kubra' ? '#0B3B2E' : '#B8A98E'} strokeWidth="2.5" />
            <rect x="-20" y="-8" width="40" height="16" rx="6" fill="#0B3B2E" />
            <text x="0" y="42" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0B3B2E">
              {dayMode === 'day10' ? `Aqabah (${counts.kubra}/7)` : `3. Kubra (${counts.kubra}/7)`}
            </text>
            {Array.from({ length: counts.kubra }).map((_, i) => (
              <circle key={i} cx={-24 + i * 8} cy={14} r="3" fill="#B88B3A" />
            ))}
          </g>
        </svg>
      </div>

      {/* Interactive Throw Controls */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', alignItems: 'center' }}>
        <div style={{ padding: '14px', borderRadius: '14px', background: 'var(--bg-sand)', border: '1px solid var(--border)' }}>
          <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--bg-emerald-deep)', marginBottom: '6px' }}>
            {activeInfo.name}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' }}>
            <button
              type="button"
              className="pill-btn active"
              disabled={currentCount >= 7}
              style={{ opacity: currentCount >= 7 ? 0.55 : 1 }}
              onClick={handleThrow}
            >
              <Sparkles size={15} /> Throw Pebble ({currentCount}/7) — "Allahu Akbar"
            </button>
            {dayMode === 'tashriq' && currentCount === 7 && activePillar !== 'kubra' && (
              <button
                type="button"
                className="pill-btn active-gold"
                onClick={() => setActivePillar(activePillar === 'sughra' ? 'wusta' : 'kubra')}
              >
                Next Pillar <ArrowRight size={14} />
              </button>
            )}
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--ink)' }}>
            {currentCount === 0
              ? 'Hold chickpea-sized pebble in right hand; throw 1 by 1 into the basin saying "Bismillahi, Allahu Akbar" on each.'
              : currentCount < 7
                ? `Thrown ${currentCount} of 7. ${dayMode === 'day10' && currentCount === 1 ? 'Talbiyah stops now!' : 'Keep throwing 1 at a time with Takbir.'}`
                : `Completed 7 pebbles! ${activeInfo.afterAction}`}
          </div>
        </div>

        {/* 12th vs 13th Pebble Calculator for Tashriq */}
        <div style={{ padding: '14px', borderRadius: '14px', background: activeInfo.duaPause && currentCount === 7 ? 'var(--bg-emerald-soft)' : 'var(--gold-soft)', border: '1px solid var(--border)', fontSize: '0.82rem' }}>
          {dayMode === 'day10' ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#8a621c', marginBottom: '4px' }}>
                <CheckCircle2 size={15} /> After Aqabah on 10th Dhul Hijjah
              </div>
              Next in the Sunnah order: <strong>Hady (Sacrifice)</strong> → <strong>Halq/Taqsir (Shave/Trim)</strong> → <strong>Tawaf al-Ifadah + Sa‘i</strong>.
            </>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <strong style={{ color: 'var(--bg-emerald-deep)' }}>12th vs 13th Departure Total:</strong>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <button
                    type="button"
                    className={`pill-btn ${!stayFor13th ? 'active' : ''}`}
                    style={{ padding: '3px 9px', fontSize: '0.74rem' }}
                    onClick={() => setStayFor13th(false)}
                  >
                    Leave 12th (49)
                  </button>
                  <button
                    type="button"
                    className={`pill-btn ${stayFor13th ? 'active' : ''}`}
                    style={{ padding: '3px 9px', fontSize: '0.74rem' }}
                    onClick={() => setStayFor13th(true)}
                  >
                    Stay 13th (70)
                  </button>
                </div>
              </div>
              {stayFor13th
                ? 'Ta‘akhkhur (Sunnah): Stay night of 12th and throw 21 more pebbles after Zawal on 13th Dhul Hijjah → 7 + 21 + 21 + 21 = 70 pebbles total.'
                : 'Ta‘ajjul (Permitted): Leave Mina BEFORE sunset on 12th Dhul Hijjah after throwing 21 pebbles → 7 + 21 + 21 = 49 pebbles total.'}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
