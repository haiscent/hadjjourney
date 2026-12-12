import React from 'react';
import { Plane, Bus, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { EntryCity } from '../data/hajjData';
import { MiqatMapVisualizer } from './MiqatMapVisualizer';

interface MadinahVsJeddahCompareProps {
  entryCity: EntryCity;
  onChangeEntryCity: (city: EntryCity) => void;
}

const COMPARISON_ROWS = [
  {
    aspect: 'Miqat Boundary Status',
    madinah: 'OUTSIDE the Miqat (~450 km north of Makkah).',
    jeddah: 'INSIDE the Miqat boundary (~75 km west of Makkah).',
  },
  {
    aspect: 'What to Wear on International Flight',
    madinah: 'Regular, comfortable travel clothes. No Ihram needed on the plane.',
    jeddah: 'Must carry Ihram in cabin bag and wear it BEFORE landing (at departure/layover airport or on the plane).',
  },
  {
    aspect: 'Exact Moment You Enter Ihram (Niyyah + Talbiyah)',
    madinah: 'Days later on land, when leaving Madinah for Makkah at Miqat Dhul Hulayfah (Abyar Ali).',
    jeddah: 'IN THE AIR ~20–30 min before landing in Jeddah (at the pilot’s Miqat announcement).',
  },
  {
    aspect: 'Ease of Ghusl & Preparation',
    madinah: 'Very relaxed — bathe, apply perfume to body, pray 2 rak‘ahs in your Madinah hotel or Dhul Hulayfah mosque.',
    jeddah: 'Must do Ghusl before boarding or at layover; changing in cramped airplane lavatories is challenging.',
  },
  {
    aspect: 'When You Visit Madinah (Masjid an-Nabawi)',
    madinah: 'BEFORE Hajj (upon arrival), then head straight to Makkah in Ihram.',
    jeddah: 'AFTER Hajj (following Tawaf al-Wada‘), before flying home from Madinah or returning via Jeddah.',
  },
  {
    aspect: 'Risk of Missing the Miqat',
    madinah: 'Very low — bus drivers and Haramain Train staff clearly stop/announce Dhul Hulayfah.',
    jeddah: 'Higher — sleeping through the plane’s announcement means crossing into Jeddah without Ihram, requiring travel out to a Miqat or a Dam (sacrifice).',
  },
  {
    aspect: 'Does It Change Hajj Rites on 8th–13th Dhul Hijjah?',
    madinah: 'No! Once in Makkah, the rites of 8th–13th Dhul Hijjah (Mina, Arafah, Muzdalifah, Jamarat) are 100% identical.',
    jeddah: 'No! Once in Makkah, the rites of 8th–13th Dhul Hijjah (Mina, Arafah, Muzdalifah, Jamarat) are 100% identical.',
  },
];

export const MadinahVsJeddahCompare: React.FC<MadinahVsJeddahCompareProps> = ({ entryCity, onChangeEntryCity }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <MiqatMapVisualizer entryCity={entryCity} onChangeEntryCity={onChangeEntryCity} />

      <div className="card" style={{ padding: '22px' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
          Complete Side-by-Side Comparison
        </span>
        <h2 className="font-serif-display" style={{ margin: '4px 0 14px', fontSize: '1.65rem', color: 'var(--bg-emerald-deep)' }}>
          How Hajj Differs When Landing in Madinah (MED) vs. Jeddah (JED)
        </h2>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
            <thead>
              <tr style={{ background: 'var(--bg-emerald-deep)', color: '#fff' }}>
                <th style={{ textAlign: 'left', padding: '12px 14px', borderRadius: '10px 0 0 0' }}>Stage / Ruling</th>
                <th style={{ textAlign: 'left', padding: '12px 14px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Bus size={15} /> Landing in Madinah (MED)
                  </span>
                </th>
                <th style={{ textAlign: 'left', padding: '12px 14px', borderRadius: '0 10px 0 0' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Plane size={15} /> Landing in Jeddah (JED)
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, idx) => (
                <tr key={row.aspect} style={{ background: idx % 2 === 0 ? '#fff' : '#FAF7F0', borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '12px 14px', fontWeight: 700, color: 'var(--bg-emerald-deep)', verticalAlign: 'top', width: '24%' }}>
                    {row.aspect}
                  </td>
                  <td style={{ padding: '12px 14px', verticalAlign: 'top', width: '38%' }}>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
                      <CheckCircle2 size={15} color="#0b3b2e" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{row.madinah}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 14px', verticalAlign: 'top', width: '38%' }}>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
                      {idx <= 2 || idx === 5 ? (
                        <AlertTriangle size={15} color="#9e2a2b" style={{ flexShrink: 0, marginTop: '3px' }} />
                      ) : (
                        <ArrowRight size={15} color="#B88B3A" style={{ flexShrink: 0, marginTop: '3px' }} />
                      )}
                      <span>{row.jeddah}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
