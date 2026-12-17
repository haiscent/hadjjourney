import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  Plane,
  Bus,
  Compass,
  Calendar,
  BookOpen,
  Users,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Footprints,
  Sparkles,
  CheckSquare,
  Square,
  MapPin,
  Clock,
  ShieldCheck,
  Map as MapIcon,
  FileDown,
  Mail,
  Home,
  Eye,
  Layers,
  Menu,
  X,
  Wrench,
  FileCheck2,
} from 'lucide-react';
import {
  DUAS,
  EntryCity,
  GenderView,
  HAJJ_STEPS,
  HajjType,
} from './data/hajjData';
import { MiqatMapVisualizer } from './components/MiqatMapVisualizer';
import { IhramPostureGuide } from './components/IhramPostureGuide';
import { TawafSaiSimulator } from './components/TawafSaiSimulator';
import { MashairMapSimulator } from './components/MashairMapSimulator';
import { JamaratSimulator } from './components/JamaratSimulator';
import { DuaCard } from './components/DuaCard';
import { MadinahVsJeddahCompare } from './components/MadinahVsJeddahCompare';
import { CalendarAndNusukView } from './components/CalendarAndNusukView';
import { DuaTreasuryView } from './components/DuaTreasuryView';
import { LandingPage } from './components/LandingPage';
import { ContactFormView } from './components/ContactFormView';
import { KaabaLogo } from './components/KaabaLogo';

const Hajj3DViewer = lazy(() =>
  import('./components/Hajj3DViewer').then((m) => ({ default: m.Hajj3DViewer }))
);
const RealHajjMap = lazy(() =>
  import('./components/RealHajjMap').then((m) => ({ default: m.RealHajjMap }))
);
const PdfExportModal = lazy(() =>
  import('./components/PdfExportModal').then((m) => ({ default: m.PdfExportModal }))
);
const PilgrimToolkitView = lazy(() =>
  import('./components/PilgrimToolkitView').then((m) => ({ default: m.PilgrimToolkitView }))
);
const PaperworkAndRegistrationView = lazy(() =>
  import('./components/PaperworkAndRegistrationView').then((m) => ({ default: m.PaperworkAndRegistrationView }))
);
const PocketTawafSaiCounter = lazy(() =>
  import('./components/PilgrimToolkitView').then((m) => ({ default: m.PocketTawafSaiCounter }))
);

type MainTab = 'home' | 'simulator' | 'real-map' | 'entry-compare' | 'calendar' | 'duas' | 'paperwork' | 'toolkit' | 'contact';

const HASH_TO_TAB: Record<string, MainTab> = {
  '': 'home',
  '#home': 'home',
  '#simulator': 'simulator',
  '#map': 'real-map',
  '#madinah-vs-jeddah': 'entry-compare',
  '#calendar': 'calendar',
  '#duas': 'duas',
  '#registration': 'paperwork',
  '#paperwork': 'paperwork',
  '#toolkit': 'toolkit',
  '#contact': 'contact',
};

const TAB_TO_HASH: Record<MainTab, string> = {
  home: '#home',
  simulator: '#simulator',
  'real-map': '#map',
  'entry-compare': '#madinah-vs-jeddah',
  calendar: '#calendar',
  duas: '#duas',
  paperwork: '#registration',
  toolkit: '#toolkit',
  contact: '#contact',
};

function readStored<T>(key: string, fallback: T, validate?: (val: unknown) => boolean): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    if (validate && !validate(parsed)) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

const LazyFallback: React.FC<{ label?: string }> = ({ label = 'Loading module...' }) => (
  <div className="card" style={{ padding: '28px', textAlign: 'center', color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
    {label}
  </div>
);

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function getInitialTabFromHash(): MainTab {
  if (typeof window === 'undefined') return 'home';
  return HASH_TO_TAB[window.location.hash.toLowerCase()] || 'home';
}

export function App() {
  const [mainTab, setMainTab] = useState<MainTab>(getInitialTabFromHash);
  const [entryCity, setEntryCity] = useState<EntryCity>(() =>
    readStored<EntryCity>('hj_entry_city', 'madinah', (v) => v === 'madinah' || v === 'jeddah')
  );
  const [hajjType, setHajjType] = useState<HajjType>(() =>
    readStored<HajjType>('hj_hajj_type', 'tamattu', (v) => v === 'tamattu' || v === 'qiran' || v === 'ifrad')
  );
  const [genderView, setGenderView] = useState<GenderView>(() =>
    readStored<GenderView>('hj_gender_view', 'both', (v) => v === 'both' || v === 'men' || v === 'women')
  );
  const [showMadhabNotes, setShowMadhabNotes] = useState<boolean>(() =>
    readStored<boolean>('hj_madhab_notes', true, (v) => typeof v === 'boolean')
  );
  const [stepIndex, setStepIndex] = useState<number>(() =>
    readStored<number>(
      'hj_step_index',
      0,
      (v) => typeof v === 'number' && v >= 0 && v < HAJJ_STEPS.length
    )
  );
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() =>
    readStored<Record<string, boolean>>('hj_completed_steps', {}, (v) => !!v && typeof v === 'object')
  );
  const [pdfModalOpen, setPdfModalOpen] = useState<boolean>(false);
  const [visualPerspective, setVisualPerspective] = useState<'3d' | '2d' | 'both'>('3d');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [filtersExpanded, setFiltersExpanded] = useState<boolean>(false);
  const timelineStripRef = useRef<HTMLDivElement | null>(null);

  const currentStep = HAJJ_STEPS[stepIndex];

  const toggleCompleted = (id: string) => {
    setCompletedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Filter Niyyah duas in Stage 1 so the active Nusuk Niyyah is highlighted/first
  const stepDuas = currentStep.duaIds
    .map((id) => DUAS[id])
    .filter(Boolean)
    .filter((d) => {
      if (currentStep.id === 'arrival-miqat') {
        if (d.id.startsWith('niyyah_')) {
          return d.id === `niyyah_${hajjType}`;
        }
      }
      return true;
    });

  const entryOverride = currentStep.entryOverrides?.[entryCity];
  const nusukOverride = currentStep.nusukOverrides?.[hajjType];

  const showMen = genderView === 'both' || genderView === 'men';
  const showWomen = genderView === 'both' || genderView === 'women';

  const completedCount = Object.values(completedSteps).filter(Boolean).length;

  useEffect(() => {
    try {
      window.localStorage.setItem('hj_entry_city', JSON.stringify(entryCity));
      window.localStorage.setItem('hj_hajj_type', JSON.stringify(hajjType));
      window.localStorage.setItem('hj_gender_view', JSON.stringify(genderView));
      window.localStorage.setItem('hj_madhab_notes', JSON.stringify(showMadhabNotes));
      window.localStorage.setItem('hj_step_index', JSON.stringify(stepIndex));
      window.localStorage.setItem('hj_completed_steps', JSON.stringify(completedSteps));
    } catch {
      // ignore localStorage failures
    }
  }, [entryCity, hajjType, genderView, showMadhabNotes, stepIndex, completedSteps]);

  useEffect(() => {
    const strip = timelineStripRef.current;
    if (!strip || mainTab !== 'simulator') return;
    const activeBtn = strip.children[stepIndex] as HTMLElement | undefined;
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [stepIndex, mainTab]);

  useEffect(() => {
    const hash = TAB_TO_HASH[mainTab];
    if (window.location.hash !== hash && !(mainTab === 'home' && window.location.hash === '')) {
      window.history.replaceState(null, '', hash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
    const pagePath = `/${hash === '#home' ? '' : hash}`;
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_title: `hadjjourney.com — ${mainTab}`,
        page_path: pagePath,
      });
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: 'virtual_pageview',
        page_path: pagePath,
        tab: mainTab,
      });
    }
  }, [mainTab]);

  useEffect(() => {
    const onHashChange = () => {
      const next = HASH_TO_TAB[window.location.hash.toLowerCase()];
      if (next) setMainTab(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (tab: Exclude<MainTab, 'home'>, targetStep?: number) => {
    setMainTab(tab);
    if (typeof targetStep === 'number') {
      setStepIndex(targetStep);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Sticky Website Navbar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1100,
          background: 'rgba(48, 120, 162, 0.78)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.3)',
          color: '#fff',
          padding: '10px 20px',
        }}
      >
        <div
          style={{
            maxWidth: '1260px',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          {/* Website Brand */}
          <button
            type="button"
            onClick={() => {
              setMainTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{
              background: 'none',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: 0,
              textAlign: 'left',
            }}
          >
            <KaabaLogo size={42} />
            <div>
              <div className="font-serif-display" style={{ fontSize: '1.24rem', fontWeight: 700, lineHeight: 1.1 }}>
                hadjjourney.com
              </div>
              <div style={{ fontSize: '0.68rem', color: 'var(--gold-bright)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Complete Pilgrimage Guide
              </div>
            </div>
          </button>

          {/* Primary Desktop Navigation Links */}
          <nav className="desktop-nav" aria-label="Primary Navigation" style={{ gap: '3px' }}>
            <button
              type="button"
              className={`pill-btn ${mainTab === 'home' ? 'active-gold' : ''}`}
              style={{ padding: '4px 8px', fontSize: '0.73rem' }}
              onClick={() => setMainTab('home')}
            >
              <Home size={12} /> Home
            </button>
            <button
              type="button"
              className={`pill-btn ${mainTab === 'simulator' ? 'active-gold' : ''}`}
              style={{ padding: '4px 8px', fontSize: '0.73rem' }}
              onClick={() => setMainTab('simulator')}
            >
              <Compass size={12} /> Simulator
            </button>
            <button
              type="button"
              className={`pill-btn ${mainTab === 'real-map' ? 'active-gold' : ''}`}
              style={{ padding: '4px 8px', fontSize: '0.73rem' }}
              onClick={() => setMainTab('real-map')}
            >
              <MapIcon size={12} /> Map
            </button>
            <button
              type="button"
              className={`pill-btn ${mainTab === 'entry-compare' ? 'active-gold' : ''}`}
              style={{ padding: '4px 8px', fontSize: '0.73rem' }}
              onClick={() => setMainTab('entry-compare')}
            >
              <Plane size={12} /> MED vs. JED
            </button>
            <button
              type="button"
              className={`pill-btn ${mainTab === 'calendar' ? 'active-gold' : ''}`}
              style={{ padding: '4px 8px', fontSize: '0.73rem' }}
              onClick={() => setMainTab('calendar')}
            >
              <Calendar size={12} /> Calendar
            </button>
            <button
              type="button"
              className={`pill-btn ${mainTab === 'duas' ? 'active-gold' : ''}`}
              style={{ padding: '4px 8px', fontSize: '0.73rem' }}
              onClick={() => setMainTab('duas')}
            >
              <BookOpen size={12} /> Du‘as ({Object.keys(DUAS).length})
            </button>
            <button
              type="button"
              className={`pill-btn ${mainTab === 'paperwork' ? 'active-gold' : ''}`}
              style={{ padding: '4px 8px', fontSize: '0.73rem' }}
              onClick={() => setMainTab('paperwork')}
            >
              <FileCheck2 size={12} /> Docs &amp; Visa
            </button>
            <button
              type="button"
              className={`pill-btn ${mainTab === 'toolkit' ? 'active-gold' : ''}`}
              style={{ padding: '4px 8px', fontSize: '0.73rem' }}
              onClick={() => setMainTab('toolkit')}
            >
              <Wrench size={12} /> Toolkit
            </button>
            <button
              type="button"
              className={`pill-btn ${mainTab === 'contact' ? 'active-gold' : ''}`}
              style={{ padding: '4px 8px', fontSize: '0.73rem' }}
              onClick={() => setMainTab('contact')}
            >
              <Mail size={12} /> Contact
            </button>
          </nav>

          {/* Header Actions (PDF + Mobile Hamburger) */}
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            <button
              type="button"
              className="pill-btn active-gold"
              style={{ padding: '5px 12px', fontSize: '0.78rem' }}
              onClick={() => setPdfModalOpen(true)}
            >
              <FileDown size={14} /> PDF Guide
            </button>
            <button
              type="button"
              className="pill-btn mobile-only-btn"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              style={{ padding: '6px 10px', fontSize: '0.78rem' }}
              onClick={() => setMobileMenuOpen((o) => !o)}
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />} Menu
            </button>
          </div>
        </div>

        {/* Mobile Collapsible Navigation Drawer */}
        {mobileMenuOpen && (
          <nav className="mobile-nav-drawer" aria-label="Mobile Navigation">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '6px' }}>
              {(
                [
                  ['home', 'Home', Home],
                  ['simulator', '3D Simulator', Compass],
                  ['real-map', 'Geographic Map', MapIcon],
                  ['entry-compare', 'Madinah vs. Jeddah', Plane],
                  ['calendar', 'Calendar & Nusuk', Calendar],
                  ['duas', `Du‘as (${Object.keys(DUAS).length})`, BookOpen],
                  ['paperwork', 'Docs & Visa', FileCheck2],
                  ['toolkit', 'Pilgrim Toolkit', Wrench],
                  ['contact', 'Contact', Mail],
                ] as [MainTab, string, typeof Home][]
              ).map(([tabId, label, Icon]) => (
                <button
                  key={tabId}
                  type="button"
                  className={`pill-btn ${mainTab === tabId ? 'active-gold' : ''}`}
                  style={{ padding: '7px 10px', fontSize: '0.8rem', justifyContent: 'flex-start' }}
                  onClick={() => setMainTab(tabId)}
                >
                  <Icon size={14} /> {label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Landing Page View */}
      {mainTab === 'home' && (
        <LandingPage
          entryCity={entryCity}
          onChangeEntryCity={setEntryCity}
          onNavigateTab={handleNavigate}
          onOpenPdf={() => setPdfModalOpen(true)}
        />
      )}

      {/* Pilgrim Configuration Bar (Shown on Interactive Tool Pages) */}
      {mainTab !== 'home' && (
        <section className="sacred-pattern" style={{ color: '#fff', padding: '12px 20px', borderBottom: '2px solid var(--gold)' }}>
          <div style={{ maxWidth: '1260px', margin: '0 auto' }}>
            <button
              type="button"
              className="filter-collapse-toggle"
              aria-expanded={filtersExpanded}
              onClick={() => setFiltersExpanded((e) => !e)}
            >
              <span>
                Settings: <strong>{entryCity === 'madinah' ? 'Madinah (MED)' : 'Jeddah (JED)'}</strong> •{' '}
                <strong>{hajjType === 'tamattu' ? 'Tamattu‘' : hajjType === 'qiran' ? 'Qiran' : 'Ifrad'}</strong> •{' '}
                <strong>{genderView === 'both' ? 'Men & Women' : genderView === 'men' ? 'Men' : 'Women'}</strong> ({completedCount}/{HAJJ_STEPS.length})
              </span>
              {filtersExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>

            <div className={`filter-bar-grid ${filtersExpanded ? '' : 'collapsed-mobile'}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--gold-bright)' }}>
                Landing City:
              </span>
              <button
                type="button"
                className={`pill-btn ${entryCity === 'madinah' ? 'active-gold' : ''}`}
                style={{ fontSize: '0.78rem', padding: '4px 11px' }}
                onClick={() => setEntryCity('madinah')}
              >
                <Bus size={13} /> Madinah (MED)
              </button>
              <button
                type="button"
                className={`pill-btn ${entryCity === 'jeddah' ? 'active-gold' : ''}`}
                style={{ fontSize: '0.78rem', padding: '4px 11px' }}
                onClick={() => setEntryCity('jeddah')}
              >
                <Plane size={13} /> Jeddah (JED)
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--gold-bright)' }}>
                Nusuk:
              </span>
              {(['tamattu', 'qiran', 'ifrad'] as HajjType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`pill-btn ${hajjType === t ? 'active-gold' : ''}`}
                  style={{ fontSize: '0.78rem', padding: '4px 10px' }}
                  onClick={() => setHajjType(t)}
                >
                  {t === 'tamattu' ? 'Tamattu‘' : t === 'qiran' ? 'Qiran' : 'Ifrad'}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <Users size={14} color="var(--gold-bright)" />
              {(['both', 'men', 'women'] as GenderView[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  className={`pill-btn ${genderView === g ? 'active-gold' : ''}`}
                  style={{ fontSize: '0.74rem', padding: '4px 9px' }}
                  onClick={() => setGenderView(g)}
                >
                  {g === 'both' ? 'Men & Women' : g === 'men' ? 'Men' : 'Women'}
                </button>
              ))}
              <button
                type="button"
                className={`pill-btn ${showMadhabNotes ? 'active-gold' : ''}`}
                style={{ fontSize: '0.74rem', padding: '4px 9px' }}
                onClick={() => setShowMadhabNotes((v) => !v)}
              >
                <Scale size={13} /> Madhab: {showMadhabNotes ? 'ON' : 'OFF'}
              </button>
              <span style={{ fontSize: '0.78rem', color: 'var(--gold-bright)', marginLeft: '4px' }}>
                Reviewed: <strong>{completedCount}/{HAJJ_STEPS.length}</strong>
              </span>
            </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content for Subpages */}
      {mainTab !== 'home' && (
      <main style={{ flex: 1, maxWidth: '1260px', width: '100%', margin: '0 auto', padding: '20px 18px 48px' }}>
        {mainTab === 'simulator' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {/* Horizontal Hijri Day Timeline */}
            <div className="card" style={{ padding: '12px 14px' }}>
              <div className="timeline-nav-wrap">
                <button
                  type="button"
                  className="pill-btn"
                  aria-label="Scroll stages left"
                  style={{ padding: '0 8px', alignSelf: 'center', height: '38px', flexShrink: 0 }}
                  onClick={() => timelineStripRef.current?.scrollBy({ left: -240, behavior: 'smooth' })}
                >
                  <ChevronLeft size={16} />
                </button>
                <div ref={timelineStripRef} className="timeline-scroll" style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '6px', flex: 1 }}>
                  {HAJJ_STEPS.map((s, idx) => {
                    const isActive = idx === stepIndex;
                    const isDone = !!completedSteps[s.id];
                    const shortLabel = s.title.includes(': ') ? s.title.split(': ')[1] : s.title;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setStepIndex(idx)}
                        style={{
                          minWidth: '166px',
                          textAlign: 'left',
                          padding: '9px 12px',
                          borderRadius: '12px',
                          border: isActive ? '2px solid var(--bg-emerald-deep)' : '1px solid var(--border)',
                          background: isActive ? 'var(--bg-emerald-deep)' : isDone ? 'var(--bg-emerald-soft)' : 'var(--bg-parchment)',
                          color: isActive ? '#fff' : 'var(--ink)',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          flexShrink: 0,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem', fontWeight: 700, opacity: isActive ? 0.9 : 0.75 }}>
                          <span>STEP {idx + 1}</span>
                          {isDone && <CheckCircle2 size={13} color={isActive ? '#e2b862' : '#256b94'} />}
                        </div>
                        <div style={{ fontSize: '0.76rem', fontWeight: 700, color: isActive ? 'var(--gold-bright)' : 'var(--gold)', marginTop: '2px' }}>
                          {s.hijriDate.split(' (')[0]}
                        </div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700, marginTop: '2px', lineHeight: 1.25 }}>
                          {shortLabel}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  className="pill-btn"
                  aria-label="Scroll stages right"
                  style={{ padding: '0 8px', alignSelf: 'center', height: '38px', flexShrink: 0 }}
                  onClick={() => timelineStripRef.current?.scrollBy({ left: 240, behavior: 'smooth' })}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Active Step Header Card */}
            <div className="card" style={{ padding: '20px 22px', background: 'linear-gradient(135deg, rgba(255,255,255,0.82) 0%, rgba(232,244,252,0.74) 100%)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ flex: '1 1 500px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ background: 'var(--gold)', color: '#fff', fontSize: '0.75rem', fontWeight: 800, padding: '3px 10px', borderRadius: '999px' }}>
                      {currentStep.hijriDate}
                    </span>
                    <span className="font-arabic" style={{ fontSize: '1.08rem', color: 'var(--bg-emerald-deep)', fontWeight: 700 }}>
                      {currentStep.arabicDayName}
                    </span>
                  </div>
                  <h2 className="font-serif-display" style={{ margin: '2px 0 6px', fontSize: '1.75rem', color: 'var(--bg-emerald-deep)', lineHeight: 1.2 }}>
                    {currentStep.title}
                  </h2>
                  <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--ink)' }}>{currentStep.summary}</p>
                </div>

                {/* Step Navigation & Mark Done */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      className="pill-btn"
                      disabled={stepIndex === 0}
                      style={{ opacity: stepIndex === 0 ? 0.45 : 1 }}
                      onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                    >
                      <ChevronLeft size={16} /> Prev
                    </button>
                    <button
                      type="button"
                      className="pill-btn active"
                      disabled={stepIndex === HAJJ_STEPS.length - 1}
                      style={{ opacity: stepIndex === HAJJ_STEPS.length - 1 ? 0.45 : 1 }}
                      onClick={() => setStepIndex((i) => Math.min(HAJJ_STEPS.length - 1, i + 1))}
                    >
                      Next Stage <ChevronRight size={16} />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="pill-btn"
                    style={{ fontSize: '0.78rem' }}
                    onClick={() => toggleCompleted(currentStep.id)}
                  >
                    {completedSteps[currentStep.id] ? <CheckSquare size={15} color="#256b94" /> : <Square size={15} />}
                    {completedSteps[currentStep.id] ? 'Stage Reviewed' : 'Mark Stage Reviewed'}
                  </button>
                </div>
              </div>

              {/* Quick Meta Strip */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px', marginTop: '14px', paddingTop: '14px', borderTop: '1px solid var(--border)', fontSize: '0.82rem' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <MapPin size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.72rem', textTransform: 'uppercase' }}>Location</strong>
                    {currentStep.location}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <Sparkles size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.72rem', textTransform: 'uppercase' }}>Ihram Status</strong>
                    {currentStep.ihramState}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <Clock size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ color: 'var(--ink-muted)', display: 'block', fontSize: '0.72rem', textTransform: 'uppercase' }}>Prayer (Salah) Rule</strong>
                    {currentStep.prayerRule}
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Entry City Banner (Madinah vs Jeddah) when relevant */}
            {entryOverride && (
              <div
                className="card"
                style={{
                  padding: '18px 20px',
                  background: entryCity === 'jeddah' && currentStep.id === 'arrival-miqat' ? 'var(--danger-soft)' : 'var(--bg-emerald-soft)',
                  borderColor: entryCity === 'jeddah' && currentStep.id === 'arrival-miqat' ? '#e3a8a8' : '#add4ec',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {entryCity === 'jeddah' ? <Plane size={18} color="#9e2a2b" /> : <Bus size={18} color="#256b94" />}
                    <strong style={{ fontSize: '1.02rem', color: entryCity === 'jeddah' && currentStep.id === 'arrival-miqat' ? '#7a1c1d' : '#256b94' }}>
                      {entryOverride.headline}
                    </strong>
                  </div>
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, padding: '3px 10px', borderRadius: '999px', background: '#fff', border: '1px solid var(--border)' }}>
                    Miqat: {entryOverride.miqatName}
                  </span>
                </div>
                <ul style={{ margin: '0 0 10px', paddingLeft: '20px', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {entryOverride.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: entryCity === 'jeddah' && currentStep.id === 'arrival-miqat' ? '#7a1c1d' : '#256b94' }}>
                  {entryOverride.alert}
                </div>
              </div>
            )}

            {/* Dynamic Nusuk Banner (Tamattu vs Qiran vs Ifrad) when relevant */}
            {nusukOverride && (
              <div className="card" style={{ padding: '16px 20px', background: 'var(--gold-soft)', borderColor: '#e6d19e' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <strong style={{ color: '#785313', fontSize: '0.98rem' }}>
                    {nusukOverride.badge} — Specific Requirement for This Stage
                  </strong>
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, padding: '3px 10px', borderRadius: '999px', background: '#fff', color: '#785313' }}>
                    Hady Sacrifice: {nusukOverride.hadyRequired ? 'Obligatory' : 'Not Obligatory'}
                  </span>
                </div>
                <p style={{ margin: '0 0 8px', fontSize: '0.88rem', fontWeight: 600 }}>{nusukOverride.summary}</p>
                <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  {nusukOverride.actions.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Perspective Mode Switcher (3D First-Person POV vs 2D Diagrams) */}
            <div
              className="card"
              style={{
                padding: '10px 14px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--gold)' }}>
                  Demonstration Mode:
                </span>
                <button
                  type="button"
                  className={`pill-btn ${visualPerspective === '3d' ? 'active' : ''}`}
                  style={{ padding: '5px 12px', fontSize: '0.8rem' }}
                  onClick={() => setVisualPerspective('3d')}
                >
                  <Eye size={14} /> 3D First-Person POV
                </button>
                <button
                  type="button"
                  className={`pill-btn ${visualPerspective === '2d' ? 'active' : ''}`}
                  style={{ padding: '5px 12px', fontSize: '0.8rem' }}
                  onClick={() => setVisualPerspective('2d')}
                >
                  <Layers size={14} /> 2D Interactive Diagrams
                </button>
                <button
                  type="button"
                  className={`pill-btn ${visualPerspective === 'both' ? 'active-gold' : ''}`}
                  style={{ padding: '5px 12px', fontSize: '0.8rem' }}
                  onClick={() => setVisualPerspective('both')}
                >
                  Show Both
                </button>
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                Experience every rite from the Hajji’s own vantage point with synced Arabic &amp; transliteration.
              </span>
            </div>

            {(visualPerspective === '3d' || visualPerspective === 'both') && (
              <Suspense fallback={<LazyFallback label="Loading 3D First-Person POV Scene..." />}>
                <Hajj3DViewer
                  stepId={currentStep.id}
                  stepTitle={currentStep.title}
                  hijriDate={currentStep.hijriDate}
                  entryCity={entryCity}
                  hajjType={hajjType}
                  genderView={genderView}
                  hasNextStage={stepIndex < HAJJ_STEPS.length - 1}
                  onNextStage={() => setStepIndex((i) => Math.min(HAJJ_STEPS.length - 1, i + 1))}
                />
              </Suspense>
            )}

            {(currentStep.id === 'makkah-umrah' || currentStep.id === 'day-10-nahr') && (
              <Suspense fallback={null}>
                <PocketTawafSaiCounter compact defaultMode="tawaf" />
              </Suspense>
            )}

            {/* Interactive 2D Diagrams Matching Current Stage */}
            {(visualPerspective === '2d' || visualPerspective === 'both') && currentStep.visualMode === 'departure' && (
              <div className="card" style={{ padding: '20px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
                  Pre-Flight Route Readiness
                </span>
                <h3 className="font-serif-display" style={{ margin: '2px 0 10px', fontSize: '1.4rem', color: 'var(--bg-emerald-deep)' }}>
                  Packing & Airport Preparation ({entryCity === 'madinah' ? 'Flying to Madinah (MED)' : 'Flying to Jeddah (JED)'})
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', fontSize: '0.85rem' }}>
                  <div style={{ padding: '14px', borderRadius: '12px', background: entryCity === 'jeddah' ? 'var(--danger-soft)' : 'var(--bg-emerald-soft)', border: '1px solid var(--border)' }}>
                    <strong>Carry-On Bag Rule:</strong>{' '}
                    {entryCity === 'jeddah'
                      ? 'CRITICAL: Keep your Ihram garments and sandals in your CABIN carry-on (or wear them at the airport), because you MUST enter Ihram before the plane lands in Jeddah!'
                      : 'Flying into Madinah means you wear normal travel clothes on the plane and pack Ihram cleanly in your suitcase for later when leaving Madinah.'}
                  </div>
                  <div style={{ padding: '14px', borderRadius: '12px', background: 'var(--bg-sand)', border: '1px solid var(--border)' }}>
                    <strong>Essential Kit Checklist:</strong> Unscented soap & deodorant, Vaseline/unscented balm for chafing, safety pins/waist pouch, drawstring pebble bag, power bank, refillable water bottle, and broken-in sandals/walking shoes.
                  </div>
                </div>
              </div>
            )}

            {(visualPerspective === '2d' || visualPerspective === 'both') && currentStep.visualMode === 'miqat-map' && (
              <>
                <MiqatMapVisualizer entryCity={entryCity} onChangeEntryCity={setEntryCity} />
                <IhramPostureGuide genderView={genderView} />
              </>
            )}

            {(visualPerspective === '2d' || visualPerspective === 'both') && currentStep.visualMode === 'tawaf-sai' && (
              <>
                <TawafSaiSimulator mode="arrival" genderView={genderView} />
                <IhramPostureGuide genderView={genderView} />
              </>
            )}

            {(visualPerspective === '2d' || visualPerspective === 'both') && currentStep.visualMode === 'mashair-mina' && <MashairMapSimulator activeStage="mina8" />}
            {(visualPerspective === '2d' || visualPerspective === 'both') && currentStep.visualMode === 'arafah-wuquf' && <MashairMapSimulator activeStage="arafah9" />}
            {(visualPerspective === '2d' || visualPerspective === 'both') && currentStep.visualMode === 'muzdalifah' && <MashairMapSimulator activeStage="muzdalifah9" />}

            {(visualPerspective === '2d' || visualPerspective === 'both') && currentStep.visualMode === 'day10-nahr' && (
              <>
                <MashairMapSimulator activeStage="day10" />
                <JamaratSimulator dayMode="day10" />
                <TawafSaiSimulator mode="ifadah" genderView={genderView} />
              </>
            )}

            {(visualPerspective === '2d' || visualPerspective === 'both') && currentStep.visualMode === 'jamarat-tashriq' && (
              <>
                <MashairMapSimulator activeStage="tashriq" />
                <JamaratSimulator dayMode="tashriq" />
              </>
            )}

            {(visualPerspective === '2d' || visualPerspective === 'both') && currentStep.visualMode === 'farewell' && (
              <TawafSaiSimulator mode="wada" genderView={genderView} />
            )}

            {/* Main Two-Column Curriculum Details */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '16px', alignItems: 'start' }}>
              {/* Left Column: Actions, Movements, Men & Women */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="card" style={{ padding: '20px' }}>
                  <h3 className="font-serif-display" style={{ margin: '0 0 12px', fontSize: '1.38rem', color: 'var(--bg-emerald-deep)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ShieldCheck size={19} color="var(--gold)" /> What to Do (Step-by-Step Actions)
                  </h3>
                  <ol style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem' }}>
                    {currentStep.actions.map((act, idx) => (
                      <li key={idx} style={{ paddingLeft: '4px' }}>{act}</li>
                    ))}
                  </ol>
                </div>

                {/* Movements & Postures */}
                <div className="card" style={{ padding: '20px' }}>
                  <h3 className="font-serif-display" style={{ margin: '0 0 12px', fontSize: '1.38rem', color: 'var(--bg-emerald-deep)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Footprints size={19} color="var(--gold)" /> Physical Movements, Postures & Directions
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {currentStep.movements.map((m, idx) => (
                      <div key={idx} style={{ padding: '12px 14px', borderRadius: '12px', background: 'var(--bg-sand)', border: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                          <strong style={{ color: 'var(--bg-emerald-deep)', fontSize: '0.92rem' }}>{m.title}</strong>
                          {m.countOrDuration && (
                            <span style={{ fontSize: '0.74rem', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', background: '#fff', color: '#8a621c' }}>
                              {m.countOrDuration}
                            </span>
                          )}
                        </div>
                        <p style={{ margin: 0, fontSize: '0.85rem' }}>{m.postureOrMotion}</p>
                        {m.direction && (
                          <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '4px' }}>
                            <strong>Orientation:</strong> {m.direction}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Men & Women Specific Rulings */}
                {(showMen || showWomen) && (
                  <div className="card" style={{ padding: '20px' }}>
                    <h3 className="font-serif-display" style={{ margin: '0 0 12px', fontSize: '1.38rem', color: 'var(--bg-emerald-deep)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Users size={19} color="var(--gold)" /> Men’s & Women’s Specific Rulings
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: showMen && showWomen ? 'repeat(auto-fit, minmax(220px, 1fr))' : '1fr', gap: '12px' }}>
                      {showMen && (
                        <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'rgba(232, 244, 252, 0.72)', border: '1px solid rgba(169, 207, 232, 0.7)', fontSize: '0.84rem' }}>
                          <strong style={{ display: 'block', color: 'var(--bg-emerald-deep)', marginBottom: '6px' }}>For Men (Rijal)</strong>
                          <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            {currentStep.menSpecific.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {showWomen && (
                        <div style={{ padding: '12px 14px', borderRadius: '12px', background: '#FAF4F7', border: '1px solid #E8D5DE', fontSize: '0.84rem' }}>
                          <strong style={{ display: 'block', color: '#5E2742', marginBottom: '6px' }}>For Women (Nisa)</strong>
                          <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            {currentStep.womenSpecific.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Recitations/Duas, Madhab Notes, Common Mistakes */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="card" style={{ padding: '20px' }}>
                  <h3 className="font-serif-display" style={{ margin: '0 0 12px', fontSize: '1.38rem', color: 'var(--bg-emerald-deep)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <BookOpen size={19} color="var(--gold)" /> What to Recite & Make Du‘a
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {stepDuas.map((d) => (
                      <DuaCard
                        key={d.id}
                        dua={d}
                        highlightBadge={
                          currentStep.id === 'arrival-miqat' && d.id.startsWith('niyyah_')
                            ? `Active: ${hajjType.toUpperCase()}`
                            : undefined
                        }
                      />
                    ))}
                  </div>
                </div>

                {/* Madhab & Scholarly Consensus Notes */}
                {showMadhabNotes && currentStep.madhabNotes.length > 0 && (
                  <div className="card" style={{ padding: '20px' }}>
                    <h3 className="font-serif-display" style={{ margin: '0 0 12px', fontSize: '1.35rem', color: 'var(--bg-emerald-deep)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Scale size={18} color="var(--gold)" /> Fiqh & Madhab Nuances
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.84rem' }}>
                      {currentStep.madhabNotes.map((note, idx) => (
                        <div key={idx} style={{ padding: '12px 14px', borderRadius: '12px', background: 'var(--bg-parchment)', border: '1px solid var(--border)' }}>
                          <strong style={{ color: 'var(--bg-emerald-deep)', display: 'block', marginBottom: '4px' }}>{note.topic}</strong>
                          <div>{note.majority}</div>
                          {note.hanafi && <div style={{ marginTop: '4px' }}><strong>Hanafi:</strong> {note.hanafi}</div>}
                          {note.shafii && <div style={{ marginTop: '4px' }}><strong>Shafi‘i:</strong> {note.shafii}</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Common Mistakes */}
                <div className="card" style={{ padding: '20px', background: 'var(--danger-soft)', borderColor: '#e7b5b5' }}>
                  <h3 className="font-serif-display" style={{ margin: '0 0 10px', fontSize: '1.3rem', color: '#8a1c1d', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <AlertTriangle size={18} color="#9e2a2b" /> Common Mistakes to Avoid
                  </h3>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '6px', color: '#471516' }}>
                    {currentStep.commonMistakes.map((m, idx) => (
                      <li key={idx}>{m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {mainTab === 'real-map' && (
          <Suspense fallback={<LazyFallback label="Loading Interactive Hijaz & Mashair Geographic Map..." />}>
            <RealHajjMap entryCity={entryCity} onChangeEntryCity={setEntryCity} />
          </Suspense>
        )}

        {mainTab === 'entry-compare' && (
          <MadinahVsJeddahCompare entryCity={entryCity} onChangeEntryCity={setEntryCity} />
        )}

        {mainTab === 'calendar' && (
          <CalendarAndNusukView hajjType={hajjType} onChangeHajjType={setHajjType} />
        )}

        {mainTab === 'duas' && <DuaTreasuryView />}

        {mainTab === 'paperwork' && (
          <Suspense fallback={<LazyFallback label="Loading Hajj Registration, Visa & Paperwork Guide..." />}>
            <PaperworkAndRegistrationView entryCity={entryCity} hajjType={hajjType} genderView={genderView} />
          </Suspense>
        )}

        {mainTab === 'toolkit' && (
          <Suspense fallback={<LazyFallback label="Loading Pilgrim Toolkit..." />}>
            <PilgrimToolkitView entryCity={entryCity} genderView={genderView} hajjType={hajjType} />
          </Suspense>
        )}

        {mainTab === 'contact' && (
          <ContactFormView entryCity={entryCity} hajjType={hajjType} />
        )}
      </main>
      )}

      <footer style={{ borderTop: '1px solid var(--border)', background: 'rgba(232, 244, 252, 0.78)', backdropFilter: 'blur(12px)', padding: '18px 20px', textAlign: 'center', fontSize: '0.8rem', color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <KaabaLogo size={22} />
        <span>hadjjourney.com — Complete Hajj Educational Website • Kaaba photography sourced from Wikimedia Commons •</span>
        <button
          type="button"
          onClick={() => handleNavigate('contact')}
          style={{ background: 'none', border: 'none', color: 'var(--bg-emerald-deep)', fontWeight: 700, textDecoration: 'underline', cursor: 'pointer', padding: 0, fontSize: 'inherit' }}
        >
          Contact admin@hadjjourney.com
        </button>
      </footer>

      {pdfModalOpen && (
        <Suspense fallback={null}>
          <PdfExportModal
            isOpen={pdfModalOpen}
            onClose={() => setPdfModalOpen(false)}
            entryCity={entryCity}
            hajjType={hajjType}
            genderView={genderView}
            showMadhabNotes={showMadhabNotes}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
