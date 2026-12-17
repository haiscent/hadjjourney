import React from 'react';
import {
  Compass,
  Map as MapIcon,
  FileDown,
  Mail,
  Sparkles,
  Heart,
  Users,
  Clock,
  ShieldCheck,
  Plane,
  Bus,
  ArrowRight,
  BookOpen,
  FileCheck2,
} from 'lucide-react';
import { EntryCity } from '../data/hajjData';
import { KaabaLogo } from './KaabaLogo';

interface LandingPageProps {
  entryCity: EntryCity;
  onChangeEntryCity: (city: EntryCity) => void;
  onNavigateTab: (tab: 'simulator' | 'real-map' | 'entry-compare' | 'calendar' | 'duas' | 'paperwork' | 'toolkit' | 'contact', stepIdx?: number) => void;
  onOpenPdf: () => void;
}

const IMPORTANCE_PILLARS = [
  {
    icon: Sparkles,
    title: 'Complete Spiritual Rebirth',
    hadith: '“Whoever performs Hajj for the sake of Allah and does not commit obscenity or transgression returns as pure as the day his mother bore him.”',
    source: 'Sahih al-Bukhari & Sahih Muslim',
    body: 'Hajj is a lifelong reset. Every sincere step, tear at Arafah, and circuit around the Kaaba washes away past shortcomings and begins a new chapter of obedience.',
  },
  {
    icon: Users,
    title: 'Radical Equality & Global Unity',
    hadith: '“O mankind, indeed We have created you from male and female and made you peoples and tribes that you may know one another. Indeed, the most noble of you in the sight of Allah is the most righteous.”',
    source: 'Qur’an 49:13',
    body: 'In Ihram, kings and laborers, doctors and students, and Muslims from every continent wear two simple unstitched white sheets—dissolving race, wealth, and status.',
  },
  {
    icon: Clock,
    title: 'A Rehearsal for the Hereafter',
    hadith: '“Hajj is Arafah.”',
    source: 'Sunan al-Tirmidhi & Abu Dawud',
    body: 'Leaving home and worldly attachments, wrapping in shroud-like white cloth, and standing in millions on the open plain of Arafah reminds the soul of standing before Allah on Yawm al-Qiyamah.',
  },
  {
    icon: Heart,
    title: 'Living Legacy of Ibrahim, Hajar & Isma‘il',
    hadith: '“And proclaim to the people the Hajj; they will come to you on foot and on every lean camel from every distant pass.”',
    source: 'Qur’an 22:27',
    body: 'Every movement re-enacts complete trust in Allah: Tawaf around the House Ibrahim rebuilt, Sa‘i honoring Hajar’s faith, Hady recalling Ibrahim’s obedience, and Rami rejecting Shaytan.',
  },
];

const JOURNEY_CARDS = [
  {
    stepIdx: 0,
    tag: 'Before Travel',
    title: 'Preparation & Departure',
    desc: 'Sincere Tawbah, settling debts, packing Ihram & essentials, and Du‘a al-Safar.',
  },
  {
    stepIdx: 1,
    tag: 'Arrival & Miqat',
    title: 'Madinah vs. Jeddah Route',
    desc: 'Enter Ihram calmly on land at Dhul Hulayfah (MED) or in-flight before landing (JED).',
  },
  {
    stepIdx: 2,
    tag: 'Makkah',
    title: 'Tawaf, Zamzam & Sa‘i',
    desc: '7 circuits around the Kaaba, 2 rak‘ahs at Maqam Ibrahim, Zamzam, and 7 laps Safa–Marwah.',
  },
  {
    stepIdx: 3,
    tag: '8th Dhul Hijjah',
    title: 'Yawm al-Tarwiyah (Mina)',
    desc: 'Tamattu‘ re-enters Ihram; stay in Mina praying shortened (Qasr) uncombined prayers.',
  },
  {
    stepIdx: 4,
    tag: '9th Dhul Hijjah',
    title: 'Arafah & Muzdalifah',
    desc: 'Wuquf facing Qiblah until sunset, then combine Maghrib & Isha under Muzdalifah’s sky.',
  },
  {
    stepIdx: 6,
    tag: '10th–13th Dhul Hijjah',
    title: 'Eid, Rami & Farewell',
    desc: 'Stone Aqabah, Hady, shave/trim, Tawaf al-Ifadah, 3 days of Jamarat, and Tawaf al-Wada‘.',
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  entryCity,
  onChangeEntryCity,
  onNavigateTab,
  onOpenPdf,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
      {/* Hero Section with Transparent-Edge Kaaba Picture */}
      <section
        className="sacred-pattern"
        style={{
          color: '#fff',
          padding: '44px 20px 54px',
          borderBottom: '3px solid var(--gold)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '34px',
            alignItems: 'center',
          }}
        >
          {/* Left Editorial Column */}
          <div>
            <div
              className="font-arabic"
              style={{
                fontSize: '1.55rem',
                color: 'var(--gold-bright)',
                lineHeight: 1.7,
                marginBottom: '6px',
                textAlign: 'left',
              }}
            >
              وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا
            </div>
            <p style={{ margin: '0 0 16px', fontSize: '0.84rem', color: 'rgba(255,255,255,0.78)', fontStyle: 'italic' }}>
              “And [due] to Allah from the people is a pilgrimage to the House — for whoever is able to find thereto a way.” (Qur’an 3:97)
            </p>

            <div className="hero-badge-row" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' }}>
              <KaabaLogo size={36} />
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  background: 'rgba(212, 168, 83, 0.18)',
                  border: '1px solid rgba(212, 168, 83, 0.45)',
                  color: 'var(--gold-bright)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                }}
              >
                The Fifth Pillar of Islam • hadjjourney.com
              </span>
            </div>

            <h1
              className="font-serif-display"
              style={{
                margin: '0 0 14px',
                fontSize: 'clamp(2.25rem, 4.2vw, 3.45rem)',
                fontWeight: 700,
                lineHeight: 1.12,
                color: '#FAF7F0',
              }}
            >
              The Sacred Journey of a Lifetime: Understanding &amp; Performing Hajj
            </h1>

            <p style={{ margin: '0 0 22px', fontSize: '1.02rem', color: 'rgba(255,255,255,0.88)', maxWidth: '580px', lineHeight: 1.7 }}>
              Hajj is more than travel—it is humanity’s greatest annual gathering in worship of the One Creator. Explore why Hajj stands at the heart of Islam, then walk through every Hijri day, movement, du‘a, map, and Miqat ruling step by step.
            </p>

            {/* Primary CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
              <button
                type="button"
                className="pill-btn active-gold"
                style={{ padding: '11px 20px', fontSize: '0.92rem' }}
                onClick={() => onNavigateTab('simulator', 0)}
              >
                <Compass size={17} /> Launch 3D POV Simulator <ArrowRight size={16} />
              </button>

              <button
                type="button"
                className="pill-btn"
                style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)', padding: '11px 18px', fontSize: '0.9rem' }}
                onClick={() => onNavigateTab('real-map')}
              >
                <MapIcon size={16} /> Actual Geographic Map
              </button>

              <button
                type="button"
                className="pill-btn"
                style={{ background: 'rgba(255,255,255,0.95)', color: '#256b94', padding: '11px 18px', fontSize: '0.9rem' }}
                onClick={onOpenPdf}
              >
                <FileDown size={16} /> Complete PDF
              </button>
            </div>

            {/* Quick Route Selector */}
            <div
              style={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '8px',
                padding: '9px 14px',
                borderRadius: '14px',
                background: 'rgba(0,0,0,0.22)',
                border: '1px solid rgba(255,255,255,0.14)',
                fontSize: '0.82rem',
              }}
            >
              <span style={{ color: 'var(--gold-bright)', fontWeight: 700 }}>Planning your flight?</span>
              <button
                type="button"
                className={`pill-btn ${entryCity === 'madinah' ? 'active-gold' : ''}`}
                style={{ padding: '4px 11px', fontSize: '0.78rem' }}
                onClick={() => {
                  onChangeEntryCity('madinah');
                  onNavigateTab('simulator', 1);
                }}
              >
                <Bus size={13} /> Landing in Madinah
              </button>
              <button
                type="button"
                className={`pill-btn ${entryCity === 'jeddah' ? 'active-gold' : ''}`}
                style={{ padding: '4px 11px', fontSize: '0.78rem' }}
                onClick={() => {
                  onChangeEntryCity('jeddah');
                  onNavigateTab('simulator', 1);
                }}
              >
                <Plane size={13} /> Landing in Jeddah
              </button>
            </div>
          </div>

          {/* Right Column: Kaaba Picture with Transparent Feathered Edge */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            {/* Subtle golden radial aura behind transparent-edged Kaaba */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                width: '82%',
                aspectRatio: '1 / 1',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(226,184,98,0.34) 0%, rgba(45,117,158,0) 70%)',
                filter: 'blur(18px)',
                pointerEvents: 'none',
              }}
            />
            <img
              src="/images/kaaba-hero.jpg"
              alt="The Holy Kaaba in Masjid al-Haram surrounded by pilgrims in Tawaf"
              className="kaaba-transparent-edge"
              style={{ position: 'relative', zIndex: 1 }}
            />
            <div style={{ marginTop: '6px', fontSize: '0.76rem', color: 'rgba(255,255,255,0.72)', textAlign: 'center', position: 'relative', zIndex: 1 }}>
              Al-Ka‘bah al-Musharrafah — Masjid al-Haram, Makkah
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div style={{ maxWidth: '1220px', width: '100%', margin: '0 auto', padding: '44px 20px 56px', display: 'flex', flexDirection: 'column', gap: '46px' }}>
        {/* Section 1: What Is Hajj? */}
        <section>
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 24px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold)' }}>
              Understanding the Sacred Obligation
            </span>
            <h2 className="font-serif-display" style={{ margin: '6px 0 10px', fontSize: 'clamp(1.85rem, 3vw, 2.45rem)', color: 'var(--bg-emerald-deep)' }}>
              What Is Hajj?
            </h2>
            <p style={{ margin: 0, fontSize: '0.98rem', color: 'var(--ink-muted)' }}>
              In Arabic, <strong>Hajj (الحج)</strong> literally means <em>“to set out toward a great, honored destination.”</em> In Islamic law, it is the prescribed pilgrimage to the House of Allah (the Kaaba) in Makkah and the surrounding sacred plains during specific days of <strong>Dhul Hijjah</strong>.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
            <div className="card" style={{ padding: '22px' }}>
              <div style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '6px' }}>
                1. Who Must Perform It
              </div>
              <h3 className="font-serif-display" style={{ margin: '0 0 8px', fontSize: '1.35rem', color: 'var(--bg-emerald-deep)' }}>
                Once in a Lifetime (Upon Ability)
              </h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink)' }}>
                Hajj is the fifth pillar of Islam, obligatory <strong>once in a lifetime</strong> for every sane adult Muslim who has <em>Istita‘ah</em>—the physical health, safe passage, and lawful financial means to travel without leaving dependents neglected.
              </p>
            </div>

            <div className="card" style={{ padding: '22px' }}>
              <div style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '6px' }}>
                2. When &amp; Where
              </div>
              <h3 className="font-serif-display" style={{ margin: '0 0 8px', fontSize: '1.35rem', color: 'var(--bg-emerald-deep)' }}>
                8th–13th Dhul Hijjah in Makkah
              </h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink)' }}>
                While Umrah can be performed any day of the year, Hajj can <strong>only</strong> be performed during the appointed days of the 12th lunar month (<strong>Dhul Hijjah</strong>) across Masjid al-Haram, Mina, Arafah, and Muzdalifah.
              </p>
            </div>

            <div className="card" style={{ padding: '22px' }}>
              <div style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '6px' }}>
                3. The Prophetic Blueprint
              </div>
              <h3 className="font-serif-display" style={{ margin: '0 0 8px', fontSize: '1.35rem', color: 'var(--bg-emerald-deep)' }}>
                Answering Allah’s Eternal Call
              </h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink)' }}>
                Every pilgrim chants the <em>Talbiyah</em>—<strong>“Labbayk Allahumma Labbayk”</strong> (“Here I am at Your service, O Allah”)—responding to the call first proclaimed by Prophet Ibrahim (AS) and taught in perfection by Prophet Muhammad ﷺ.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Why Is Hajj So Important? */}
        <section
          style={{
            background: 'rgba(255, 255, 255, 0.54)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderRadius: '24px',
            border: '1px solid rgba(169, 207, 232, 0.72)',
            boxShadow: '0 10px 30px rgba(37, 107, 148, 0.08)',
            padding: '32px 26px',
          }}
        >
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 26px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold)' }}>
              Spiritual &amp; Human Significance
            </span>
            <h2 className="font-serif-display" style={{ margin: '6px 0 8px', fontSize: 'clamp(1.85rem, 3vw, 2.45rem)', color: 'var(--bg-emerald-deep)' }}>
              Why Is Hajj So Important?
            </h2>
            <p style={{ margin: 0, fontSize: '0.96rem', color: 'var(--ink-muted)' }}>
              Hajj unites body, wealth, heart, and community into one transformative act of worship. Here is why believers pray all their lives to make this journey:
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(265px, 1fr))', gap: '16px' }}>
            {IMPORTANCE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '12px',
                        background: 'var(--bg-emerald-deep)',
                        color: 'var(--gold-bright)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={19} />
                    </div>
                    <h3 className="font-serif-display" style={{ margin: 0, fontSize: '1.3rem', color: 'var(--bg-emerald-deep)' }}>
                      {item.title}
                    </h3>
                  </div>

                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink)' }}>{item.body}</p>

                  <div
                    style={{
                      marginTop: 'auto',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: 'var(--gold-soft)',
                      borderLeft: '3px solid var(--gold)',
                      fontSize: '0.8rem',
                      color: '#5B4112',
                    }}
                  >
                    <div style={{ fontStyle: 'italic' }}>{item.hadith}</div>
                    <div style={{ fontWeight: 700, marginTop: '4px', fontSize: '0.73rem' }}>— {item.source}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 3: How Hajj Unfolds (Jump into any stage) */}
        <section>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px', marginBottom: '20px' }}>
            <div>
              <span style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold)' }}>
                From Home Country to Farewell Tawaf
              </span>
              <h2 className="font-serif-display" style={{ margin: '4px 0 0', fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)', color: 'var(--bg-emerald-deep)' }}>
                Explore Every Stage Interactively
              </h2>
            </div>
            <button
              type="button"
              className="pill-btn active"
              onClick={() => onNavigateTab('entry-compare')}
            >
              Compare Madinah vs. Jeddah Arrival <ArrowRight size={15} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '14px' }}>
            {JOURNEY_CARDS.map((card) => (
              <button
                key={card.title}
                type="button"
                className="card"
                onClick={() => onNavigateTab('simulator', card.stepIdx)}
                style={{
                  padding: '18px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'transform 0.16s ease, border-color 0.16s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase' }}>
                  {card.tag}
                </span>
                <div style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--bg-emerald-deep)' }}>{card.title}</div>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--ink-muted)' }}>{card.desc}</p>
                <span style={{ marginTop: '6px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--bg-emerald)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Open Stage in Simulator <ArrowRight size={14} />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Section 4: Ready-to-Use Tools CTA */}
        <section
          className="sacred-pattern"
          style={{
            borderRadius: '22px',
            padding: '30px 26px',
            color: '#fff',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            border: '1px solid rgba(212,168,83,0.45)',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-bright)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '6px' }}>
              <ShieldCheck size={16} /> Complete Pilgrim Toolkit
            </div>
            <h2 className="font-serif-display" style={{ margin: '0 0 8px', fontSize: '1.9rem' }}>
              Take the Step-by-Step Guide With You
            </h2>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'rgba(255,255,255,0.86)' }}>
              Explore the interactive Hijaz &amp; Mashair GPS map, review all 18 authentic Arabic du‘as with transliteration, download a formatted 10-page PDF, or contact our team directly.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button
              type="button"
              className="pill-btn active-gold"
              onClick={() => onNavigateTab('paperwork')}
            >
              <FileCheck2 size={15} /> Docs, Visa &amp; Nusuk Guide
            </button>
            <button
              type="button"
              className="pill-btn"
              style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.34)' }}
              onClick={() => onNavigateTab('toolkit')}
            >
              <Compass size={15} /> Open Pilgrim Toolkit
            </button>
            <button
              type="button"
              className="pill-btn"
              style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.34)' }}
              onClick={onOpenPdf}
            >
              <FileDown size={15} /> Download 10-Page PDF
            </button>
            <button
              type="button"
              className="pill-btn"
              style={{ background: '#fff', color: '#256b94' }}
              onClick={() => onNavigateTab('contact')}
            >
              <Mail size={15} /> Contact Us
            </button>
            <button
              type="button"
              className="pill-btn"
              style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}
              onClick={() => onNavigateTab('duas')}
            >
              <BookOpen size={15} /> Du‘a Treasury
            </button>
          </div>
        </section>

        {/* Section 5: Common Pilgrimage Spellings & Sacred Terms Glossary */}
        <section className="card" style={{ padding: '24px 26px' }}>
          <div style={{ marginBottom: '14px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.09em', color: 'var(--gold)' }}>
              Global Transliteration &amp; Terminology Guide
            </span>
            <h2 className="font-serif-display" style={{ margin: '4px 0 6px', fontSize: '1.65rem', color: 'var(--bg-emerald-deep)' }}>
              Understanding Common Spellings Across the Muslim World
            </h2>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
              Because Arabic transliterations vary across English, French, South Asian, and Southeast Asian communities, <strong>hadjjourney.com</strong> covers every standard spelling for pilgrims worldwide:
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(235px, 1fr))', gap: '12px', fontSize: '0.84rem' }}>
            <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'var(--bg-sand)', border: '1px solid var(--border)' }}>
              <strong style={{ color: 'var(--bg-emerald-deep)', display: 'block', marginBottom: '3px' }}>
                Hajj • Hadj • Haj • Hadjj
              </strong>
              The Fifth Pillar of Islam (<em>Al-Hajj</em> / الحج), the annual Islamic pilgrimage to Makkah in Dhul Hijjah.
            </div>
            <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'var(--bg-sand)', border: '1px solid var(--border)' }}>
              <strong style={{ color: 'var(--bg-emerald-deep)', display: 'block', marginBottom: '3px' }}>
                Makkah • Mecca • Makka • Mekka
              </strong>
              <em>Makkah al-Mukarramah</em>, the holiest city in Islam housing Masjid al-Haram and the Holy Kaaba (Ka‘bah / Kabah / Kaabah).
            </div>
            <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'var(--bg-sand)', border: '1px solid var(--border)' }}>
              <strong style={{ color: 'var(--bg-emerald-deep)', display: 'block', marginBottom: '3px' }}>
                Madinah • Medina • Madina • Madeena
              </strong>
              <em>Al-Madinah al-Munawwarah</em>, city of Prophet Muhammad ﷺ and Masjid an-Nabawi, outside the Miqat (Meeqat) boundary.
            </div>
            <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'var(--bg-sand)', border: '1px solid var(--border)' }}>
              <strong style={{ color: 'var(--bg-emerald-deep)', display: 'block', marginBottom: '3px' }}>
                Tawaf • Sa‘i • Arafat • Dhul Hijjah
              </strong>
              Key rites and dates: <em>Tawaf</em> (Tawaaf), <em>Sa‘i</em> (Saee), <em>Arafah</em> (Arafat / Arafa), <em>Muzdalifah</em>, <em>Mina</em>, <em>Jamarat</em>, and <em>Dhul Hijjah</em> (Zul Hijjah / Zil Hajj).
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
