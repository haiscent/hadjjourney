import React from 'react';
import { HajjType, CALENDAR_MATRIX } from '../data/hajjData';

interface CalendarAndNusukViewProps {
  hajjType: HajjType;
  onChangeHajjType: (type: HajjType) => void;
}

const NUSUK_ROWS = [
  {
    feature: 'Who Usually Performs It',
    tamattu: 'Most international pilgrims (Best & most flexible)',
    qiran: 'Pilgrims bringing sacrificial livestock from outside / tight schedule',
    ifrad: 'Residents of Makkah or those performing Hajj only without Umrah',
  },
  {
    feature: 'Miqat Niyyah',
    tamattu: 'Labbayk Allahumma ‘Umratan (Umrah only)',
    qiran: 'Labbayk Allahumma Hajjan wa ‘Umratan (Both)',
    ifrad: 'Labbayk Allahumma Hajjan (Hajj only)',
  },
  {
    feature: 'Between Arrival & 8th Dhul Hijjah',
    tamattu: 'Perform Umrah (Tawaf + Sa‘i + Taqsir) → EXIT Ihram & wear normal clothes!',
    qiran: 'Perform Tawaf al-Qudum (+ optional Sa‘i) → STAY in Ihram continuously!',
    ifrad: 'Perform Tawaf al-Qudum (+ optional Sa‘i) → STAY in Ihram continuously!',
  },
  {
    feature: '8th Dhul Hijjah (Mina)',
    tamattu: 'Re-enter Ihram for Hajj from Makkah hotel',
    qiran: 'Already in Ihram from Miqat',
    ifrad: 'Already in Ihram from Miqat',
  },
  {
    feature: '10th Dhul Hijjah Sa‘i',
    tamattu: 'Full Hajj Sa‘i REQUIRED after Tawaf al-Ifadah',
    qiran: 'Only if you skipped Sa‘i after Tawaf al-Qudum',
    ifrad: 'Only if you skipped Sa‘i after Tawaf al-Qudum',
  },
  {
    feature: 'Hady (Sacrificial Animal)',
    tamattu: 'OBLIGATORY (or 10 days fasting if unable: 3 in Hajj + 7 at home)',
    qiran: 'OBLIGATORY (or 10 days fasting if unable)',
    ifrad: 'NOT obligatory',
  },
];

export const CalendarAndNusukView: React.FC<CalendarAndNusukViewProps> = ({ hajjType, onChangeHajjType }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Day-by-Day Arabic Calendar Matrix */}
      <div className="card" style={{ padding: '22px' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
          Hijri Day-by-Day Blueprint
        </span>
        <h2 className="font-serif-display" style={{ margin: '4px 0 14px', fontSize: '1.65rem', color: 'var(--bg-emerald-deep)' }}>
          Complete Hajj Arabic Calendar, Prayer Rules & Ihram Timeline
        </h2>

        <div className="calendar-table-wrap">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
            <thead>
              <tr style={{ background: 'var(--bg-emerald-deep)', color: '#fff' }}>
                <th style={{ textAlign: 'left', padding: '11px 12px', borderRadius: '10px 0 0 0' }}>Arabic Day (Hijri)</th>
                <th style={{ textAlign: 'left', padding: '11px 12px' }}>Stage & Location</th>
                <th style={{ textAlign: 'left', padding: '11px 12px' }}>Ihram Status</th>
                <th style={{ textAlign: 'left', padding: '11px 12px' }}>Salah (Prayer) Rule</th>
                <th style={{ textAlign: 'left', padding: '11px 12px', borderRadius: '0 10px 0 0' }}>Core Rites</th>
              </tr>
            </thead>
            <tbody>
              {CALENDAR_MATRIX.map((row, i) => (
                <tr key={row.day} style={{ background: i % 2 === 0 ? '#fff' : '#FAF7F0', borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '11px 12px', fontWeight: 800, color: 'var(--bg-emerald-deep)', whiteSpace: 'nowrap' }}>{row.day}</td>
                  <td style={{ padding: '11px 12px' }}>
                    <strong>{row.title}</strong>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{row.location}</div>
                  </td>
                  <td style={{ padding: '11px 12px' }}>{row.ihram}</td>
                  <td style={{ padding: '11px 12px' }}>{row.prayers}</td>
                  <td style={{ padding: '11px 12px', fontWeight: 600 }}>{row.keyRite}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View for Hijri Calendar */}
        <div className="calendar-mobile-cards">
          {CALENDAR_MATRIX.map((row) => (
            <div key={row.day} style={{ padding: '13px', borderRadius: '12px', background: '#fff', border: '1px solid var(--border)', fontSize: '0.83rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontWeight: 800, color: 'var(--bg-emerald-deep)' }}>{row.day}</span>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', background: 'var(--bg-sand)', color: 'var(--gold)' }}>{row.location}</span>
              </div>
              <div style={{ fontWeight: 700, marginBottom: '5px' }}>{row.title}</div>
              <div><strong>Ihram:</strong> {row.ihram}</div>
              <div><strong>Salah:</strong> {row.prayers}</div>
              <div style={{ marginTop: '4px', color: 'var(--bg-emerald-deep)', fontWeight: 600 }}>Core Rite: {row.keyRite}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tamattu vs Qiran vs Ifrad Matrix */}
      <div className="card" style={{ padding: '22px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
              Comparing the 3 Types of Hajj (Ansak)
            </span>
            <h2 className="font-serif-display" style={{ margin: '4px 0 0', fontSize: '1.55rem', color: 'var(--bg-emerald-deep)' }}>
              Tamattu‘ vs. Qiran vs. Ifrad
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            {(['tamattu', 'qiran', 'ifrad'] as HajjType[]).map((type) => (
              <button
                key={type}
                type="button"
                className={`pill-btn ${hajjType === type ? 'active' : ''}`}
                onClick={() => onChangeHajjType(type)}
              >
                {type === 'tamattu' ? 'Tamattu‘' : type === 'qiran' ? 'Qiran' : 'Ifrad'}
                {hajjType === type ? ' (Active)' : ''}
              </button>
            ))}
          </div>
        </div>

        <div className="calendar-table-wrap">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
            <thead>
              <tr style={{ background: 'var(--bg-sand)', color: 'var(--bg-emerald-deep)' }}>
                <th style={{ textAlign: 'left', padding: '11px 12px' }}>Comparison Point</th>
                <th style={{ textAlign: 'left', padding: '11px 12px', background: hajjType === 'tamattu' ? 'var(--bg-emerald-soft)' : undefined }}>
                  Hajj al-Tamattu‘{hajjType === 'tamattu' ? ' ★' : ''}
                </th>
                <th style={{ textAlign: 'left', padding: '11px 12px', background: hajjType === 'qiran' ? 'var(--bg-emerald-soft)' : undefined }}>
                  Hajj al-Qiran{hajjType === 'qiran' ? ' ★' : ''}
                </th>
                <th style={{ textAlign: 'left', padding: '11px 12px', background: hajjType === 'ifrad' ? 'var(--bg-emerald-soft)' : undefined }}>
                  Hajj al-Ifrad{hajjType === 'ifrad' ? ' ★' : ''}
                </th>
              </tr>
            </thead>
            <tbody>
              {NUSUK_ROWS.map((row, idx) => (
                <tr key={row.feature} style={{ background: idx % 2 === 0 ? '#fff' : '#FAF7F0', borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '11px 12px', fontWeight: 700, color: 'var(--bg-emerald-deep)' }}>{row.feature}</td>
                  <td style={{ padding: '11px 12px', background: hajjType === 'tamattu' ? 'rgba(209, 232, 247, 0.55)' : undefined }}>{row.tamattu}</td>
                  <td style={{ padding: '11px 12px', background: hajjType === 'qiran' ? 'rgba(209, 232, 247, 0.55)' : undefined }}>{row.qiran}</td>
                  <td style={{ padding: '11px 12px', background: hajjType === 'ifrad' ? 'rgba(209, 232, 247, 0.55)' : undefined }}>{row.ifrad}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View for Nusuk Comparison */}
        <div className="calendar-mobile-cards">
          {NUSUK_ROWS.map((row) => (
            <div key={row.feature} style={{ padding: '13px', borderRadius: '12px', background: '#fff', border: '1px solid var(--border)', fontSize: '0.83rem', display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <div style={{ fontWeight: 800, color: 'var(--bg-emerald-deep)' }}>{row.feature}</div>
              <div style={{ padding: '6px 8px', borderRadius: '8px', background: hajjType === 'tamattu' ? 'var(--bg-emerald-soft)' : 'var(--bg-sand)' }}>
                <strong>Tamattu‘{hajjType === 'tamattu' ? ' (Active)' : ''}:</strong> {row.tamattu}
              </div>
              <div style={{ padding: '6px 8px', borderRadius: '8px', background: hajjType === 'qiran' ? 'var(--bg-emerald-soft)' : 'var(--bg-sand)' }}>
                <strong>Qiran{hajjType === 'qiran' ? ' (Active)' : ''}:</strong> {row.qiran}
              </div>
              <div style={{ padding: '6px 8px', borderRadius: '8px', background: hajjType === 'ifrad' ? 'var(--bg-emerald-soft)' : 'var(--bg-sand)' }}>
                <strong>Ifrad{hajjType === 'ifrad' ? ' (Active)' : ''}:</strong> {row.ifrad}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
