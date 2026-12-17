import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, ChevronRight, Footprints, Sparkles } from 'lucide-react';
import { GenderView } from '../data/hajjData';

interface TawafSaiSimulatorProps {
  mode?: 'arrival' | 'ifadah' | 'wada';
  genderView: GenderView;
}

export const TawafSaiSimulator: React.FC<TawafSaiSimulatorProps> = ({ mode = 'arrival', genderView }) => {
  const [tab, setTab] = useState<'tawaf' | 'sai'>('tawaf');
  const [round, setRound] = useState<number>(1);
  const [angleDeg, setAngleDeg] = useState<number>(45); // 45 deg = Hajar al-Aswad bottom-right corner
  const [playingTawaf, setPlayingTawaf] = useState<boolean>(false);

  // Sa'i state
  const [saiLap, setSaiLap] = useState<number>(1);
  const [saiProgress, setSaiProgress] = useState<number>(0); // 0 to 100 along current lap
  const [playingSai, setPlayingSai] = useState<boolean>(false);

  const isArrivalTawaf = mode === 'arrival';

  // Animate Tawaf counter-clockwise
  useEffect(() => {
    if (!playingTawaf) return;
    const id = setInterval(() => {
      setAngleDeg((prev) => {
        const next = prev - 3; // Counter-clockwise in SVG screen coords
        if (next <= 45 - 360) {
          setRound((r) => {
            if (r >= 7) {
              setPlayingTawaf(false);
              return 7;
            }
            return r + 1;
          });
          return 45;
        }
        return next;
      });
    }, 45);
    return () => clearInterval(id);
  }, [playingTawaf]);

  // Animate Sa'i
  useEffect(() => {
    if (!playingSai) return;
    const id = setInterval(() => {
      setSaiProgress((prev) => {
        if (prev + 2 >= 100) {
          setSaiLap((l) => {
            if (l >= 7) {
              setPlayingSai(false);
              return 7;
            }
            return l + 1;
          });
          return 0;
        }
        return prev + 2;
      });
    }, 55);
    return () => clearInterval(id);
  }, [playingSai]);

  // Pilgrim coordinates on Mataf ellipse (center 190, 175)
  const rad = (angleDeg * Math.PI) / 180;
  const rx = 108;
  const ry = 104;
  const px = 190 + rx * Math.cos(rad);
  const py = 175 + ry * Math.sin(rad);

  // Determine current quadrant message
  // Start = 45° (bottom right = Hajar al-Aswad). Counter-clockwise goes 45 -> 0 -> -90 -> -180 -> -270 -> -315
  const normAngle = ((angleDeg % 360) + 360) % 360; // 0..360, Hajar al-Aswad at 45, Rukn Yamani at 135
  const nearHajar = Math.abs(normAngle - 45) < 18;
  const nearHatim = normAngle > 205 && normAngle < 335;
  const betweenYamaniAndHajar = normAngle >= 45 && normAngle <= 145;

  const isRamlActive = isArrivalTawaf && round <= 3 && genderView !== 'women';

  // Sa'i coordinates
  const isOddLap = saiLap % 2 === 1; // Odd: Safa (left x=52) -> Marwah (right x=368)
  const effectivePct = isOddLap ? saiProgress : 100 - saiProgress;
  const saiX = 52 + (effectivePct / 100) * (368 - 52);
  const saiY = isOddLap ? 92 : 148;
  const inGreenLights = effectivePct >= 26 && effectivePct <= 52;

  return (
    <div className="card" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
            Interactive Haram Movement Simulator
          </span>
          <h3 className="font-serif-display" style={{ margin: '2px 0 0', fontSize: '1.45rem', color: 'var(--bg-emerald-deep)' }}>
            {tab === 'tawaf'
              ? mode === 'ifadah'
                ? 'Tawaf al-Ifadah (7 Circuits in Regular Clothes)'
                : mode === 'wada'
                  ? 'Tawaf al-Wada‘ (Farewell Tawaf — 7 Circuits)'
                  : 'Tawaf Around the Kaaba (7 Counter-Clockwise Circuits)'
              : 'Sa‘i Between Mount Safa & Mount Marwah (7 Laps)'}
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button type="button" className={`pill-btn ${tab === 'tawaf' ? 'active' : ''}`} onClick={() => setTab('tawaf')}>
            <Sparkles size={15} /> Tawaf Simulator
          </button>
          {mode !== 'wada' && (
            <button type="button" className={`pill-btn ${tab === 'sai' ? 'active' : ''}`} onClick={() => setTab('sai')}>
              <Footprints size={15} /> Sa‘i Simulator
            </button>
          )}
        </div>
      </div>

      {tab === 'tawaf' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(270px, 1.15fr) minmax(240px, 1fr)', gap: '16px', alignItems: 'center' }}>
          {/* SVG Kaaba & Mataf */}
          <div style={{ background: '#F6F1E3', borderRadius: '16px', border: '1px solid var(--border)', padding: '8px' }}>
            <svg viewBox="0 0 380 350" style={{ width: '100%', height: 'auto', display: 'block' }}>
              {/* Mataf marble concentric circles */}
              <circle cx="190" cy="175" r="142" fill="#FDFBF5" stroke="#E3DBC8" strokeWidth="1.5" />
              <circle cx="190" cy="175" r="106" fill="none" stroke="#D4A853" strokeWidth="1.5" strokeDasharray="5 4" />

              {/* Green Starting Line from Hajar al-Aswad */}
              <line x1="224" y1="209" x2="302" y2="287" stroke="#14855F" strokeWidth="3.5" strokeDasharray="6 3" />
              <text x="366" y="306" textAnchor="end" fill="#256B94" fontSize="9.2" fontWeight="800">
                GREEN START/END LINE
              </text>

              {/* Hatim / Hijr Ismail semicircle (top of Kaaba) */}
              <path
                d="M 155,140 A 35,34 0 0,1 225,140"
                fill="rgba(158, 42, 43, 0.1)"
                stroke="#8B6F47"
                strokeWidth="4.5"
              />
              <text x="190" y="95" textAnchor="middle" fill="#9e2a2b" fontSize="8.8" fontWeight="800">
                Hatim (Stay OUTSIDE!)
              </text>

              {/* Kaaba */}
              <rect x="155" y="142" width="70" height="70" rx="3" fill="#181A18" stroke="#D4A853" strokeWidth="2.5" />
              {/* Kiswah gold band */}
              <rect x="155" y="154" width="70" height="7" fill="#D4A853" opacity="0.88" />
              <text x="190" y="182" textAnchor="middle" fill="#FAF7F0" fontSize="11" fontWeight="700">
                KAABA
              </text>

              {/* Hajar al-Aswad (bottom-right corner of Kaaba) */}
              <circle cx="224" cy="209" r="6" fill="#2B2D2F" stroke="#D4A853" strokeWidth="2" />
              <text x="234" y="216" fill="#181A18" fontSize="9.2" fontWeight="700">
                Hajar al-Aswad
              </text>

              {/* Rukn al-Yamani (bottom-left corner) */}
              <circle cx="156" cy="209" r="5" fill="#B88B3A" />
              <text x="148" y="224" textAnchor="end" fill="#5A4520" fontSize="9" fontWeight="700">
                Rukn al-Yamani
              </text>

              {/* Maqam Ibrahim */}
              <circle cx="264" cy="176" r="7.5" fill="#D4A853" stroke="#fff" strokeWidth="2" />
              <text x="264" y="196" textAnchor="middle" fill="#5A4520" fontSize="8.5" fontWeight="700">
                Maqam Ibrahim
              </text>

              {/* Multazam */}
              <text x="235" y="168" fill="#256B94" fontSize="8" fontWeight="700">
                Multazam
              </text>

              {/* Counter-clockwise direction arrows */}
              <text x="190" y="52" textAnchor="middle" fill="#256B94" fontSize="10" fontWeight="700">
                ↺ Walk Counter-Clockwise (Kaaba on Left)
              </text>

              {/* Animated Pilgrim Dot */}
              <g transform={`translate(${px}, ${py})`}>
                <circle r="13" fill="rgba(45, 117, 158, 0.2)" className="animate-pulse-ring" />
                <circle r="8.5" fill={isRamlActive ? '#B88B3A' : '#256B94'} stroke="#fff" strokeWidth="2.5" />
                <text x="0" y="3.5" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="800">
                  {round}
                </text>
              </g>
            </svg>
          </div>

          {/* Tawaf Controls & Live Guidance */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--bg-sand)', padding: '10px 14px', borderRadius: '12px' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', fontWeight: 700 }}>CURRENT CIRCUIT</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--bg-emerald-deep)' }}>
                  Round {round} of 7
                </div>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button type="button" className="pill-btn active" onClick={() => setPlayingTawaf((p) => !p)}>
                  {playingTawaf ? <Pause size={15} /> : <Play size={15} />}
                  {playingTawaf ? 'Pause' : 'Animate'}
                </button>
                <button
                  type="button"
                  className="pill-btn"
                  onClick={() => {
                    setPlayingTawaf(false);
                    setRound((r) => (r < 7 ? r + 1 : 1));
                    setAngleDeg(45);
                  }}
                >
                  Next <ChevronRight size={15} />
                </button>
                <button
                  type="button"
                  className="pill-btn"
                  aria-label="Reset Tawaf"
                  onClick={() => {
                    setPlayingTawaf(false);
                    setRound(1);
                    setAngleDeg(45);
                  }}
                >
                  <RotateCcw size={15} />
                </button>
              </div>
            </div>

            {/* Circuit Dots */}
            <div style={{ display: 'flex', gap: '6px' }}>
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    setRound(n);
                    setAngleDeg(45);
                  }}
                  style={{
                    flex: 1,
                    padding: '6px 0',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    background: n === round ? 'var(--bg-emerald-deep)' : n < round ? 'var(--bg-emerald-soft)' : '#fff',
                    color: n === round ? '#fff' : 'var(--ink)',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                  }}
                >
                  {n}
                </button>
              ))}
            </div>

            {/* Live Action Cue */}
            <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'var(--gold-soft)', border: '1px solid #e6d3a5', fontSize: '0.84rem' }}>
              <strong style={{ color: '#8a621c', display: 'block', marginBottom: '4px' }}>
                {nearHajar
                  ? 'At Hajar al-Aswad (Green Line):'
                  : nearHatim
                    ? 'Passing Hatim (Hijr Ismail):'
                    : betweenYamaniAndHajar
                      ? 'Between Rukn al-Yamani & Hajar al-Aswad:'
                      : 'Walking Counter-Clockwise:'}
              </strong>
              {nearHajar
                ? 'Face the Black Stone, raise right hand toward it once, and say "Bismillahi wallahu Akbar" (do not kiss your hand).'
                : nearHatim
                  ? 'Walk completely OUTSIDE the semicircular wall—never cut through inside the Hatim!'
                  : betweenYamaniAndHajar
                    ? 'Touch Rukn al-Yamani with right hand if close (don’t wave/kiss), then recite: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar."'
                    : 'Keep the Kaaba on your left and engage sincerely in personal du‘a, dhikr, or Qur’an.'}
            </div>

            {/* Pace & Shoulder Rule */}
            <div style={{ padding: '10px 14px', borderRadius: '12px', background: '#fff', border: '1px solid var(--border)', fontSize: '0.82rem' }}>
              <strong>Pace & Posture for Round {round}:</strong>{' '}
              {isArrivalTawaf ? (
                round <= 3 ? (
                  <span>
                    Men perform <strong>Raml</strong> (brisk confident steps) in rounds 1–3 & keep right shoulder bare (<strong>Idtiba‘</strong>). Women walk calmly with shoulders covered.
                  </span>
                ) : (
                  <span>
                    Walk at a <strong>normal calm pace</strong> in rounds 4–7 (men keep Idtiba‘ until 7th round finishes, then cover shoulder before 2 rak‘ahs).
                  </span>
                )
              ) : (
                <span>
                  Normal walking pace for all 7 rounds (<strong>NO Raml</strong> and <strong>NO Idtiba‘</strong> in {mode === 'ifadah' ? 'Tawaf al-Ifadah' : 'Tawaf al-Wada‘'}).
                </span>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(270px, 1.15fr) minmax(240px, 1fr)', gap: '16px', alignItems: 'center' }}>
          {/* SVG Sa'i Corridor */}
          <div style={{ background: '#F6F1E3', borderRadius: '16px', border: '1px solid var(--border)', padding: '12px' }}>
            <svg viewBox="-12 0 444 240" style={{ width: '100%', height: 'auto', display: 'block' }}>
              {/* Mas'a Track */}
              <rect x="35" y="70" width="350" height="100" rx="16" fill="#FDFBF5" stroke="#E3DBC8" strokeWidth="2" />

              {/* Center divider */}
              <line x1="55" y1="120" x2="365" y2="120" stroke="#D4CBB6" strokeWidth="1.5" strokeDasharray="5 5" />

              {/* Green Lights Jogging Zone */}
              <rect x="135" y="70" width="90" height="100" fill="rgba(20, 133, 95, 0.14)" stroke="#14855F" strokeWidth="1.8" strokeDasharray="4 3" />
              <text x="180" y="60" textAnchor="middle" fill="#14855F" fontSize="9.5" fontWeight="800">
                GREEN LIGHTS ZONE
              </text>
              <text x="180" y="185" textAnchor="middle" fill="#14855F" fontSize="8.8" fontWeight="700">
                Men jog briskly • Women walk
              </text>

              {/* Mount Safa (Left) */}
              <g transform="translate(40, 120)">
                <circle r="28" fill="#B88B3A" stroke="#fff" strokeWidth="2.5" />
                <text x="0" y="-3" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">SAFA</text>
                <text x="0" y="9" textAnchor="middle" fill="#FAF7F0" fontSize="7.4">Start (1)</text>
              </g>

              {/* Mount Marwah (Right) */}
              <g transform="translate(380, 120)">
                <circle r="28" fill="#256B94" stroke="#fff" strokeWidth="2.5" />
                <text x="0" y="-3" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">MARWAH</text>
                <text x="0" y="9" textAnchor="middle" fill="#D4A853" fontSize="7.4">End (7)</text>
              </g>

              {/* Direction Arrows placed cleanly right of Green Zone */}
              <text x="292" y="98" textAnchor="middle" fill="#5A655F" fontSize="8.8" fontWeight="700">
                Odd (1,3,5,7): Safa ──▶ Marwah
              </text>
              <text x="292" y="150" textAnchor="middle" fill="#5A655F" fontSize="8.8" fontWeight="700">
                Even (2,4,6): Safa ◀── Marwah
              </text>

              {/* Pilgrim Marker */}
              <g transform={`translate(${saiX}, ${saiY})`}>
                <circle r="11" fill={inGreenLights ? '#3A8774' : '#256B94'} stroke="#fff" strokeWidth="2.5" />
                <text x="0" y="3.5" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">
                  {saiLap}
                </text>
              </g>
            </svg>
          </div>

          {/* Sa'i Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--bg-sand)', padding: '10px 14px', borderRadius: '12px' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', fontWeight: 700 }}>CURRENT SA‘I LAP</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--bg-emerald-deep)' }}>
                  Lap {saiLap} of 7 ({isOddLap ? 'Safa → Marwah' : 'Marwah → Safa'})
                </div>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button type="button" className="pill-btn active" onClick={() => setPlayingSai((p) => !p)}>
                  {playingSai ? <Pause size={15} /> : <Play size={15} />}
                  {playingSai ? 'Pause' : 'Walk'}
                </button>
                <button
                  type="button"
                  className="pill-btn"
                  onClick={() => {
                    setPlayingSai(false);
                    setSaiLap((l) => (l < 7 ? l + 1 : 1));
                    setSaiProgress(0);
                  }}
                >
                  Next
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '6px' }}>
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    setSaiLap(n);
                    setSaiProgress(0);
                  }}
                  style={{
                    flex: 1,
                    padding: '6px 0',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    background: n === saiLap ? 'var(--bg-emerald-deep)' : n < saiLap ? 'var(--bg-emerald-soft)' : '#fff',
                    color: n === saiLap ? '#fff' : 'var(--ink)',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                  }}
                >
                  {n}
                </button>
              ))}
            </div>

            <div style={{ padding: '12px 14px', borderRadius: '12px', background: inGreenLights ? 'var(--bg-emerald-soft)' : 'var(--gold-soft)', border: '1px solid var(--border)', fontSize: '0.84rem' }}>
              {inGreenLights ? (
                <>
                  <strong style={{ color: '#256b94' }}>Between the Green Lights:</strong> Men jog lightly (avoiding harm to others); women walk at a normal pace. Recite: <em>"Rabbighfir warham innaka Antal-A‘azzul-Akram."</em>
                </>
              ) : saiProgress < 10 ? (
                <>
                  <strong style={{ color: '#8a621c' }}>At {isOddLap ? 'Mount Safa' : 'Mount Marwah'}:</strong> Face the Kaaba, raise both hands, recite Takbir & Tahlil ("Allahu Akbar 3x, La ilaha illallahu wahdahu..."), and make personal du‘a (3 cycles).
                </>
              ) : (
                <>
                  <strong style={{ color: '#8a621c' }}>Walking {isOddLap ? 'Safa → Marwah' : 'Marwah → Safa'}:</strong> Continue making personal du‘a and dhikr. Remember: Safa to Marwah is 1 lap, and Marwah back to Safa is lap 2!
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
