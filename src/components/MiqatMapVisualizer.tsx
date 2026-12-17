import React, { useState } from 'react';
import { Plane, Bus, AlertTriangle, CheckCircle2, MapPin, Compass } from 'lucide-react';
import { EntryCity, MIQAT_POINTS } from '../data/hajjData';

interface MiqatMapVisualizerProps {
  entryCity: EntryCity;
  onChangeEntryCity: (city: EntryCity) => void;
}

type FlightOrigin = 'west' | 'south' | 'east' | 'northeast';

const FLIGHT_ORIGINS: Record<
  FlightOrigin,
  { label: string; region: string; miqat: string; startX: number; startY: number; crossX: number; crossY: number }
> = {
  west: {
    label: 'North America / Europe / N. Africa',
    region: 'Northwest Corridor',
    miqat: 'Al-Juhfah (Rabigh)',
    startX: 35,
    startY: 165,
    crossX: 162,
    crossY: 256,
  },
  south: {
    label: 'South & SE Asia / Yemen / E. Africa',
    region: 'Southern Corridor',
    miqat: 'Yalamlam',
    startX: 380,
    startY: 475,
    crossX: 280,
    crossY: 424,
  },
  east: {
    label: 'GCC / Riyadh / East Asia (via Gulf)',
    region: 'Eastern Corridor',
    miqat: 'Qarn al-Manazil',
    startX: 430,
    startY: 345,
    crossX: 356,
    crossY: 342,
  },
  northeast: {
    label: 'Iraq / Iran / Central Asia',
    region: 'Northeastern Corridor',
    miqat: 'Dhat ‘Irq',
    startX: 425,
    startY: 190,
    crossX: 348,
    crossY: 262,
  },
};

export const MiqatMapVisualizer: React.FC<MiqatMapVisualizerProps> = ({ entryCity, onChangeEntryCity }) => {
  const [selectedMiqatId, setSelectedMiqatId] = useState<string>(
    entryCity === 'madinah' ? 'dhul-hulayfah' : 'al-juhfah'
  );
  const [flightOrigin, setFlightOrigin] = useState<FlightOrigin>('west');

  const activeMiqat = MIQAT_POINTS.find((m) => m.id === selectedMiqatId) || MIQAT_POINTS[0];
  const flight = FLIGHT_ORIGINS[flightOrigin];

  return (
    <div className="card" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', alignItems: 'center', marginBottom: '14px' }}>
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--gold)' }}>
            Interactive Miqat & Entry Corridor Map
          </span>
          <h3 className="font-serif-display" style={{ margin: '2px 0 0', fontSize: '1.45rem', color: 'var(--bg-emerald-deep)' }}>
            {entryCity === 'madinah'
              ? 'Madinah Arrival (MED) → Land Miqat at Dhul Hulayfah'
              : 'Jeddah Arrival (JED) → In-Flight Miqat Before Landing'}
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`pill-btn ${entryCity === 'madinah' ? 'active' : ''}`}
            onClick={() => {
              onChangeEntryCity('madinah');
              setSelectedMiqatId('dhul-hulayfah');
            }}
          >
            <Bus size={15} /> Land in Madinah (MED)
          </button>
          <button
            type="button"
            className={`pill-btn ${entryCity === 'jeddah' ? 'active' : ''}`}
            onClick={() => {
              onChangeEntryCity('jeddah');
              setSelectedMiqatId('al-juhfah');
            }}
          >
            <Plane size={15} /> Land in Jeddah (JED)
          </button>
        </div>
      </div>

      {entryCity === 'jeddah' && (
        <div style={{ marginBottom: '14px', padding: '10px 14px', background: 'var(--bg-sand)', borderRadius: '12px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--ink-muted)' }}>Flight Origin Corridor:</span>
          {(Object.keys(FLIGHT_ORIGINS) as FlightOrigin[]).map((key) => (
            <button
              key={key}
              type="button"
              className={`pill-btn ${flightOrigin === key ? 'active-gold' : ''}`}
              style={{ padding: '4px 10px', fontSize: '0.76rem' }}
              onClick={() => {
                setFlightOrigin(key);
                if (key === 'west') setSelectedMiqatId('al-juhfah');
                if (key === 'south') setSelectedMiqatId('yalamlam');
                if (key === 'east') setSelectedMiqatId('qarn-al-manazil');
                if (key === 'northeast') setSelectedMiqatId('dhat-irq');
              }}
            >
              {FLIGHT_ORIGINS[key].label}
            </button>
          ))}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1.25fr) minmax(240px, 1fr)', gap: '16px', alignItems: 'start' }}>
        {/* SVG Map */}
        <div style={{ background: '#F6F1E3', borderRadius: '16px', border: '1px solid var(--border)', overflow: 'hidden', position: 'relative' }}>
          <svg viewBox="0 0 460 500" style={{ width: '100%', height: 'auto', display: 'block' }}>
            <defs>
              <linearGradient id="redSea" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#CBE4EE" />
                <stop offset="100%" stopColor="#9AC8DC" />
              </linearGradient>
              <marker id="arrowEmerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#256b94" />
              </marker>
              <marker id="arrowDanger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#9e2a2b" />
              </marker>
            </defs>

            {/* Land background */}
            <rect x="0" y="0" width="460" height="500" fill="#F4EDE0" />

            {/* Red Sea coastline on left */}
            <path d="M 0,0 L 142,0 Q 158,120 144,210 Q 152,275 182,330 Q 192,400 220,500 L 0,500 Z" fill="url(#redSea)" />
            <text x="58" y="340" fill="#2A657C" fontSize="13" fontWeight="700" letterSpacing="2" transform="rotate(-70 58 340)">
              RED SEA
            </text>

            {/* Miqat Outer Boundary Ring (Al-Hill / Miqat Zone) */}
            <ellipse
              cx="268"
              cy="332"
              rx="108"
              ry="102"
              fill="rgba(184, 139, 58, 0.08)"
              stroke="#B88B3A"
              strokeWidth="2.5"
              strokeDasharray="7 5"
            />
            <text x="268" y="218" textAnchor="middle" fill="#8C6520" fontSize="10.5" fontWeight="700">
              MIQAT BOUNDARY LINE (MAWAQIT)
            </text>

            {/* Haram Boundary inside */}
            <circle cx="268" cy="336" r="28" fill="rgba(45, 117, 158, 0.1)" stroke="#256B94" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Makkah */}
            <g transform="translate(268, 336)">
              <circle r="10" fill="#181A18" stroke="#D4A853" strokeWidth="2.5" />
              <rect x="-4" y="-4" width="8" height="8" fill="#181A18" stroke="#D4A853" strokeWidth="1.2" />
              <text x="0" y="23" textAnchor="middle" fill="#256B94" fontSize="11.5" fontWeight="800">
                MAKKAH (Kaaba)
              </text>
            </g>

            {/* Jeddah - clearly INSIDE Miqat ring! */}
            <g transform="translate(194, 332)">
              <circle r="7" fill={entryCity === 'jeddah' ? '#9e2a2b' : '#4a5550'} stroke="#fff" strokeWidth="2" />
              {entryCity === 'jeddah' && <circle r="13" fill="none" stroke="#9e2a2b" strokeWidth="1.5" className="animate-pulse-ring" />}
              <text x="-8" y="18" textAnchor="middle" fill={entryCity === 'jeddah' ? '#9e2a2b' : '#2c3531'} fontSize="11.5" fontWeight="800">
                Jeddah (JED)
              </text>
              <text x="-8" y="30" textAnchor="middle" fill="#9e2a2b" fontSize="9.2" fontWeight="700">
                INSIDE Miqat!
              </text>
            </g>

            {/* Madinah - clearly OUTSIDE Miqat ring! */}
            <g transform="translate(238, 88)">
              <circle r="8" fill={entryCity === 'madinah' ? '#256b94' : '#4a5550'} stroke="#fff" strokeWidth="2" />
              {entryCity === 'madinah' && <circle r="15" fill="none" stroke="#256b94" strokeWidth="2" className="animate-pulse-ring" />}
              <text x="14" y="-2" fill="#256b94" fontSize="12.5" fontWeight="800">
                Madinah (MED)
              </text>
              <text x="14" y="11" fill="#3986B2" fontSize="9.5" fontWeight="600">
                OUTSIDE Miqat (No Ihram on plane)
              </text>
            </g>

            {/* Routes depending on Entry City */}
            {entryCity === 'madinah' ? (
              <g>
                {/* Flight into Madinah without Ihram */}
                <path
                  d="M 35,45 Q 130,62 226,86"
                  fill="none"
                  stroke="#5A655F"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                  markerEnd="url(#arrowEmerald)"
                />
                <text x="115" y="48" textAnchor="middle" fill="#2c3531" fontSize="9.8" fontWeight="700">
                  Flight in regular clothes
                </text>

                {/* Madinah -> Dhul Hulayfah -> Makkah */}
                <path
                  d="M 238,97 L 235,114"
                  fill="none"
                  stroke="#256b94"
                  strokeWidth="3"
                />
                <path
                  d="M 235,132 Q 222,225 262,324"
                  fill="none"
                  stroke="#256b94"
                  strokeWidth="3.2"
                  markerEnd="url(#arrowEmerald)"
                />
                <rect x="86" y="168" width="136" height="32" rx="6" fill="#256b94" />
                <text x="154" y="182" textAnchor="middle" fill="#fff" fontSize="9.2" fontWeight="700">
                  In Ihram from Dhul Hulayfah
                </text>
                <text x="154" y="193" textAnchor="middle" fill="#d4a853" fontSize="8.5" fontWeight="600">
                  Bus / Haramain Train (~450 km)
                </text>
              </g>
            ) : (
              <g>
                {/* Flight crossing Miqat line BEFORE Jeddah */}
                <path
                  d={`M ${flight.startX},${flight.startY} L ${flight.crossX},${flight.crossY}`}
                  fill="none"
                  stroke="#5A655F"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <path
                  d={`M ${flight.crossX},${flight.crossY} L 194,332`}
                  fill="none"
                  stroke="#9e2a2b"
                  strokeWidth="3.2"
                  markerEnd="url(#arrowDanger)"
                />
                {/* Crossing marker */}
                <circle cx={flight.crossX} cy={flight.crossY} r="7" fill="#d4a853" stroke="#9e2a2b" strokeWidth="2.5" />
                <rect x={Math.min(Math.max(flight.crossX - 65, 8), 275)} y={flight.crossY - 36} width="142" height="24" rx="6" fill="#9e2a2b" />
                <text x={Math.min(Math.max(flight.crossX - 65, 8), 275) + 71} y={flight.crossY - 21} textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">
                  ENTER IHRAM IN AIR HERE!
                </text>

                {/* Jeddah to Makkah in Ihram */}
                <path
                  d="M 202,332 L 254,335"
                  fill="none"
                  stroke="#9e2a2b"
                  strokeWidth="2.8"
                  markerEnd="url(#arrowDanger)"
                />
              </g>
            )}

            {/* 5 Miqat clickable nodes */}
            {MIQAT_POINTS.map((m) => {
              const isSelected = m.id === activeMiqat.id;
              const isJuhfah = m.id === 'al-juhfah';
              return (
                <g
                  key={m.id}
                  transform={`translate(${m.x}, ${m.y})`}
                  style={{ cursor: 'pointer', outline: 'none' }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select Miqat ${m.name}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedMiqatId(m.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedMiqatId(m.id);
                    }
                  }}
                >
                  <circle
                    r={isSelected ? 9 : 6.5}
                    fill={isSelected ? '#B88B3A' : '#fff'}
                    stroke="#256B94"
                    strokeWidth={isSelected ? 2.5 : 2}
                  />
                  <text
                    x={isJuhfah ? 0 : 13}
                    y={isJuhfah ? 20 : 4}
                    textAnchor={isJuhfah ? 'middle' : 'start'}
                    fill="#181A18"
                    fontSize="10"
                    fontWeight={isSelected ? '800' : '600'}
                    style={{ paintOrder: 'stroke', stroke: '#FAF7F0', strokeWidth: 3.2, strokeLinejoin: 'round' }}
                  >
                    {m.name.split(' (')[0]}
                  </text>
                </g>
              );
            })}

            {/* Compass */}
            <g transform="translate(415, 42)">
              <circle r="18" fill="#fff" stroke="#E3DBC8" strokeWidth="1.5" />
              <text x="0" y="-5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#256B94">N</text>
              <path d="M 0,-3 L 4,7 L 0,4 L -4,7 Z" fill="#B88B3A" />
            </g>
          </svg>
          <div style={{ padding: '8px 12px', fontSize: '0.76rem', color: 'var(--ink-muted)', background: '#EFE7D4', borderTop: '1px solid var(--border)' }}>
            Tip: Click any Miqat circle on the map to inspect its location and ruling.
          </div>
        </div>

        {/* Info & Comparison Side Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Active Route Callout */}
          <div
            style={{
              padding: '14px 16px',
              borderRadius: '14px',
              background: entryCity === 'jeddah' ? 'var(--danger-soft)' : 'var(--bg-emerald-soft)',
              border: `1px solid ${entryCity === 'jeddah' ? '#e7b5b5' : '#add4ec'}`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              {entryCity === 'jeddah' ? (
                <AlertTriangle size={18} color="#9e2a2b" />
              ) : (
                <CheckCircle2 size={18} color="#256b94" />
              )}
              <strong style={{ fontSize: '0.92rem', color: entryCity === 'jeddah' ? '#7a1c1d' : '#256b94' }}>
                {entryCity === 'jeddah'
                  ? 'Jeddah Is INSIDE the Miqat!'
                  : 'Madinah Is OUTSIDE the Miqat!'}
              </strong>
            </div>
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink)' }}>
              {entryCity === 'jeddah'
                ? `Coming from ${flight.label}, your aircraft crosses parallel to ${flight.miqat} BEFORE touching down in Jeddah. Put on Ihram before or on the plane, and make Niyyah + Talbiyah upon the captain’s announcement (~20–30 min before landing).`
                : 'You fly into Madinah in normal clothes, rest at your hotel, visit Masjid an-Nabawi, and later bathe & enter Ihram calmly on land at Miqat Dhul Hulayfah (Abyar Ali) before heading to Makkah.'}
            </p>
          </div>

          {/* Selected Miqat Details */}
          <div style={{ padding: '14px 16px', borderRadius: '14px', background: 'var(--gold-soft)', border: '1px solid #e6d3a5' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', fontWeight: 700, color: '#8a621c' }}>
                  <MapPin size={14} /> SELECTED MIQAT POINT
                </div>
                <h4 style={{ margin: '4px 0 2px', fontSize: '1.05rem', color: 'var(--ink)' }}>{activeMiqat.name}</h4>
              </div>
              <span className="font-arabic" style={{ fontSize: '1.1rem', color: 'var(--bg-emerald-deep)', fontWeight: 700 }}>
                {activeMiqat.arabic}
              </span>
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', marginBottom: '6px' }}>
              <strong>Distance:</strong> {activeMiqat.distanceToMakkah}
            </div>
            <div style={{ fontSize: '0.83rem', color: 'var(--ink)', marginBottom: '6px' }}>
              <strong>Designated for:</strong> {activeMiqat.forWhom}
            </div>
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{activeMiqat.highlights}</p>
          </div>

          {/* Quick Haramain Train tip */}
          <div style={{ padding: '12px 14px', borderRadius: '12px', background: '#fff', border: '1px solid var(--border)', fontSize: '0.82rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--bg-emerald-deep)', marginBottom: '4px' }}>
              <Compass size={15} /> Haramain High-Speed Train Note
            </div>
            If taking the Haramain Train from Madinah to Makkah, wear your Ihram garments at the hotel before boarding; the train announces the Miqat line shortly after leaving Madinah station — make your Niyyah & Talbiyah right then in your seat!
          </div>
        </div>
      </div>
    </div>
  );
};
