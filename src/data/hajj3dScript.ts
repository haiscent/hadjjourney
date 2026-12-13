import { EntryCity, GenderView, HajjType } from './hajjData';

export type Scene3DKey =
  | 'home-pack'
  | 'plane-cabin'
  | 'plane-miqat-jeddah'
  | 'madinah-nabawi'
  | 'dhul-hulayfah'
  | 'haram-entry'
  | 'kaaba-first-sight'
  | 'tawaf-active'
  | 'maqam-zamzam'
  | 'sai-corridor'
  | 'mina-valley'
  | 'mina-tent-qasr'
  | 'arafah-arrival'
  | 'arafah-wuquf-sunset'
  | 'muzdalifah-night'
  | 'muzdalifah-dawn-pebbles'
  | 'jamarat-aqabah'
  | 'halq-tahallul'
  | 'tawaf-ifadah'
  | 'jamarat-sughra'
  | 'jamarat-wusta'
  | 'jamarat-kubra'
  | 'tawaf-wada'
  | 'haram-exit';

export interface PovCue {
  id: string;
  title: string;
  sceneKey: Scene3DKey;
  durationSec: number;
  vantageText: string;
  actionText: string;
  duaId?: string;
}

export function getPovCuesForStep(
  stepId: string,
  entryCity: EntryCity,
  hajjType: HajjType,
  genderView: GenderView
): PovCue[] {
  const isWomenOnly = genderView === 'women';
  const niyyahId = `niyyah_${hajjType}`;

  switch (stepId) {
    case 'prep-departure':
      return [
        {
          id: 'prep-pack',
          title: '1. Preparing & Packing at Home',
          sceneKey: 'home-pack',
          durationSec: 9,
          vantageText:
            entryCity === 'jeddah'
              ? 'Looking down at your table and open carry-on bag: two white unstitched Ihram sheets (or modest dress), sandals exposing ankles, unscented soap, and pebble pouch.'
              : 'Looking down at your packed suitcase: clean Ihram cloths stored neatly for later in Madinah, travel documents, and comfortable walking sandals.',
          actionText:
            'Make sincere Tawbah, settle debts, renew Niyyah solely for Allah, and keep Ihram accessible in your cabin bag if flying to Jeddah.',
        },
        {
          id: 'prep-flight',
          title: '2. Boarding & Window Seat Departure',
          sceneKey: 'plane-cabin',
          durationSec: 10,
          vantageText:
            'Seated inside the aircraft looking out the oval cabin window as the plane rises above golden dawn clouds toward the Hijaz.',
          actionText:
            'Say Bismillah, Takbir 3x, and recite Du‘a al-Safar calmly from your seat; begin shortening 4-rak‘ah prayers once travel starts.',
          duaId: 'travel_dua',
        },
      ];

    case 'arrival-miqat':
      if (entryCity === 'jeddah') {
        return [
          {
            id: 'jed-air-miqat',
            title: '1. Plane Approaching the Miqat Over Red Sea',
            sceneKey: 'plane-miqat-jeddah',
            durationSec: 10,
            vantageText:
              'Looking out the aircraft window at the shimmering Red Sea coastline and Hijaz mountain ridge—Jeddah lies INSIDE the Miqat, so you enter Ihram BEFORE landing!',
            actionText:
              'Ensure you are wearing your Ihram cloths (men: both shoulders covered; women: loose modest clothing without niqab/gloves). Listen for the pilot’s ~20–30 minute Miqat warning.',
            duaId: niyyahId,
          },
          {
            id: 'jed-talbiyah',
            title: '2. Pronouncing Niyyah & Chanting Talbiyah',
            sceneKey: 'plane-cabin',
            durationSec: 10,
            vantageText:
              'In your cabin seat descending toward Jeddah (JED), facing Qiblah direction in spirit as Ihram prohibitions officially take effect.',
            actionText: isWomenOnly
              ? 'Recite Talbiyah softly so only you or those beside you hear, and observe all Mahzurat al-Ihram until reaching Makkah.'
              : 'Men recite Talbiyah clearly (women softly) from the Miqat line through Jeddah airport arrival and all the way to Makkah.',
            duaId: 'talbiyah',
          },
        ];
      }
      return [
        {
          id: 'med-nabawi',
          title: '1. Landing in Madinah — Masjid an-Nabawi',
          sceneKey: 'madinah-nabawi',
          durationSec: 10,
          vantageText:
            'Walking across the serene marble courtyard of Masjid an-Nabawi under the open sky and shading canopies, gazing at the iconic Green Dome in regular travel clothes.',
          actionText:
            'Because Madinah is OUTSIDE the Miqat, NO Ihram was needed on your flight. Pray in the Prophet’s Mosque, visit Al-Rawdah, and offer Salam.',
        },
        {
          id: 'med-miqat',
          title: '2. Entering Ihram at Dhul Hulayfah (Abyar Ali)',
          sceneKey: 'dhul-hulayfah',
          durationSec: 11,
          vantageText:
            'Standing in the sunlit arched courtyard of Miqat Dhul Hulayfah (~10 km south of Madinah) in fresh Ihram after Ghusl, ready to board for Makkah.',
          actionText:
            'Pray 2 rak‘ahs Sunnah, face the Qiblah, utter the Niyyah for your chosen Nusuk, and begin chanting the Talbiyah on the road to Makkah.',
          duaId: 'talbiyah',
        },
      ];

    case 'makkah-umrah':
      return [
        {
          id: 'haram-enter',
          title: '1. Stepping Into Masjid al-Haram',
          sceneKey: 'haram-entry',
          durationSec: 8,
          vantageText:
            'Walking forward under soaring marble arches and golden lanterns as the grand courtyard of Masjid al-Haram opens before you.',
          actionText: 'Step across the threshold with your RIGHT foot first and recite the Masjid entry du‘a.',
          duaId: 'masjid_entry',
        },
        {
          id: 'kaaba-sight',
          title: '2. First Sight of the Holy Kaaba',
          sceneKey: 'kaaba-first-sight',
          durationSec: 9,
          vantageText:
            'The colonnades part and the Holy Kaaba—draped in black silk Kiswah and gold calligraphy—rises majestically before you in the glowing white Mataf.',
          actionText: 'Pause calmly to the side without blocking traffic, raise both hands, and make heartfelt du‘a.',
          duaId: 'first_sight_kaaba',
        },
        {
          id: 'tawaf-walk',
          title: '3. Tawaf (7 Counter-Clockwise Circuits)',
          sceneKey: 'tawaf-active',
          durationSec: 13,
          vantageText:
            'Walking counter-clockwise at eye level with the Kaaba and semicircular Hatim strictly on your LEFT, passing the Black Stone green line and Rukn al-Yamani.',
          actionText: isWomenOnly
            ? 'Point with your right hand at Hajar al-Aswad ("Bismillahi wallahu Akbar"), walk calmly all 7 rounds (no Raml/Idtiba‘), and recite "Rabbana atina..." before the Black Stone.'
            : 'Uncover right shoulder (Idtiba‘), brisk Raml pace in rounds 1–3, walk OUTSIDE the Hatim, salute Hajar al-Aswad, and recite "Rabbana atina..." along the 4th wall.',
          duaId: 'rukn_yamani_dua',
        },
        {
          id: 'maqam-zamzam',
          title: '4. Maqam Ibrahim (2 Rak‘ahs) & Zamzam',
          sceneKey: 'maqam-zamzam',
          durationSec: 9,
          vantageText:
            'Standing behind the golden glass enclosure of Maqam Ibrahim facing the Kaaba, then lifting a cup of cool Zamzam water.',
          actionText:
            'Men cover right shoulder immediately! Pray 2 rak‘ahs (Al-Kafirun & Al-Ikhlas), then drink Zamzam facing Qiblah with du‘a.',
          duaId: 'zamzam_dua',
        },
        {
          id: 'sai-walk',
          title: '5. Sa‘i: Safa ↔ Marwah (7 Laps)',
          sceneKey: 'sai-corridor',
          durationSec: 12,
          vantageText:
            'Ascending Mount Safa and walking down the bright marble Mas‘a corridor toward Mount Marwah beneath the glowing Green Lights zone.',
          actionText:
            hajjType === 'tamattu'
              ? 'Walk 7 laps ending at Marwah (men jog lightly between green lights). Then trim hair (Taqsir) and EXIT Ihram until 8th Dhul Hijjah!'
              : 'Walk 7 laps ending at Marwah (if done now, no Sa‘i needed on 10th). Remain in Ihram without cutting hair until 10th Dhul Hijjah!',
          duaId: 'safa_marwah_dhikr',
        },
      ];

    case 'day-8-mina':
      return [
        {
          id: 'mina-arrive',
          title: '1. 8th Dhul Hijjah: Entering Mina Tent City',
          sceneKey: 'mina-valley',
          durationSec: 10,
          vantageText:
            'Looking down the sweeping valley of Mina filled with thousands of crisp white peaked tents nestled between rocky Makkan hills.',
          actionText:
            hajjType === 'tamattu'
              ? 'Re-enter Ihram at your Makkah hotel ("Labbayk Allahumma Hajjan") and arrive in Mina before Dhuhr chanting Talbiyah.'
              : 'Already in Ihram from the Miqat; arrive in Mina before Dhuhr chanting Talbiyah.',
          duaId: 'niyyah_ifrad',
        },
        {
          id: 'mina-qasr',
          title: '2. Praying Shortened (Qasr) Prayers in Tent',
          sceneKey: 'mina-tent-qasr',
          durationSec: 10,
          vantageText:
            'Inside your calm Mina tent looking across prayer mats toward the Qiblah wall as afternoon shifts into tranquil evening.',
          actionText:
            'Pray Dhuhr (2), Asr (2), Maghrib (3), Isha (2), and Fajr of 9th (2) at their regular times—shorten 4-rak‘ah prayers, do NOT combine them!',
          duaId: 'talbiyah',
        },
      ];

    case 'day-9-arafah':
      return [
        {
          id: 'arafah-enter',
          title: '1. Morning of 9th: Arriving at Arafah',
          sceneKey: 'arafah-arrival',
          durationSec: 10,
          vantageText:
            'Entering the vast sunlit plain of Arafah past Masjid Namirah and boundary markers, seeing Jabal al-Rahmah rising across the plain.',
          actionText:
            'Verify you are INSIDE Arafah boundaries (Wadi Uranah is outside!). At Dhuhr, combine Dhuhr (2) + Asr (2) right away (Jam‘ Taqdim + Qasr).',
        },
        {
          id: 'arafah-wuquf',
          title: '2. Wuquf: Facing Qiblah Until Golden Sunset',
          sceneKey: 'arafah-wuquf-sunset',
          durationSec: 13,
          vantageText:
            'Standing/sitting facing the Qiblah (toward Makkah) with raised hands as the late-afternoon sun sinks into a deep golden-amber horizon.',
          actionText:
            'Pour your heart out in Tawbah, Istighfar, and Du‘a until the sun COMPLETELY sets. Do NOT leave early and do NOT pray Maghrib here!',
          duaId: 'arafah_dua',
        },
      ];

    case 'night-9-muzdalifah':
      return [
        {
          id: 'muzdalifah-sleep',
          title: '1. Starry Night Under Open Sky & Maghrib/Isha',
          sceneKey: 'muzdalifah-night',
          durationSec: 10,
          vantageText:
            'Sitting on your mat under a vast star-filled Arabian night sky in Muzdalifah, surrounded by soft lanterns and pilgrims resting.',
          actionText:
            'Immediately pray Maghrib (3) and Isha (2) combined (Jam‘ Ta’khir) upon arrival, then rest/sleep peacefully until dawn.',
          duaId: 'talbiyah',
        },
        {
          id: 'muzdalifah-dawn',
          title: '2. Collecting Pebbles & Pre-Sunrise Du‘a',
          sceneKey: 'muzdalifah-dawn-pebbles',
          durationSec: 11,
          vantageText:
            'Looking down to gather clean chickpea-sized pebbles by early dawn light, then gazing toward Qiblah as the eastern sky brightens rose-gold.',
          actionText:
            'Collect 7 pebbles for the 10th (or 49/70 total). Pray Fajr at earliest dawn and make intense du‘a at Mash‘ar al-Haram until bright before sunrise.',
          duaId: 'arafah_dua',
        },
      ];

    case 'day-10-nahr':
      return [
        {
          id: 'day10-aqabah',
          title: '1. Stoning Jamarah al-Aqabah ONLY (7 Pebbles)',
          sceneKey: 'jamarat-aqabah',
          durationSec: 11,
          vantageText:
            'Standing on Jamarat Bridge facing the elliptical basin of Jamarah al-Aqabah (Large Pillar); watch each of the 7 pebbles arc cleanly into the basin.',
          actionText:
            'Throw 7 pebbles 1-by-1 saying "Bismillahi, Allahu Akbar". STOP Talbiyah on the very first pebble! Walk away afterward (no du‘a pause here).',
          duaId: 'jamarat_takbir',
        },
        {
          id: 'day10-halq',
          title: '2. Hady Sacrifice & Halq/Taqsir (1st Release)',
          sceneKey: 'halq-tahallul',
          durationSec: 9,
          vantageText:
            'Inside the Mina/Makkah preparation area after Hady sacrifice confirmation, completing head shaving (men) or fingertip trimming (women).',
          actionText:
            hajjType === 'ifrad'
              ? 'No Hady is obligatory for Ifrad. Shave/trim hair to reach Tahallul al-Awwal—shower and put on regular clothes!'
              : 'Confirm your Hady sacrifice, then shave (Halq, preferred for men) or trim hair (women) to reach Tahallul al-Awwal and wear regular clothes!',
        },
        {
          id: 'day10-ifadah',
          title: '3. Tawaf al-Ifadah & Sa‘i in Makkah',
          sceneKey: 'tawaf-ifadah',
          durationSec: 11,
          vantageText:
            'Back in Masjid al-Haram wearing clean regular clothes, walking calmly counter-clockwise around the Kaaba (no Raml, no Idtiba‘).',
          actionText:
            hajjType === 'tamattu'
              ? 'Complete 7 circuits of Tawaf al-Ifadah + 2 rak‘ahs + full Hajj Sa‘i → Tahallul al-Akbar! Return to Mina for the night.'
              : 'Complete 7 circuits of Tawaf al-Ifadah + 2 rak‘ahs (plus Sa‘i only if deferred earlier) → Tahallul al-Akbar! Return to Mina.',
          duaId: 'takbir_tashriq',
        },
      ];

    case 'days-11-13-tashriq':
      return [
        {
          id: 'tashriq-sughra',
          title: '1. After Zawal: Small Jamarah + Long Qiblah Du‘a',
          sceneKey: 'jamarat-sughra',
          durationSec: 10,
          vantageText:
            'On Jamarat Bridge after solar noon facing the 1st basin (Sughra), tossing 7 pebbles, then stepping aside toward the Qiblah with raised hands.',
          actionText:
            'Throw 7 pebbles ("Allahu Akbar" each), move forward/aside out of crowd flow, face Qiblah, and make a LONG heartfelt du‘a.',
          duaId: 'jamarat_takbir',
        },
        {
          id: 'tashriq-wusta',
          title: '2. Middle Jamarah + Long Qiblah Du‘a',
          sceneKey: 'jamarat-wusta',
          durationSec: 10,
          vantageText:
            'Advancing to the 2nd basin (Wusta), throwing 7 pebbles into the basin, then stepping aside to the left facing Qiblah.',
          actionText:
            'Throw 7 pebbles ("Allahu Akbar" each), step aside facing Qiblah, raise both hands, and supplicate calmly for several minutes.',
          duaId: 'takbir_tashriq',
        },
        {
          id: 'tashriq-kubra',
          title: '3. Large Jamarah (Aqabah) & Mina Departure Choice',
          sceneKey: 'jamarat-kubra',
          durationSec: 10,
          vantageText:
            'At the 3rd and final basin (Aqabah), throwing 7 pebbles and walking straight onward without stopping.',
          actionText:
            'Do NOT pause for du‘a after Aqabah! Leave Mina before sunset on 12th (49 pebbles total) OR stay and stone all 3 again after Zawal on 13th (70 total).',
          duaId: 'jamarat_takbir',
        },
      ];

    case 'farewell-wada':
    default:
      return [
        {
          id: 'wada-tawaf',
          title: '1. Tawaf al-Wada‘ (7 Farewell Circuits)',
          sceneKey: 'tawaf-wada',
          durationSec: 11,
          vantageText:
            'In serene dusk-lit Masjid al-Haram with bags packed, circling the glowing Kaaba 7 final times in regular clothes (no Sa‘i afterward).',
          actionText: isWomenOnly
            ? 'Perform 7 farewell circuits + 2 rak‘ahs + Zamzam (note: menstruating/post-natal women are completely exempt from Tawaf al-Wada‘ without penalty).'
            : 'Perform 7 calm circuits (no Raml/Idtiba‘/Sa‘i), pray 2 rak‘ahs at Maqam Ibrahim, and drink Zamzam.',
          duaId: 'rukn_yamani_dua',
        },
        {
          id: 'wada-exit',
          title: '2. Exiting Masjid al-Haram Facing Forward',
          sceneKey: 'haram-exit',
          durationSec: 9,
          vantageText:
            entryCity === 'jeddah'
              ? 'Walking forward out through the illuminated marble gates toward your transport north to Madinah (Masjid an-Nabawi) or the airport.'
              : 'Walking forward out through the illuminated marble gates toward the airport with a grateful heart for Hajj Mabrur.',
          actionText:
            'Step out with your LEFT foot first facing forward (never walk backward!), recite the exit du‘a, and depart.',
          duaId: 'masjid_exit',
        },
      ];
  }
}
