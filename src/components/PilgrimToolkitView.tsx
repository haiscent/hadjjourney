import React, { useEffect, useState } from 'react';
import {
  RotateCcw,
  Plus,
  Minus,
  CheckSquare,
  Square,
  HelpCircle,
  Compass,
  ThermometerSun,
  PhoneCall,
  Luggage,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Navigation,
  Sparkles,
} from 'lucide-react';
import { EntryCity, GenderView, HajjType } from '../data/hajjData';

const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

interface PocketCounterProps {
  compact?: boolean;
  defaultMode?: 'tawaf' | 'sai';
}

const TAWAF_ROUND_CUES = [
  'Ready at the Black Stone line (facing Hajar al-Aswad). Tap "+1 Complete Round" each time you complete a full loop back to the green light.',
  'Round 1 Complete — Men: Raml (brisk stride) & Idtiba‘ (right shoulder bare). Pass outside the semicircular Hatim.',
  'Round 2 Complete — Keep the Kaaba on your left. Between Rukn Yamani & Black Stone recite: "Rabbana atina fid-dunya hasanatan..."',
  'Round 3 Complete — Final Raml round for men in arrival Tawaf. Recite heartfelt du‘a for yourself & family.',
  'Round 4 Complete — Normal calm walking pace for everyone now. More than halfway through!',
  'Round 5 Complete — Stay patient with crowds; lower gaze, maintain dhikr and Qur’an recitation.',
  'Round 6 Complete — One final circuit remaining. Ask Allah for acceptance and steadfastness.',
  '7 Rounds Complete! Cover right shoulder (men), pray 2 Rak‘ahs behind Maqam Ibrahim, drink Zamzam, then proceed to Mount Safa.',
];

const SAI_LAP_CUES = [
  'Begin standing on Mount Safa facing the Kaaba (3x Takbir + Tahlil + Du‘a). Walk toward Marwah when ready.',
  'Lap 1 Complete (Arrived at Marwah) — Remember: Mount Safa -> Marwah is Lap 1. Make du‘a facing Kaaba, turn back toward Safa.',
  'Lap 2 Complete (Arrived at Safa) — Men jog briskly only between the green fluorescent lights; women walk calmly.',
  'Lap 3 Complete (Arrived at Marwah) — Nearly halfway! Sip Zamzam if needed and recite "Rabbighfir warham wa anta al-A‘azzul-Akram".',
  'Lap 4 Complete (Arrived at Safa) — Four down, three laps left. Keep renewing your intention.',
  'Lap 5 Complete (Arrived at Marwah) — Two final lengths remaining (Safa & back to Marwah).',
  'Lap 6 Complete (Arrived at Safa) — Final walk toward Mount Marwah ahead!',
  '7 Laps Complete (Finished at Marwah)! Men: shave head (Halq) or trim hair evenly; Women: trim fingertip-length from tips of hair.',
];

export const PocketTawafSaiCounter: React.FC<PocketCounterProps> = ({
  compact = false,
  defaultMode = 'tawaf',
}) => {
  const [mode, setMode] = useState<'tawaf' | 'sai'>(() => {
    try {
      const saved = localStorage.getItem('hj_counter_mode');
      return saved === 'sai' || saved === 'tawaf' ? saved : defaultMode;
    } catch {
      return defaultMode;
    }
  });
  const [tawafCount, setTawafCount] = useState<number>(() => {
    try {
      const v = Number(localStorage.getItem('hj_tawaf_count') ?? '0');
      return Number.isFinite(v) ? Math.min(7, Math.max(0, v)) : 0;
    } catch {
      return 0;
    }
  });
  const [saiCount, setSaiCount] = useState<number>(() => {
    try {
      const v = Number(localStorage.getItem('hj_sai_count') ?? '0');
      return Number.isFinite(v) ? Math.min(7, Math.max(0, v)) : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('hj_counter_mode', mode);
      localStorage.setItem('hj_tawaf_count', String(tawafCount));
      localStorage.setItem('hj_sai_count', String(saiCount));
    } catch {
      // ignore storage unavailability
    }
  }, [mode, tawafCount, saiCount]);

  const count = mode === 'tawaf' ? tawafCount : saiCount;
  const setCount = mode === 'tawaf' ? setTawafCount : setSaiCount;
  const cues = mode === 'tawaf' ? TAWAF_ROUND_CUES : SAI_LAP_CUES;
  const isComplete = count >= 7;

  const adjust = (delta: number) => {
    setCount((prev) => {
      const next = Math.min(7, Math.max(0, prev + delta));
      if (next !== prev && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try {
          navigator.vibrate(next === 7 ? [60, 40, 90] : 25);
        } catch {
          // ignore
        }
      }
      return next;
    });
  };

  return (
    <div
      className="card"
      style={{
        padding: compact ? '16px' : '22px',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(232,244,252,0.88) 100%)',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div>
          <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
            Live Pocket Worship Counter
          </span>
          <h3 className="font-serif-display" style={{ margin: '2px 0 0', fontSize: compact ? '1.25rem' : '1.5rem', color: 'var(--bg-emerald-deep)' }}>
            One-Thumb {mode === 'tawaf' ? 'Tawaf Rounds' : 'Sa‘i Laps'} Tracker
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            className={`pill-btn ${mode === 'tawaf' ? 'active' : ''}`}
            style={{ fontSize: '0.76rem', padding: '5px 11px' }}
            onClick={() => setMode('tawaf')}
          >
            Tawaf ({tawafCount}/7)
          </button>
          <button
            type="button"
            className={`pill-btn ${mode === 'sai' ? 'active-gold' : ''}`}
            style={{ fontSize: '0.76rem', padding: '5px 11px' }}
            onClick={() => setMode('sai')}
          >
            Sa‘i ({saiCount}/7)
          </button>
        </div>
      </div>

      {/* Round Progress Dots */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px', marginBottom: '14px' }}>
        {[1, 2, 3, 4, 5, 6, 7].map((num) => {
          const filled = count >= num;
          return (
            <button
              key={num}
              type="button"
              aria-label={`Set ${mode === 'tawaf' ? 'Tawaf round' : 'Sa‘i lap'} ${num}`}
              onClick={() => setCount(num)}
              style={{
                padding: '7px 0',
                borderRadius: '10px',
                border: filled ? '1.5px solid var(--bg-emerald-deep)' : '1px solid var(--border)',
                background: filled ? 'var(--bg-emerald-deep)' : 'rgba(255,255,255,0.85)',
                color: filled ? '#fff' : 'var(--ink-muted)',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              {num}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              minWidth: '84px',
              textAlign: 'center',
              padding: '10px 14px',
              borderRadius: '16px',
              background: isComplete ? 'var(--gold)' : 'var(--bg-emerald-deep)',
              color: '#fff',
            }}
          >
            <div style={{ fontSize: '1.8rem', fontWeight: 800, lineHeight: 1 }}>
              {count}
              <span style={{ fontSize: '1rem', opacity: 0.78 }}>/7</span>
            </div>
            <div style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: '3px' }}>
              {isComplete ? 'Completed' : mode === 'tawaf' ? 'Circuits' : 'Laps'}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="pill-btn active"
              style={{ padding: '12px 18px', fontSize: '0.92rem' }}
              disabled={isComplete}
              onClick={() => adjust(1)}
            >
              <Plus size={17} /> {isComplete ? '7/7 Finished' : `Complete ${mode === 'tawaf' ? 'Round' : 'Lap'} ${count + 1}`}
            </button>
            <button
              type="button"
              className="pill-btn"
              aria-label="Decrement count"
              style={{ padding: '10px 12px' }}
              disabled={count === 0}
              onClick={() => adjust(-1)}
            >
              <Minus size={16} />
            </button>
            <button
              type="button"
              className="pill-btn"
              aria-label="Reset counter"
              style={{ padding: '10px 12px' }}
              onClick={() => setCount(0)}
            >
              <RotateCcw size={15} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: '12px',
          padding: '11px 14px',
          borderRadius: '12px',
          background: isComplete ? 'var(--gold-soft)' : 'var(--bg-sand)',
          border: '1px solid var(--border)',
          fontSize: '0.84rem',
          color: 'var(--ink)',
        }}
      >
        <strong style={{ color: 'var(--bg-emerald-deep)' }}>
          {count === 0 ? 'Starting Cue: ' : isComplete ? 'Next Step: ' : `Round ${count} Note: `}
        </strong>
        {cues[count]}
      </div>
    </div>
  );
};

interface ChecklistItem {
  id: string;
  category: 'Docs & Permits' | 'Ihram & Apparel' | 'Health & Heat' | 'Rites Kit';
  label: string;
  note?: string;
}

function getPackingChecklist(entryCity: EntryCity, genderView: GenderView, hajjType: HajjType): ChecklistItem[] {
  const ihramBagRule =
    entryCity === 'jeddah'
      ? 'Pack 2 sets of clean Ihram in your AIRCRAFT CARRY-ON bag (MUST wear before landing in Jeddah)'
      : 'Pack 2 sets of clean Ihram cleanly in luggage for departing Madinah toward Dhul Hulayfah';

  const items: ChecklistItem[] = [
    { id: 'passport-visa', category: 'Docs & Permits', label: 'Passport + printed & digital Hajj Visa', note: 'Save offline PDF copy on your phone' },
    { id: 'nusuk-app', category: 'Docs & Permits', label: 'Nusuk App active + Hajj Nusuk card / bracelet', note: 'Keep QR code screenshotted for spot checks' },
    { id: 'rawdah-permit', category: 'Docs & Permits', label: entryCity === 'madinah' ? 'Book Rawdah Sharif permit on Nusuk BEFORE landing in Madinah' : 'Confirm hotel & Mashair tent group transport numbers' },
    { id: 'adahi-voucher', category: 'Docs & Permits', label: hajjType === 'ifrad' ? 'Verify no Hady obligation (Hajj al-Ifrad)' : 'Secure official Adahi (Hady sacrifice) voucher or bank payment', note: 'Avoid unverified street brokers' },
    { id: 'men-women-garment', category: 'Ihram & Apparel', label: genderView === 'women' ? 'Loose opaque abayas, breathable hijabs & comfortable flat shoes/socks' : ihramBagRule },
    { id: 'footwear', category: 'Ihram & Apparel', label: 'Broken-in open-instep sandals (men) + slip-on shoe bag for Masjids', note: 'Test walking 5+ km before travel' },
    { id: 'belt-pins', category: 'Ihram & Apparel', label: genderView === 'women' ? 'Secure crossbody anti-theft pouch & modest sleepwear for Mina' : 'Sturdy waist belt/pouch + 2–3 large safety pins for Izhar wrap' },
    { id: 'unscented', category: 'Health & Heat', label: 'Unscented soap, shampoo, deodorant & unscented petroleum jelly (chafing)' },
    { id: 'uv-umbrella', category: 'Health & Heat', label: 'Compact white UV reflective umbrella & refillable insulated bottle', note: 'Allowed during Ihram; essential for Arafah & Jamarat' },
    { id: 'meds-electrolytes', category: 'Health & Heat', label: 'Electrolyte packets, blister plasters, personal Rx & paracetamol' },
    { id: 'pebble-pouch', category: 'Rites Kit', label: 'Small drawstring pouch for 49–70 Muzdalifah pebbles', note: 'Chickpea-sized stones only' },
    { id: 'power-prayer', category: 'Rites Kit', label: '20,000mAh power bank, pocket Qur’an/Du‘a book & compact travel mat' },
  ];
  return items;
}

const FIQH_WHAT_IFS = [
  {
    q: 'Forgot & used scented soap/perfume or man accidentally covered head/put on underwear in Ihram',
    answer: 'Remove the forbidden item or wash off the scent immediately upon remembering. If it was purely by forgetfulness or ignorance, the majority of scholars hold there is NO sin and NO Dam (penalty); ask Allah for forgiveness and resume.',
  },
  {
    q: 'Crossed Jeddah/flight Miqat boundary WITHOUT entering Ihram',
    answer: 'If flying to Jeddah and you forgot to enter Ihram before passing the Miqat line: (1) either travel back out to the nearest Miqat (e.g., Rabigh / Al-Juhfah) to enter Ihram and avoid Dam, OR (2) enter Ihram in Jeddah/hotel immediately—most jurists require a Dam (1 sheep sacrificed for Makkah’s poor) for crossing the Miqat without Ihram.',
  },
  {
    q: 'Unsure how many Tawaf or Sa‘i rounds you completed (e.g. "Was that 4 or 5?")',
    answer: 'In Islamic jurisprudence, build upon what is CERTAIN — the LOWER number (4). Complete rounds 5, 6, and 7 from there, pray 2 rak‘ahs behind Maqam Ibrahim, and proceed.',
  },
  {
    q: 'Walked INSIDE the semicircular Hatim (Hijr Ismail) during Tawaf',
    answer: 'The Hatim is part of the Kaaba itself! Any circuit where you walk inside it does NOT count. Walk outside the curved wall and re-do that round completely.',
  },
  {
    q: 'Menstruation starts before Tawaf al-Ifadah vs. Tawaf al-Wada‘',
    answer: 'Women in menstruation or post-natal bleeding perform EVERY rite of Hajj (Ihram, Arafah, Muzdalifah, Jamarat, Sa‘i opinions vary, dhikr) except Tawaf inside Masjid al-Haram. Wait until pure for Tawaf al-Ifadah (mandatory pillar). If pure wasn’t reached before flight departure for Tawaf al-Wada‘ (Farewell Tawaf), Tawaf al-Wada‘ is completely waived with no penalty.',
  },
  {
    q: 'Unable to afford the Hady (sacrifice) for Tamattu‘ or Qiran',
    answer: 'Per Qur’an 2:196: fast 3 days during the Hajj days (can be 11th–13th Tashriq if missed before Arafah) AND fast 7 more days after returning home (10 days total).',
  },
];

function computeQiblahBearing(latDeg: number, lngDeg: number): { bearingDeg: number; distanceKm: number } {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;

  const lat1 = toRad(latDeg);
  const lng1 = toRad(lngDeg);
  const lat2 = toRad(KAABA_LAT);
  const lng2 = toRad(KAABA_LNG);
  const dLng = lng2 - lng1;

  const y = Math.sin(dLng) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  const brng = (toDeg(Math.atan2(y, x)) + 360) % 360;

  const dLat = lat2 - lat1;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distKm = 6371 * c;

  return { bearingDeg: brng, distanceKm: distKm };
}

function compassDirection(deg: number): string {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(deg / 22.5) % 16];
}

interface PilgrimToolkitViewProps {
  entryCity: EntryCity;
  genderView: GenderView;
  hajjType: HajjType;
}

export const PilgrimToolkitView: React.FC<PilgrimToolkitViewProps> = ({
  entryCity,
  genderView,
  hajjType,
}) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('hj_packing_checked');
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [geoState, setGeoState] = useState<{
    status: 'idle' | 'loading' | 'ready' | 'error';
    bearingDeg?: number;
    distanceKm?: number;
    lat?: number;
    lng?: number;
    message?: string;
  }>({ status: 'idle' });

  useEffect(() => {
    try {
      localStorage.setItem('hj_packing_checked', JSON.stringify(checkedItems));
    } catch {
      // ignore
    }
  }, [checkedItems]);

  const checklist = getPackingChecklist(entryCity, genderView, hajjType);
  const packedCount = checklist.filter((item) => checkedItems[item.id]).length;

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleLocateQiblah = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoState({ status: 'error', message: 'Geolocation is not supported in this browser.' });
      return;
    }
    setGeoState({ status: 'loading' });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const { bearingDeg, distanceKm } = computeQiblahBearing(latitude, longitude);
        setGeoState({
          status: 'ready',
          bearingDeg,
          distanceKm,
          lat: latitude,
          lng: longitude,
        });
      },
      (err) => {
        setGeoState({
          status: 'error',
          message: err.message || 'Location access denied. Enable GPS to calculate your Qiblah bearing.',
        });
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Header Banner */}
      <div className="card" style={{ padding: '22px' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
          Field Utility Companion • Offline Ready
        </span>
        <h2 className="font-serif-display" style={{ margin: '4px 0 6px', fontSize: '1.7rem', color: 'var(--bg-emerald-deep)' }}>
          Pilgrim Toolkit: Counter, Checklist, Fiqh &amp; Safety
        </h2>
        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
          Designed for live use on the ground in Makkah, Mina, Arafah &amp; Muzdalifah—automatically tailored to your selected route (<strong>{entryCity === 'madinah' ? 'Madinah MED' : 'Jeddah JED'}</strong>), Nusuk (<strong>{hajjType.toUpperCase()}</strong>), and rulings filter. Your progress saves locally on your device.
        </p>
      </div>

      {/* 1. Live Pocket Tawaf & Sa'i Counter */}
      <PocketTawafSaiCounter />

      {/* 2. Interactive Packing & Nusuk Checklist + Heat Safety & Qiblah */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '18px', alignItems: 'start' }}>
        {/* Checklist Card */}
        <div className="card" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
            <div>
              <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
                Personalized Readiness ({entryCity === 'jeddah' ? 'Jeddah Carry-On Rule' : 'Madinah Packing'})
              </span>
              <h3 className="font-serif-display" style={{ margin: '2px 0 0', fontSize: '1.42rem', color: 'var(--bg-emerald-deep)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Luggage size={18} color="var(--gold)" /> Packing &amp; Nusuk Checklist
              </h3>
            </div>
            <span style={{ padding: '4px 11px', borderRadius: '999px', background: 'var(--bg-emerald-soft)', color: 'var(--bg-emerald-deep)', fontWeight: 800, fontSize: '0.78rem' }}>
              {packedCount}/{checklist.length} Ready
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {checklist.map((item) => {
              const checked = !!checkedItems[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: '12px',
                    border: checked ? '1px solid #96c7e2' : '1px solid var(--border)',
                    background: checked ? 'rgba(232, 244, 252, 0.8)' : '#fff',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ marginTop: '2px', flexShrink: 0, color: checked ? '#256b94' : 'var(--ink-muted)' }}>
                    {checked ? <CheckSquare size={17} /> : <Square size={17} />}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--gold)' }}>
                      {item.category}
                    </div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, color: checked ? 'var(--ink-muted)' : 'var(--ink)', textDecoration: checked ? 'line-through' : 'none' }}>
                      {item.label}
                    </div>
                    {item.note && (
                      <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: '2px' }}>{item.note}</div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Heat Safety + Qiblah Finder */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Extreme Heat & Emergency Safety */}
          <div className="card" style={{ padding: '20px', background: 'linear-gradient(135deg, #fff6f4 0%, #fef8ec 100%)', borderColor: '#f1c2b8' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <ThermometerSun size={20} color="#9e2a2b" />
              <h3 className="font-serif-display" style={{ margin: 0, fontSize: '1.35rem', color: '#8a1c1d' }}>
                Extreme Heat Safety &amp; Saudi Emergency Lines
              </h3>
            </div>
            <p style={{ margin: '0 0 10px', fontSize: '0.84rem', color: '#471516' }}>
              Dhul Hijjah summers frequently exceed <strong>45°C (113°F+)</strong> on bare stone in Mina, Arafah &amp; Jamarat. Prioritize safety—Islam forbids self-harm:
            </p>
            <ul style={{ margin: '0 0 12px', paddingLeft: '18px', fontSize: '0.83rem', color: '#471516', display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <li>Carry a <strong>white umbrella</strong> at all times outdoors (permitted for men &amp; women in Ihram).</li>
              <li>Avoid unshaded outdoor walking between <strong>10:00 AM – 4:00 PM</strong> when tent/bus options exist; stone Jamarat in late afternoon/evening when permitted.</li>
              <li>Drink <strong>Zamzam + Oral Rehydration Salts (ORS)</strong> continuously—do not wait until thirsty.</li>
            </ul>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px', fontSize: '0.82rem' }}>
              <div style={{ padding: '10px 12px', borderRadius: '10px', background: '#fff', border: '1px solid #e7b5b5', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <PhoneCall size={16} color="#9e2a2b" />
                <div>
                  <strong style={{ display: 'block', color: '#8a1c1d' }}>911 / 997</strong>
                  <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>Emergency &amp; Ambulance</span>
                </div>
              </div>
              <div style={{ padding: '10px 12px', borderRadius: '10px', background: '#fff', border: '1px solid #e7b5b5', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle size={16} color="#b68936" />
                <div>
                  <strong style={{ display: 'block', color: '#785313' }}>937 • 1966</strong>
                  <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>Ministry of Health / Hajj</span>
                </div>
              </div>
            </div>
          </div>

          {/* Live Qiblah Bearing & Kaaba Distance Widget */}
          <div className="card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
              <div>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
                  GPS Direction Utility
                </span>
                <h3 className="font-serif-display" style={{ margin: '2px 0 0', fontSize: '1.35rem', color: 'var(--bg-emerald-deep)', display: 'flex', alignItems: 'center', gap: '7px' }}>
                  <Compass size={18} color="var(--gold)" /> Qiblah Bearing &amp; Distance
                </h3>
              </div>
              <button type="button" className="pill-btn active" onClick={handleLocateQiblah} style={{ fontSize: '0.8rem' }}>
                <Navigation size={14} /> {geoState.status === 'loading' ? 'Locating...' : 'Find My Qiblah'}
              </button>
            </div>

            <p style={{ margin: '0 0 10px', fontSize: '0.83rem', color: 'var(--ink-muted)' }}>
              Calculates the exact Great-Circle compass bearing toward the Holy Kaaba (21.4225° N, 39.8262° E) from your device GPS—useful on the Plain of Arafah or inside tents.
            </p>

            {geoState.status === 'ready' && geoState.bearingDeg !== undefined && (
              <div style={{ padding: '14px', borderRadius: '14px', background: 'var(--bg-emerald-soft)', border: '1px solid #96c7e2', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14px', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--bg-emerald-deep)' }}>
                    Qiblah Direction From Your Location
                  </div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--bg-emerald-deep)' }}>
                    {geoState.bearingDeg.toFixed(1)}° {compassDirection(geoState.bearingDeg)}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                    Distance to Kaaba: <strong>{geoState.distanceKm! < 20 ? `${geoState.distanceKm!.toFixed(2)} km` : `${Math.round(geoState.distanceKm!).toLocaleString()} km`}</strong>
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    border: '2px solid var(--bg-emerald-deep)',
                    background: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}
                >
                  <span style={{ position: 'absolute', top: '3px', fontSize: '0.62rem', fontWeight: 800, color: 'var(--ink-muted)' }}>N</span>
                  <div
                    style={{
                      width: '4px',
                      height: '40px',
                      transform: `rotate(${geoState.bearingDeg}deg)`,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                    }}
                  >
                    <div style={{ width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: '18px solid #b68936' }} />
                    <div style={{ width: '3px', height: '18px', background: '#256b94' }} />
                  </div>
                </div>
              </div>
            )}

            {geoState.status === 'error' && (
              <div style={{ padding: '10px 12px', borderRadius: '10px', background: 'var(--danger-soft)', color: '#7a1c1d', fontSize: '0.82rem' }}>
                {geoState.message}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Fiqh "What If?" & Mistake / Dam Quick-Solver */}
      <div className="card" style={{ padding: '22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <HelpCircle size={18} color="var(--gold)" />
          <span style={{ fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
            Calm Problem-Solving Reference
          </span>
        </div>
        <h3 className="font-serif-display" style={{ margin: '0 0 12px', fontSize: '1.48rem', color: 'var(--bg-emerald-deep)' }}>
          Fiqh “What If?” &amp; Mistake / Dam Quick-Solver
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {FIQH_WHAT_IFS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={item.q}
                style={{
                  borderRadius: '12px',
                  border: '1px solid var(--border)',
                  background: isOpen ? 'var(--bg-parchment)' : '#fff',
                  overflow: 'hidden',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    background: 'transparent',
                    border: 'none',
                    textAlign: 'left',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    cursor: 'pointer',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    color: 'var(--bg-emerald-deep)',
                  }}
                >
                  <span>{item.q}</span>
                  {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {isOpen && (
                  <div style={{ padding: '0 14px 13px', fontSize: '0.86rem', color: 'var(--ink)', lineHeight: 1.6 }}>
                    <Sparkles size={13} color="var(--gold)" style={{ display: 'inline', marginRight: '6px', verticalAlign: '-2px' }} />
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
