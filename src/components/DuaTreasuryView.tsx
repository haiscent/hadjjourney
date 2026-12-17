import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { DUAS, DuaItem } from '../data/hajjData';
import { DuaCard } from './DuaCard';

const CATEGORIES: { id: 'all' | DuaItem['category']; label: string }[] = [
  { id: 'all', label: 'All Recitations' },
  { id: 'travel', label: 'Travel' },
  { id: 'ihram', label: 'Ihram & Talbiyah' },
  { id: 'tawaf', label: 'Tawaf & Zamzam' },
  { id: 'sai', label: 'Sa‘i (Safa & Marwah)' },
  { id: 'arafah', label: 'Arafah & Muzdalifah' },
  { id: 'jamarat', label: 'Jamarat & Tashriq' },
  { id: 'general', label: 'Masjid Entry/Exit' },
];

export const DuaTreasuryView: React.FC = () => {
  const [category, setCategory] = useState<'all' | DuaItem['category']>('all');
  const [query, setQuery] = useState('');

  const allDuas = Object.values(DUAS);
  const filtered = allDuas.filter((d) => {
    const matchesCat = category === 'all' || d.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      d.title.toLowerCase().includes(q) ||
      d.occasion.toLowerCase().includes(q) ||
      d.transliteration.toLowerCase().includes(q) ||
      d.translation.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="card" style={{ padding: '20px' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
          Complete Recitations & Supplications
        </span>
        <h2 className="font-serif-display" style={{ margin: '4px 0 12px', fontSize: '1.65rem', color: 'var(--bg-emerald-deep)' }}>
          Hajj Du‘a & Dhikr Treasury (Arabic, Transliteration & Translation)
        </h2>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`pill-btn ${category === c.id ? 'active' : ''}`}
                style={{ fontSize: '0.78rem', padding: '5px 12px' }}
                onClick={() => setCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', flex: '1 1 250px', maxWidth: '340px' }}>
            <Search size={15} style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-muted)' }} />
            <input
              type="text"
              placeholder="Search du‘as or occasions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 12px 8px 34px',
                borderRadius: '999px',
                border: '1px solid var(--border)',
                background: 'var(--bg-parchment)',
                fontSize: '0.84rem',
                outline: 'none',
              }}
            />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px', alignItems: 'start' }}>
        {filtered.map((dua) => (
          <DuaCard key={dua.id} dua={dua} />
        ))}
      </div>
    </div>
  );
};
