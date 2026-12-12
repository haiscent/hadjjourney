import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import {
  CALENDAR_MATRIX,
  DUAS,
  EntryCity,
  GenderView,
  HAJJ_STEPS,
  HajjType,
} from '../data/hajjData';

export interface PdfGenerationOptions {
  entryCity: EntryCity;
  hajjType: HajjType;
  genderView: GenderView;
  includeMadhabNotes: boolean;
  onProgress?: (current: number, total: number, label: string) => void;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildCoverAndCalendarHtml(opts: PdfGenerationOptions): string {
  const entryLabel =
    opts.entryCity === 'madinah'
      ? 'Landing in Madinah (MED) — Ihram at Dhul Hulayfah (Abyar Ali)'
      : 'Landing in Jeddah (JED) — In-Flight Ihram Before Miqat';
  const nusukLabel =
    opts.hajjType === 'tamattu'
      ? 'Hajj al-Tamattu‘ (Umrah first, exit Ihram, re-enter on 8th)'
      : opts.hajjType === 'qiran'
        ? 'Hajj al-Qiran (Combined Hajj & Umrah in one unbroken Ihram)'
        : 'Hajj al-Ifrad (Hajj only; no Hady obligatory)';

  const matrixRows = CALENDAR_MATRIX.map(
    (r, idx) => `
      <tr style="background:${idx % 2 === 0 ? '#ffffff' : '#faf7f0'};border-bottom:1px solid #e3dbc8;">
        <td style="padding:7px 8px;font-weight:700;color:#0b3b2e;">${escapeHtml(r.day)}</td>
        <td style="padding:7px 8px;"><strong>${escapeHtml(r.title)}</strong><br/><span style="color:#5a655f;font-size:10px;">${escapeHtml(r.location)}</span></td>
        <td style="padding:7px 8px;">${escapeHtml(r.ihram)}</td>
        <td style="padding:7px 8px;">${escapeHtml(r.prayers)}</td>
        <td style="padding:7px 8px;font-weight:600;">${escapeHtml(r.keyRite)}</td>
      </tr>
    `
  ).join('');

  return `
    <div style="width:794px;min-height:1123px;padding:34px 38px;box-sizing:border-box;background:#ffffff;color:#1e2421;font-family:'Plus Jakarta Sans',sans-serif;display:flex;flex-direction:column;justify-content:space-between;">
      <div>
        <div style="background:#0b3b2e;color:#fff;padding:24px 26px;border-radius:14px;border-bottom:4px solid #b88b3a;">
          <div style="font-family:'Amiri',serif;font-size:22px;color:#d4a853;direction:rtl;text-align:right;margin-bottom:4px;">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ • مَنَاسِكُ الْحَجِّ
          </div>
          <h1 style="margin:0 0 6px;font-size:26px;font-family:'Cormorant Garamond',Georgia,serif;">
            Complete Step-by-Step Hajj Demonstration Guide
          </h1>
          <p style="margin:0;font-size:12.5px;color:#e7f1ed;">
            Tailored Pilgrimage Blueprint — From Departing Home Through Every Hijri Day of Hajj
          </p>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px;">
          <div style="background:#faf7f0;border:1px solid #e3dbc8;border-radius:10px;padding:12px 14px;">
            <div style="font-size:10px;font-weight:800;color:#b88b3a;text-transform:uppercase;">Selected Arrival Route</div>
            <div style="font-size:13px;font-weight:700;color:#0b3b2e;margin-top:3px;">${escapeHtml(entryLabel)}</div>
          </div>
          <div style="background:#faf7f0;border:1px solid #e3dbc8;border-radius:10px;padding:12px 14px;">
            <div style="font-size:10px;font-weight:800;color:#b88b3a;text-transform:uppercase;">Selected Hajj Type (Nusuk)</div>
            <div style="font-size:13px;font-weight:700;color:#0b3b2e;margin-top:3px;">${escapeHtml(nusukLabel)}</div>
          </div>
        </div>

        <div style="margin-top:16px;padding:12px 14px;border-radius:10px;background:${opts.entryCity === 'jeddah' ? '#fdf0ef' : '#e7f1ed'};border:1px solid ${opts.entryCity === 'jeddah' ? '#e7b5b5' : '#b7d8cb'};font-size:12px;">
          <strong style="color:${opts.entryCity === 'jeddah' ? '#9e2a2b' : '#0b3b2e'};">
            ${opts.entryCity === 'jeddah' ? 'CRITICAL JEDDAH ARRIVAL RULE:' : 'MADINAH ARRIVAL ROUTE:'}
          </strong>
          ${
            opts.entryCity === 'jeddah'
              ? 'Jeddah lies INSIDE the Miqat boundary. Wear your Ihram in your carry-on or before boarding, and pronounce Niyyah + Talbiyah in the aircraft ~20–30 minutes before landing when the captain announces the Miqat.'
              : 'Madinah lies OUTSIDE the Miqat boundary. Land in normal clothes, visit Masjid an-Nabawi, and later bathe, wear Ihram, and enter Ihram calmly on land at Miqat Dhul Hulayfah (Abyar Ali) when departing for Makkah.'
          }
        </div>

        <h2 style="margin:20px 0 8px;font-size:17px;color:#0b3b2e;font-family:'Cormorant Garamond',Georgia,serif;">
          Hijri Day-by-Day Blueprint & Prayer Rules
        </h2>
        <table style="width:100%;border-collapse:collapse;font-size:10.5px;">
          <thead>
            <tr style="background:#0b3b2e;color:#fff;">
              <th style="text-align:left;padding:7px 8px;">Arabic Day</th>
              <th style="text-align:left;padding:7px 8px;">Stage & Location</th>
              <th style="text-align:left;padding:7px 8px;">Ihram</th>
              <th style="text-align:left;padding:7px 8px;">Salah Rule</th>
              <th style="text-align:left;padding:7px 8px;">Core Rites</th>
            </tr>
          </thead>
          <tbody>${matrixRows}</tbody>
        </table>
      </div>

      <div style="border-top:1px solid #e3dbc8;padding-top:10px;display:flex;justify-content:space-between;font-size:10px;color:#5a655f;">
        <span>hadjjourney.com — Interactive Hajj Guide</span>
        <span>Page 1 of ${HAJJ_STEPS.length + 1}</span>
      </div>
    </div>
  `;
}

function buildStepPageHtml(stepIndex: number, opts: PdfGenerationOptions): string {
  const step = HAJJ_STEPS[stepIndex];
  const entryOverride = step.entryOverrides?.[opts.entryCity];
  const nusukOverride = step.nusukOverrides?.[opts.hajjType];

  const duas = step.duaIds
    .map((id) => DUAS[id])
    .filter(Boolean)
    .filter((d) => {
      if (step.id === 'arrival-miqat' && d.id.startsWith('niyyah_')) {
        return d.id === `niyyah_${opts.hajjType}`;
      }
      return true;
    })
    .slice(0, 4);

  const actionsHtml = step.actions
    .map((a) => `<li style="margin-bottom:3px;">${escapeHtml(a)}</li>`)
    .join('');

  const movementsHtml = step.movements
    .map(
      (m) => `
      <div style="background:#faf7f0;border:1px solid #e3dbc8;border-radius:8px;padding:7px 10px;margin-bottom:5px;">
        <strong style="color:#0b3b2e;font-size:11px;">${escapeHtml(m.title)}</strong>
        ${m.countOrDuration ? `<span style="font-size:10px;color:#8a621c;font-weight:700;"> (${escapeHtml(m.countOrDuration)})</span>` : ''}
        <div style="font-size:10.5px;margin-top:2px;">${escapeHtml(m.postureOrMotion)}</div>
      </div>`
    )
    .join('');

  const duasHtml = duas
    .map(
      (d) => `
      <div style="background:#fbf8f1;border:1px solid #e3dbc8;border-left:3px solid #b88b3a;border-radius:8px;padding:8px 10px;margin-bottom:6px;">
        <div style="font-weight:700;font-size:11px;color:#0b3b2e;">${escapeHtml(d.title)}</div>
        <div style="font-family:'Amiri',serif;font-size:15px;direction:rtl;text-align:right;background:#f4ede0;padding:5px 8px;border-radius:6px;margin:4px 0;line-height:1.8;">
          ${escapeHtml(d.arabic)}
        </div>
        <div style="font-size:10px;font-style:italic;color:#274c3e;font-weight:600;">${escapeHtml(d.transliteration)}</div>
        <div style="font-size:10px;color:#1e2421;margin-top:2px;">“${escapeHtml(d.translation)}”</div>
      </div>`
    )
    .join('');

  const mistakesHtml = step.commonMistakes
    .slice(0, 4)
    .map((m) => `<li style="margin-bottom:2px;">${escapeHtml(m)}</li>`)
    .join('');

  const showMen = opts.genderView === 'both' || opts.genderView === 'men';
  const showWomen = opts.genderView === 'both' || opts.genderView === 'women';

  const madhabHtml =
    opts.includeMadhabNotes && step.madhabNotes.length > 0
      ? `<div style="margin-top:6px;padding:7px 10px;border-radius:8px;background:#f4f7f6;border:1px solid #d5e2dd;font-size:10px;">
           <strong style="color:#0b3b2e;">Fiqh Note (${escapeHtml(step.madhabNotes[0].topic)}):</strong>
           ${escapeHtml(step.madhabNotes[0].majority)}
         </div>`
      : '';

  return `
    <div style="width:794px;min-height:1123px;padding:28px 34px;box-sizing:border-box;background:#ffffff;color:#1e2421;font-family:'Plus Jakarta Sans',sans-serif;display:flex;flex-direction:column;justify-content:space-between;">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #b88b3a;padding-bottom:8px;margin-bottom:10px;">
          <div>
            <span style="background:#b88b3a;color:#fff;font-size:10px;font-weight:800;padding:2px 8px;border-radius:999px;">
              STAGE ${stepIndex + 1} • ${escapeHtml(step.hijriDate)}
            </span>
            <h2 style="margin:4px 0 0;font-size:19px;color:#0b3b2e;font-family:'Cormorant Garamond',Georgia,serif;">
              ${escapeHtml(step.title)}
            </h2>
          </div>
          <div style="font-family:'Amiri',serif;font-size:16px;color:#0b3b2e;direction:rtl;text-align:right;font-weight:700;">
            ${escapeHtml(step.arabicDayName)}
          </div>
        </div>

        <div style="display:flex;gap:12px;font-size:10.5px;background:#faf7f0;padding:7px 10px;border-radius:8px;border:1px solid #e3dbc8;margin-bottom:10px;">
          <div><strong>Location:</strong> ${escapeHtml(step.location)}</div>
          <div><strong>Ihram:</strong> ${escapeHtml(step.ihramState)}</div>
          <div><strong>Salah:</strong> ${escapeHtml(step.prayerRule)}</div>
        </div>

        ${
          entryOverride
            ? `<div style="padding:8px 10px;border-radius:8px;background:${opts.entryCity === 'jeddah' && step.id === 'arrival-miqat' ? '#fdf0ef' : '#e7f1ed'};border:1px solid #c9d9d2;margin-bottom:8px;font-size:10.5px;">
                <strong>${escapeHtml(entryOverride.headline)}</strong><br/>
                ${escapeHtml(entryOverride.alert)}
              </div>`
            : ''
        }

        ${
          nusukOverride
            ? `<div style="padding:7px 10px;border-radius:8px;background:#fbf5e7;border:1px solid #e6d19e;margin-bottom:8px;font-size:10.5px;">
                <strong>${escapeHtml(nusukOverride.badge)}:</strong> ${escapeHtml(nusukOverride.summary)}
              </div>`
            : ''
        }

        <div style="display:grid;grid-template-columns:1.05fr 0.95fr;gap:14px;align-items:start;">
          <div>
            <h3 style="margin:0 0 5px;font-size:12.5px;color:#0b3b2e;text-transform:uppercase;letter-spacing:0.04em;">
              What to Do (Step-by-Step)
            </h3>
            <ol style="margin:0 0 10px;padding-left:16px;font-size:10.6px;line-height:1.45;">
              ${actionsHtml}
            </ol>

            <h3 style="margin:0 0 5px;font-size:12.5px;color:#0b3b2e;text-transform:uppercase;letter-spacing:0.04em;">
              Movements & Postures
            </h3>
            ${movementsHtml}

            <div style="display:grid;grid-template-columns:${showMen && showWomen ? '1fr 1fr' : '1fr'};gap:8px;margin-top:6px;">
              ${
                showMen
                  ? `<div style="background:#f4f7f6;border-radius:8px;padding:7px 9px;font-size:10px;">
                      <strong style="color:#0b3b2e;">Men:</strong> ${escapeHtml(step.menSpecific[0] || '')}
                    </div>`
                  : ''
              }
              ${
                showWomen
                  ? `<div style="background:#faf4f7;border-radius:8px;padding:7px 9px;font-size:10px;">
                      <strong style="color:#5e2742;">Women:</strong> ${escapeHtml(step.womenSpecific[0] || '')}
                    </div>`
                  : ''
              }
            </div>
            ${madhabHtml}
          </div>

          <div>
            <h3 style="margin:0 0 5px;font-size:12.5px;color:#0b3b2e;text-transform:uppercase;letter-spacing:0.04em;">
              What to Recite & Du‘as
            </h3>
            ${duasHtml}

            <div style="background:#fdf0ef;border:1px solid #e7b5b5;border-radius:8px;padding:8px 10px;margin-top:6px;font-size:10px;">
              <strong style="color:#9e2a2b;">Common Mistakes to Avoid:</strong>
              <ul style="margin:3px 0 0;padding-left:14px;">
                ${mistakesHtml}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div style="border-top:1px solid #e3dbc8;padding-top:8px;display:flex;justify-content:space-between;font-size:10px;color:#5a655f;">
        <span>hadjjourney.com • ${opts.entryCity === 'madinah' ? 'Madinah Entry' : 'Jeddah Entry'} • ${opts.hajjType.toUpperCase()}</span>
        <span>Page ${stepIndex + 2} of ${HAJJ_STEPS.length + 1}</span>
      </div>
    </div>
  `;
}

export async function generateHajjPdf(opts: PdfGenerationOptions): Promise<{ blob: Blob; filename: string }> {
  const filename = `hadjjourney-${opts.entryCity}-${opts.hajjType}.pdf`;

  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.left = '-10000px';
  container.style.top = '0';
  container.style.width = '794px';
  container.style.zIndex = '-1';
  container.style.background = '#ffffff';
  document.body.appendChild(container);

  try {
    const pagesHtml: { label: string; html: string }[] = [
      { label: 'Cover & Hijri Blueprint', html: buildCoverAndCalendarHtml(opts) },
      ...HAJJ_STEPS.map((s, idx) => ({
        label: `Stage ${idx + 1}: ${s.title.split(':')[0]}`,
        html: buildStepPageHtml(idx, opts),
      })),
    ];

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pageWidthMm = 210;
    const pageHeightMm = 297;

    for (let i = 0; i < pagesHtml.length; i++) {
      opts.onProgress?.(i + 1, pagesHtml.length, pagesHtml[i].label);
      container.innerHTML = pagesHtml[i].html;

      // Ensure fonts settle
      await new Promise((r) => setTimeout(r, 40));

      const canvas = await html2canvas(container.firstElementChild as HTMLElement, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.92);
      if (i > 0) pdf.addPage();

      const imgHeightMm = (canvas.height * pageWidthMm) / canvas.width;
      pdf.addImage(imgData, 'JPEG', 0, 0, pageWidthMm, Math.min(pageHeightMm, imgHeightMm));
    }

    const blob = pdf.output('blob');
    return { blob, filename };
  } finally {
    document.body.removeChild(container);
  }
}

export function buildPlainTextEmailGuide(
  entryCity: EntryCity,
  hajjType: HajjType,
  includeDuas: boolean
): string {
  const lines: string[] = [];
  lines.push('HADJJOURNEY.COM — COMPLETE STEP-BY-STEP HAJJ GUIDE');
  lines.push(`Route: ${entryCity === 'madinah' ? 'Landing in Madinah (MED) -> Miqat Dhul Hulayfah' : 'Landing in Jeddah (JED) -> In-Flight Miqat Before Landing'}`);
  lines.push(`Nusuk: ${hajjType === 'tamattu' ? "Hajj al-Tamattu'" : hajjType === 'qiran' ? 'Hajj al-Qiran' : 'Hajj al-Ifrad'}`);
  lines.push('=================================================');
  lines.push('');

  HAJJ_STEPS.forEach((step, idx) => {
    lines.push(`${idx + 1}. [${step.hijriDate}] ${step.title}`);
    lines.push(`Location: ${step.location} | Prayer: ${step.prayerRule}`);
    if (step.entryOverrides?.[entryCity]) {
      lines.push(`-> ${step.entryOverrides[entryCity].headline}`);
    }
    if (step.nusukOverrides?.[hajjType]) {
      lines.push(`-> ${step.nusukOverrides[hajjType].badge}: ${step.nusukOverrides[hajjType].summary}`);
    }
    step.actions.forEach((act, aIdx) => {
      lines.push(`   ${aIdx + 1}) ${act}`);
    });
    if (includeDuas) {
      step.duaIds.forEach((id) => {
        const d = DUAS[id];
        if (d) {
          lines.push(`   [Du'a] ${d.title}: ${d.transliteration}`);
        }
      });
    }
    lines.push('');
  });

  return lines.join('\n');
}
