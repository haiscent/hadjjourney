import React, { useEffect, useState } from 'react';
import {
  FileCheck2,
  Globe2,
  Building2,
  Plane,
  Wallet,
  Syringe,
  ShieldAlert,
  QrCode,
  CalendarClock,
  Printer,
  Copy,
  Check,
  CheckSquare,
  Square,
  ExternalLink,
  Info,
} from 'lucide-react';
import { EntryCity, GenderView, HajjType } from '../data/hajjData';

interface PaperworkAndRegistrationViewProps {
  entryCity: EntryCity;
  hajjType: HajjType;
  genderView: GenderView;
}

type RegistrationTrack = 'nusuk-direct' | 'quota-mission' | 'saudi-domestic';

interface TrackDetail {
  id: RegistrationTrack;
  label: string;
  regionExamples: string;
  channel: string;
  portalUrl?: string;
  identityCheck: string;
  visaAndPermitFlow: string;
  paymentRule: string;
  keyNotes: string[];
}

const REGISTRATION_TRACKS: TrackDetail[] = [
  {
    id: 'nusuk-direct',
    label: 'Nusuk Direct Countries',
    regionExamples: 'US, Canada, UK, Europe, Australia & designated non-mission countries',
    channel: 'Exclusive Nusuk Hajj Web Portal (hajj.nusuk.sa)',
    portalUrl: 'https://hajj.nusuk.sa',
    identityCheck: 'Valid passport (6+ mos), recent white-background digital photo, and legal residency proof if not a citizen of your country of residence.',
    visaAndPermitFlow: 'Hajj e-Visa is processed automatically after package purchase and linked directly to your passport & Nusuk profile—no separate embassy trip.',
    paymentRule: '100% of funds must sit in the Nusuk eWallet in SAR prior to checkout (Visa/Mastercard instant top-up or 2–5 day international wire).',
    keyNotes: [
      'Register on hajj.nusuk.sa (web portal for Hajj; mobile app handles Umrah & Rawdah permits).',
      'Link verified family members/companions before sale day to book one shared package.',
      'Solo women of any age can register administratively without a Mahram.',
    ],
  },
  {
    id: 'quota-mission',
    label: 'National Quota / Mission Countries',
    regionExamples: 'Indonesia, India, Pakistan, Bangladesh, Malaysia, Egypt, Nigeria, Turkey, etc.',
    channel: 'Government Hajj Board / Ministry Mission or Licensed Domestic Quota Operators',
    identityCheck: 'National passport + government lottery/queue registration, state medical screening, and local agency KYC.',
    visaAndPermitFlow: 'Allocated under bilateral Saudi country quotas (~1,000 pilgrims per million Muslim residents); mission issues consolidated Hajj visas & Nusuk IDs.',
    paymentRule: 'Installments/deposits paid to official state Hajj boards or ministry-approved local quota agencies per national schedule.',
    keyNotes: [
      'Do not attempt to purchase Direct Nusuk packages using a passport restricted to a state Hajj mission unless legally residing in a Nusuk Direct country.',
      'Some state schemes request local tax certificates, guarantor/nominee forms, or deposit receipts.',
      'Every mission pilgrim still receives a mandatory Nusuk Smart Card upon arrival.',
    ],
  },
  {
    id: 'saudi-domestic',
    label: 'Saudi Citizens & Iqama Residents',
    regionExamples: 'Saudi Nationals & Expatriates residing legally inside KSA',
    channel: 'Official Domestic Hajj Track (Nusuk App / localhaj.haj.gov.sa)',
    portalUrl: 'https://www.nusuk.sa',
    identityCheck: 'Valid National ID or valid Iqama authenticated electronically through Nafath.',
    visaAndPermitFlow: 'No visa needed; receives an electronic Domestic Hajj Permit (Tasreeh) + mandatory Nusuk Card required at Makkah/Mashair gates.',
    paymentRule: 'SADAD invoice or approved domestic card/digital payment immediately upon package reservation.',
    keyNotes: [
      'Typically enforces a rule limiting residents to performing Hajj once every 5 Hijri years.',
      'Priority windows frequently favor first-time applicants.',
      'Attempting to enter Makkah without a Tasreeh during restricted Hajj dates incurs severe fines, detention, and deportation.',
    ],
  },
];

interface TimelinePhase {
  phase: string;
  timing: string;
  title: string;
  details: string[];
}

const ADMIN_TIMELINE: TimelinePhase[] = [
  {
    phase: 'Phase 1',
    timing: 'Early Registration (~Dec / Jumada al-Akhirah)',
    title: 'Account Setup, Document Verification & Family Linking',
    details: [
      'Create account at hajj.nusuk.sa with your primary email and phone (for OTPs).',
      'Upload clear passport scan, plain white-background photo, and Green Card / residency visa if applicable.',
      'Wait for profile verification to turn green, then link spouse/children (ages 12+) into one family group.',
    ],
  },
  {
    phase: 'Phase 2',
    timing: 'Package Preview (~15 Rajab / Late Dec)',
    title: 'Compare Saudi Providers & Pre-Fund Nusuk eWallet',
    details: [
      'Inspect hotel distances, shifting vs. non-shifting status, flight routes, and camp categories.',
      'Fund your Nusuk eWallet in SAR ahead of time—Visa/Mastercard is instant (notify bank for international limits; Amex usually unsupported), while IBAN wire takes 2–5+ business days.',
      'Buffer 4,000–5,000 SAR above estimated package price to prevent FX shortfall at checkout (~1.5% withdrawal fee if refunding unused balance).',
    ],
  },
  {
    phase: 'Phase 3',
    timing: 'Booking Window (~1 Sha‘ban / Jan)',
    title: 'Contract Execution (First-Come, First-Served)',
    details: [
      'Direct card checkout is disabled at purchase—your pre-loaded eWallet must cover 100% of the contract.',
      'Select your saved package, confirm linked family travelers, verify included or custom flight schedule, and finalize booking.',
    ],
  },
  {
    phase: 'Phase 4',
    timing: 'Pre-Departure (Spring -> Dhul Hijjah)',
    title: 'Digital Visa Generation, Vaccinations & Rawdah/Adahi Permits',
    details: [
      'Confirm electronic Hajj Visa issuance tied to your passport (tourist/business/Umrah visas cannot perform Hajj).',
      'Complete ACYW Meningitis vaccine at least 10 days before travel and secure printed International Certificate.',
      'Book free Rawdah Sharif slot on Nusuk mobile app and secure official Adahi Hady voucher if performing Tamattu‘ or Qiran.',
    ],
  },
];

interface DocChecklistItem {
  id: string;
  section: 'Identity & Eligibility' | 'Vaccinations & Medical Fitness' | 'Financial, Booking & Permits';
  title: string;
  requirement: string;
}

const DOC_CHECKLIST: DocChecklistItem[] = [
  {
    id: 'doc-passport',
    section: 'Identity & Eligibility',
    title: 'Machine-Readable Passport (6+ Months Validity)',
    requirement: 'Must remain valid at least 6 months beyond return date; every letter/date on Nusuk must match passport MRZ exactly.',
  },
  {
    id: 'doc-photo',
    section: 'Identity & Eligibility',
    title: 'Recent Digital Passport Photograph',
    requirement: 'Clear front-facing portrait against a plain white background (no sunglasses, filters, or headwear covering facial features).',
  },
  {
    id: 'doc-residency',
    section: 'Identity & Eligibility',
    title: 'Legal Residency Proof (If Non-Citizen Resident)',
    requirement: 'Green Card, permanent resident card, or valid long-term national residence visa if applying via another country’s Direct pool.',
  },
  {
    id: 'doc-minors',
    section: 'Identity & Eligibility',
    title: 'Children Ages 12+ Individual Paperwork',
    requirement: 'Minimum international age is 12; ages 12–17 require an accompanied parent/guardian plus their own individual passport and visa.',
  },
  {
    id: 'doc-meningitis',
    section: 'Vaccinations & Medical Fitness',
    title: 'Meningococcal Meningitis Certificate (Mandatory for All Ages 1+)',
    requirement: 'Quadrivalent ACYW (or Pentavalent ACWX) taken >=10 days before arrival. Conjugate valid 5 years; Polysaccharide valid 3 years.',
  },
  {
    id: 'doc-polio-covid',
    section: 'Vaccinations & Medical Fitness',
    title: 'Polio (bOPV/IPV), COVID-19 & Seasonal Flu Records',
    requirement: 'Polio required 4 wks–12 mos before travel from designated countries; COVID-19 required for high-risk/elderly groups; seasonal flu strongly advised.',
  },
  {
    id: 'doc-fitness',
    section: 'Vaccinations & Medical Fitness',
    title: 'Saudi Medical Fitness Clearance & Rx Letter',
    requirement: 'No disqualifying advanced conditions (dialysis, severe organ failure, active TB, final-trimester pregnancy). Bring signed Rx list for personal meds.',
  },
  {
    id: 'doc-bank-prep',
    section: 'Financial, Booking & Permits',
    title: 'Bank International Spend Limit + Funded eWallet',
    requirement: 'Clear Visa/Mastercard fraud blocks, verify FX caps, pre-load 100% SAR total + 4,000–5,000 SAR buffer ahead of sale day.',
  },
  {
    id: 'doc-nusuk-card',
    section: 'Financial, Booking & Permits',
    title: 'Hajj e-Visa, Nusuk Smart Card & Carry-On Printouts',
    requirement: 'Print 2 paper sets + save offline screenshots of e-Visa, flight itinerary, hotel/camp contract, vaccine card, Rawdah QR & Adahi voucher.',
  },
];

export const PaperworkAndRegistrationView: React.FC<PaperworkAndRegistrationViewProps> = ({
  entryCity,
  hajjType,
  genderView,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<RegistrationTrack>('nusuk-direct');
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('hj_paperwork_checked');
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [copiedPacket, setCopiedPacket] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('hj_paperwork_checked', JSON.stringify(checkedDocs));
    } catch {
      // ignore storage errors
    }
  }, [checkedDocs]);

  const activeTrack = REGISTRATION_TRACKS.find((t) => t.id === selectedTrack) || REGISTRATION_TRACKS[0];
  const readyCount = DOC_CHECKLIST.filter((d) => checkedDocs[d.id]).length;

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyPacket = () => {
    const lines = [
      'HADJJOURNEY.COM — PRINTABLE HAJJ DOCUMENT & ADMIN CHECKLIST',
      `Configured Route: ${entryCity === 'madinah' ? 'Madinah (MED)' : 'Jeddah (JED)'} | Nusuk: ${hajjType.toUpperCase()} | View: ${genderView.toUpperCase()}`,
      '',
      '1. Passport (6+ months validity) + Printed Hajj e-Visa',
      '2. Nusuk Package Contract (Makkah & Madinah hotels, Mina/Arafah camp/Maktab numbers & Saudi provider hotline)',
      '3. Round-Trip Airline Ticket (note: JED requires Ihram before landing; MED does not)',
      '4. Original International Vaccination Certificate (ACYW Meningitis >=10 days before arrival; Polio/COVID-19 if applicable)',
      '5. Nusuk Smart Card + Tawakkalna/Nusuk QR (mandatory at Mashair checkpoints)',
      '6. Free Al-Rawdah Al-Sharifah Permit QR (via Nusuk mobile app; once every 365 days; ages 5+)',
      hajjType === 'ifrad'
        ? '7. Hady Sacrifice: Not obligatory for Hajj al-Ifrad (optional Udhiyah)'
        : '7. Official Adahi / Hady Sacrifice Voucher Receipt (required for Tamattu‘ & Qiran; 10th–13th Dhul Hijjah)',
      '8. Signed Doctor Letter + Prescriptions for Carried Medications + Saudi Emergency Lines (911/997, 937, 1966)',
    ].join('\n');

    navigator.clipboard?.writeText(lines);
    setCopiedPacket(true);
    setTimeout(() => setCopiedPacket(false), 1800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Hero Summary Card */}
      <div className="card" style={{ padding: '22px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '14px' }}>
          <div style={{ maxWidth: '760px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
              Official Documentation, Registration &amp; Logistics Blueprint
            </span>
            <h2 className="font-serif-display" style={{ margin: '4px 0 8px', fontSize: '1.75rem', color: 'var(--bg-emerald-deep)' }}>
              Hajj Registration, Visa, Health, Flights, Hotels &amp; Agency Requirements
            </h2>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
              Complete administrative checklist from initial passport prep to passing Mashair checkpoints—synced with your route (
              <strong>{entryCity === 'madinah' ? 'Madinah MED' : 'Jeddah JED'}</strong>), Nusuk (<strong>{hajjType.toUpperCase()}</strong>), and rulings filter.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="pill-btn" onClick={() => window.print()} style={{ fontSize: '0.8rem' }}>
              <Printer size={14} /> Print Checklist
            </button>
            <button type="button" className="pill-btn active" onClick={handleCopyPacket} style={{ fontSize: '0.8rem' }}>
              {copiedPacket ? <Check size={14} /> : <Copy size={14} />}
              {copiedPacket ? 'Copied Packet' : 'Copy Travel Packet'}
            </button>
          </div>
        </div>

        {/* 4 Key Rule Callouts */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px', marginTop: '16px' }}>
          <div style={{ padding: '11px 13px', borderRadius: '12px', background: 'var(--bg-sand)', border: '1px solid var(--border)', fontSize: '0.82rem' }}>
            <strong style={{ display: 'block', color: 'var(--bg-emerald-deep)' }}>Official Visa Rule</strong>
            Hajj e-Visa only—tourist, business &amp; Umrah visas are strictly prohibited for Hajj.
          </div>
          <div style={{ padding: '11px 13px', borderRadius: '12px', background: 'var(--bg-sand)', border: '1px solid var(--border)', fontSize: '0.82rem' }}>
            <strong style={{ display: 'block', color: 'var(--bg-emerald-deep)' }}>Passport &amp; Age Floor</strong>
            6+ months validity past travel dates; international minimum age is <strong>12 years</strong>.
          </div>
          <div style={{ padding: '11px 13px', borderRadius: '12px', background: 'var(--bg-sand)', border: '1px solid var(--border)', fontSize: '0.82rem' }}>
            <strong style={{ display: 'block', color: 'var(--bg-emerald-deep)' }}>Women &amp; Mahram Policy</strong>
            Administratively, women of any age may register on Nusuk without a Mahram.
          </div>
          <div style={{ padding: '11px 13px', borderRadius: '12px', background: 'var(--bg-sand)', border: '1px solid var(--border)', fontSize: '0.82rem' }}>
            <strong style={{ display: 'block', color: 'var(--bg-emerald-deep)' }}>Nusuk Smart Card</strong>
            Physical + digital QR card is mandatory everywhere &amp; at all Mashair checkpoints.
          </div>
        </div>
      </div>

      {/* Section 1: Which Official Channel Applies to You */}
      <div className="card" style={{ padding: '22px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <div>
            <span style={{ fontSize: '0.73rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
              Step 1 — Select Your Legal Track
            </span>
            <h3 className="font-serif-display" style={{ margin: '2px 0 0', fontSize: '1.45rem', color: 'var(--bg-emerald-deep)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Globe2 size={18} color="var(--gold)" /> Official Registration Channels by Country &amp; Residency
            </h3>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {REGISTRATION_TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                className={`pill-btn ${selectedTrack === track.id ? 'active' : ''}`}
                style={{ fontSize: '0.78rem', padding: '5px 12px' }}
                onClick={() => setSelectedTrack(track.id)}
              >
                {track.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: '16px', borderRadius: '14px', background: 'var(--bg-emerald-soft)', border: '1px solid #96c7e2' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <div>
              <div style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase' }}>
                {activeTrack.regionExamples}
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--bg-emerald-deep)' }}>
                {activeTrack.channel}
              </div>
            </div>
            {activeTrack.portalUrl && (
              <a
                href={activeTrack.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn active"
                style={{ textDecoration: 'none', fontSize: '0.78rem' }}
              >
                Visit Portal <ExternalLink size={13} />
              </a>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '10px', fontSize: '0.84rem', marginBottom: '12px' }}>
            <div style={{ padding: '10px 12px', borderRadius: '10px', background: '#fff' }}>
              <strong style={{ color: 'var(--bg-emerald-deep)', display: 'block', marginBottom: '3px' }}>ID Verification:</strong>
              {activeTrack.identityCheck}
            </div>
            <div style={{ padding: '10px 12px', borderRadius: '10px', background: '#fff' }}>
              <strong style={{ color: 'var(--bg-emerald-deep)', display: 'block', marginBottom: '3px' }}>Visa / Permit Flow:</strong>
              {activeTrack.visaAndPermitFlow}
            </div>
            <div style={{ padding: '10px 12px', borderRadius: '10px', background: '#fff' }}>
              <strong style={{ color: 'var(--bg-emerald-deep)', display: 'block', marginBottom: '3px' }}>Payment Structure:</strong>
              {activeTrack.paymentRule}
            </div>
          </div>

          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.84rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {activeTrack.keyNotes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Section 2: 4-Phase Administrative & eWallet Timeline */}
      <div className="card" style={{ padding: '22px' }}>
        <span style={{ fontSize: '0.73rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
          Step 2 — Annual Registration &amp; eWallet Schedule (1448 AH / 2027 Pattern)
        </span>
        <h3 className="font-serif-display" style={{ margin: '2px 0 12px', fontSize: '1.45rem', color: 'var(--bg-emerald-deep)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CalendarClock size={18} color="var(--gold)" /> Chronological Workflow From Signup to Departure
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
          {ADMIN_TIMELINE.map((p) => (
            <div key={p.phase} style={{ padding: '14px', borderRadius: '14px', background: 'var(--bg-parchment)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                <span style={{ padding: '2px 9px', borderRadius: '999px', background: 'var(--bg-emerald-deep)', color: '#fff', fontSize: '0.72rem', fontWeight: 800 }}>
                  {p.phase}
                </span>
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--gold)' }}>{p.timing}</span>
              </div>
              <strong style={{ color: 'var(--bg-emerald-deep)', fontSize: '0.94rem' }}>{p.title}</strong>
              <ul style={{ margin: 0, paddingLeft: '17px', fontSize: '0.82rem', color: 'var(--ink-muted)', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {p.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* eWallet Comparison Strip */}
        <div style={{ marginTop: '14px', padding: '13px 15px', borderRadius: '12px', background: 'var(--gold-soft)', border: '1px solid #e6d19e', fontSize: '0.84rem', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
          <Wallet size={19} color="#8a621c" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong style={{ color: '#785313' }}>Nusuk eWallet Payment Rule:</strong> Direct card entry is disabled on booking day. Pre-load <strong>100% of package cost + 4,000–5,000 SAR buffer</strong> beforehand. Use <strong>Visa/Mastercard</strong> for instant funding and cleaner refunds (Amex typically rejected), or initiate an <strong>IBAN wire 5+ business days early</strong>. Unused balance withdrawals usually incur ~1.5% processing fee.
          </div>
        </div>
      </div>

      {/* Section 3: Interactive Master Document & Vaccination Checklist */}
      <div className="card" style={{ padding: '22px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <div>
            <span style={{ fontSize: '0.73rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
              Step 3 — Paperwork, Vaccinations &amp; Medical Fitness
            </span>
            <h3 className="font-serif-display" style={{ margin: '2px 0 0', fontSize: '1.45rem', color: 'var(--bg-emerald-deep)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileCheck2 size={18} color="var(--gold)" /> Master Administrative Checklist (Saved Locally)
            </h3>
          </div>
          <span style={{ padding: '4px 12px', borderRadius: '999px', background: 'var(--bg-emerald-soft)', color: 'var(--bg-emerald-deep)', fontWeight: 800, fontSize: '0.8rem' }}>
            {readyCount}/{DOC_CHECKLIST.length} Verified
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '10px' }}>
          {DOC_CHECKLIST.map((item) => {
            const done = !!checkedDocs[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleDoc(item.id)}
                style={{
                  textAlign: 'left',
                  padding: '12px 13px',
                  borderRadius: '12px',
                  border: done ? '1px solid #96c7e2' : '1px solid var(--border)',
                  background: done ? 'rgba(232, 244, 252, 0.85)' : '#fff',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  cursor: 'pointer',
                }}
              >
                <span style={{ marginTop: '2px', flexShrink: 0, color: done ? '#256b94' : 'var(--ink-muted)' }}>
                  {done ? <CheckSquare size={17} /> : <Square size={17} />}
                </span>
                <div>
                  <div style={{ fontSize: '0.69rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--gold)' }}>
                    {item.section}
                  </div>
                  <div style={{ fontSize: '0.87rem', fontWeight: 700, color: done ? 'var(--ink-muted)' : 'var(--bg-emerald-deep)', textDecoration: done ? 'line-through' : 'none', marginBottom: '2px' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--ink-muted)', lineHeight: 1.45 }}>
                    {item.requirement}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: '12px', padding: '12px 14px', borderRadius: '12px', background: 'var(--danger-soft)', border: '1px solid #e7b5b5', color: '#7a1c1d', fontSize: '0.83rem', display: 'flex', gap: '9px', alignItems: 'flex-start' }}>
          <Syringe size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>Vaccine Timing &amp; Fitness Alert:</strong> Ensure ACYW Meningococcal shot is administered at least <strong>10 days before arrival</strong> and vaccine brand/date appear clearly on your certificate. Pilgrims with end-stage dialysis, severe organ failure, open TB, dementia, active immunosuppressive cancer therapy, or late/high-risk pregnancy face strict entry restrictions.
          </div>
        </div>
      </div>

      {/* Section 4: Hotels, Flights & The 3-Tier Travel Agency Ecosystem */}
      <div className="card" style={{ padding: '22px' }}>
        <span style={{ fontSize: '0.73rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
          Step 4 — Hotels, Airlines &amp; Who Handles Your Money
        </span>
        <h3 className="font-serif-display" style={{ margin: '2px 0 12px', fontSize: '1.45rem', color: 'var(--bg-emerald-deep)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Building2 size={18} color="var(--gold)" /> Hotels (Shifting vs. Non-Shifting), Ticketing &amp; Travel Agencies
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '14px' }}>
          {/* 3-Tier Agency Protection */}
          <div style={{ padding: '15px', borderRadius: '14px', background: 'var(--bg-parchment)', border: '1px solid var(--border)', fontSize: '0.84rem' }}>
            <strong style={{ color: 'var(--bg-emerald-deep)', fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
              <ShieldAlert size={16} color="var(--gold)" /> 3-Tier Provider Structure (Anti-Scam Rule)
            </strong>
            <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <li><strong>Nusuk Platform:</strong> Handles verification, package marketplace, eWallet payments &amp; e-Visa issuance.</li>
              <li><strong>Authorized Saudi Providers</strong> (e.g., Al Rajhi, Rawaf Mina, Ithraa Alkhair, Dur): Licensed firms operating hotels, Mina tents, meals &amp; buses inside KSA.</li>
              <li><strong>Local Travel Agencies:</strong> Host seminars, religious guides (<em>Murshids</em>) &amp; group coordination—<strong>NEVER pay an agent off-platform for a Direct Nusuk Hajj package.</strong></li>
            </ul>
          </div>

          {/* Shifting vs Non-Shifting Hotels */}
          <div style={{ padding: '15px', borderRadius: '14px', background: 'var(--bg-parchment)', border: '1px solid var(--border)', fontSize: '0.84rem' }}>
            <strong style={{ color: 'var(--bg-emerald-deep)', fontSize: '0.96rem', display: 'block', marginBottom: '8px' }}>
              Shifting vs. Non-Shifting Hotels
            </strong>
            <div style={{ marginBottom: '8px', padding: '8px 10px', borderRadius: '10px', background: '#fff', border: '1px solid var(--border)' }}>
              <strong>Non-Shifting:</strong> Stay in the same Makkah hotel throughout your Makkah days (zero mid-trip luggage moves; sells out fastest).
            </div>
            <div style={{ padding: '8px 10px', borderRadius: '10px', background: '#fff', border: '1px solid var(--border)' }}>
              <strong>Shifting:</strong> Relocate between outer Makkah/Aziziyah housing and closer Haram hotels before/after peak 8th–13th Hajj days (more affordable/available, but requires packing mid-trip).
            </div>
          </div>

          {/* Flights & Entry Airport Implications */}
          <div style={{ padding: '15px', borderRadius: '14px', background: entryCity === 'jeddah' ? 'var(--danger-soft)' : 'var(--bg-emerald-soft)', border: '1px solid var(--border)', fontSize: '0.84rem' }}>
            <strong style={{ color: entryCity === 'jeddah' ? '#7a1c1d' : 'var(--bg-emerald-deep)', fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
              <Plane size={16} /> Ticketing &amp; Arrival Airport ({entryCity === 'jeddah' ? 'JED' : 'MED'})
            </strong>
            <p style={{ margin: '0 0 8px' }}>
              Most Nusuk packages bundle round-trip flights from designated hubs (or specific provider-approved custom routes—never book external flights without confirming your provider’s custom-flight rules).
            </p>
            <div style={{ padding: '8px 10px', borderRadius: '10px', background: '#fff', fontWeight: 600 }}>
              {entryCity === 'jeddah'
                ? 'Active Selection (Jeddah JED): Airport lies INSIDE the Miqat—pack Ihram in cabin carry-on and enter Ihram in the air!'
                : 'Active Selection (Madinah MED): Airport lies OUTSIDE the Miqat—fly in normal clothes and enter Ihram later at Dhul Hulayfah.'}
            </div>
          </div>
        </div>
      </div>

      {/* Section 5: Mandatory In-Kingdom Permits & Final Print Packet */}
      <div className="card" style={{ padding: '22px' }}>
        <span style={{ fontSize: '0.73rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
          Step 5 — Mandatory Permits Inside Saudi Arabia
        </span>
        <h3 className="font-serif-display" style={{ margin: '2px 0 12px', fontSize: '1.45rem', color: 'var(--bg-emerald-deep)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <QrCode size={18} color="var(--gold)" /> Nusuk Card, Rawdah Sharif Permit &amp; Adahi Hady Voucher
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
          <div style={{ padding: '14px', borderRadius: '12px', background: 'var(--bg-sand)', border: '1px solid var(--border)', fontSize: '0.84rem' }}>
            <strong style={{ color: 'var(--bg-emerald-deep)', display: 'block', marginBottom: '4px' }}>
              1. Nusuk Smart Card (Physical + Digital QR)
            </strong>
            Mandatory ID synced via Nusuk/Tawakkalna holding your medical profile, hotel, and camp Maktab. Checked strictly at Mashair checkpoints (Mina, Arafah, Muzdalifah) and train gates.
          </div>

          <div style={{ padding: '14px', borderRadius: '12px', background: 'var(--bg-sand)', border: '1px solid var(--border)', fontSize: '0.84rem' }}>
            <strong style={{ color: 'var(--bg-emerald-deep)', display: 'block', marginBottom: '4px' }}>
              2. Al-Rawdah Al-Sharifah Permit (Nusuk Mobile App)
            </strong>
            Free QR permit for Madinah’s Noble Garden: limited to <strong>once every 365 days</strong> per passport (ages 5+ individually). Arrive at Gate holding courtyard <strong>30–45 minutes early</strong>; check early morning/late night KSA time for dropped slots.
          </div>

          <div style={{ padding: '14px', borderRadius: '12px', background: hajjType === 'ifrad' ? 'var(--bg-emerald-soft)' : 'var(--gold-soft)', border: '1px solid var(--border)', fontSize: '0.84rem' }}>
            <strong style={{ color: 'var(--bg-emerald-deep)', display: 'block', marginBottom: '4px' }}>
              3. Adahi / Hady Sacrifice Voucher ({hajjType.toUpperCase()})
            </strong>
            {hajjType === 'ifrad'
              ? 'Not obligatory for Hajj al-Ifrad. If performing voluntary Udhiyah or switching to Tamattu‘, purchase exclusively through official Adahi channels.'
              : 'Obligatory for Tamattu‘ and Qiran! Purchase only via official state-backed Adahi / Nusuk-linked channels for slaughter during 10th–13th Dhul Hijjah.'}
          </div>
        </div>

        {/* Final Physical Printout Summary */}
        <div style={{ marginTop: '14px', padding: '14px 16px', borderRadius: '12px', background: '#fff', border: '1px solid var(--border)', fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontWeight: 800, color: 'var(--bg-emerald-deep)', marginBottom: '6px' }}>
            <Info size={16} color="var(--gold)" /> Carry 2 Printed Copies + Offline Phone Screenshots in Your Carry-On:
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(235px, 1fr))', gap: '6px 14px', color: 'var(--ink-muted)' }}>
            <div>• Passport Photo Page + Printed Hajj e-Visa</div>
            <div>• Nusuk Contract (Hotels, Mina Camp/Maktab &amp; Provider Hotline)</div>
            <div>• Round-Trip Airline E-Ticket ({entryCity === 'jeddah' ? 'JED Carry-on Ihram!' : 'MED Outside Miqat'})</div>
            <div>• Original ACYW Meningitis Certificate (+ Polio/COVID if applicable)</div>
            <div>• Nusuk Card QR + Rawdah Permit QR + Official Adahi Voucher</div>
            <div>• Signed Rx Med List + Emergency Numbers (911/997, 937, 1966)</div>
          </div>
        </div>
      </div>
    </div>
  );
};
