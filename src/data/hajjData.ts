export type EntryCity = 'madinah' | 'jeddah';
export type HajjType = 'tamattu' | 'qiran' | 'ifrad';
export type GenderView = 'both' | 'men' | 'women';

export type VisualMode =
  | 'departure'
  | 'miqat-map'
  | 'tawaf-sai'
  | 'mashair-mina'
  | 'arafah-wuquf'
  | 'muzdalifah'
  | 'day10-nahr'
  | 'jamarat-tashriq'
  | 'farewell';

export interface DuaItem {
  id: string;
  title: string;
  occasion: string;
  arabic: string;
  transliteration: string;
  translation: string;
  howToRecite: string;
  category: 'ihram' | 'travel' | 'tawaf' | 'sai' | 'arafah' | 'jamarat' | 'general';
}

export interface MadhabNote {
  topic: string;
  majority: string;
  hanafi?: string;
  shafii?: string;
  maliki?: string;
  hanbali?: string;
}

export interface StepMovement {
  title: string;
  postureOrMotion: string;
  direction?: string;
  countOrDuration?: string;
}

export interface HajjStep {
  id: string;
  order: number;
  hijriDate: string;
  arabicDayName: string;
  title: string;
  location: string;
  visualMode: VisualMode;
  ihramState: 'Out of Ihram' | 'Entering Ihram' | 'In Ihram' | 'Mixed (Nusuk Dependent)' | 'Tahallul al-Awwal → Akbar';
  prayerRule: string;
  summary: string;
  entryOverrides?: {
    madinah: {
      headline: string;
      miqatName: string;
      details: string[];
      alert: string;
    };
    jeddah: {
      headline: string;
      miqatName: string;
      details: string[];
      alert: string;
    };
  };
  nusukOverrides?: {
    tamattu: {
      badge: string;
      summary: string;
      actions: string[];
      hadyRequired: boolean;
    };
    qiran: {
      badge: string;
      summary: string;
      actions: string[];
      hadyRequired: boolean;
    };
    ifrad: {
      badge: string;
      summary: string;
      actions: string[];
      hadyRequired: boolean;
    };
  };
  actions: string[];
  movements: StepMovement[];
  menSpecific: string[];
  womenSpecific: string[];
  duaIds: string[];
  madhabNotes: MadhabNote[];
  commonMistakes: string[];
}

export const DUAS: Record<string, DuaItem> = {
  travel_dua: {
    id: 'travel_dua',
    title: 'Du‘a al-Safar (Supplication for Travel)',
    occasion: 'Upon boarding the plane, train, or vehicle when departing home',
    arabic:
      'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَٰذَا الْبِرَّ وَالتَّقْوَىٰ، وَمِنَ الْعَمَلِ مَا تَرْضَىٰ، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَٰذَا وَاطْوِ عَنَّا بُعْدَهُ',
    transliteration:
      'Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun. Allahumma inna nas’aluka fi safarina hadha al-birra wat-taqwa, wa minal-‘amali ma tarda. Allahumma hawwin ‘alayna safarana hadha watwi ‘anna bu‘dah.',
    translation:
      'Glory be to Him who has subjected this to us, though we could never have subdued it ourselves, and surely to our Lord we shall return. O Allah, we ask You in this journey of ours for righteousness, piety, and deeds pleasing to You. O Allah, make this journey easy for us and shorten its distance for us.',
    howToRecite: 'Recite 3x Takbir ("Allahu Akbar") first, then recite calmly upon departure.',
    category: 'travel',
  },
  niyyah_tamattu: {
    id: 'niyyah_tamattu',
    title: 'Niyyah for Umrah (Hajj al-Tamattu‘)',
    occasion: 'At the Miqat (Dhul Hulayfah or in-flight before Miqat)',
    arabic: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً',
    transliteration: 'Labbayk Allahumma ‘Umratan',
    translation: 'Here I am, O Allah, for ‘Umrah.',
    howToRecite: 'Make intention in the heart and utter softly facing the Qiblah; then begin Talbiyah.',
    category: 'ihram',
  },
  niyyah_qiran: {
    id: 'niyyah_qiran',
    title: 'Niyyah for Hajj al-Qiran',
    occasion: 'At the Miqat — combining Hajj and Umrah in one unbroken Ihram',
    arabic: 'لَبَّيْكَ اللَّهُمَّ حَجًّا وَعُمْرَةً',
    transliteration: 'Labbayk Allahumma Hajjan wa ‘Umratan',
    translation: 'Here I am, O Allah, for Hajj and ‘Umrah together.',
    howToRecite: 'Make intention in the heart and utter softly; remain in Ihram until 10th Dhul Hijjah.',
    category: 'ihram',
  },
  niyyah_ifrad: {
    id: 'niyyah_ifrad',
    title: 'Niyyah for Hajj al-Ifrad (or 8th Dhul Hijjah for Tamattu‘)',
    occasion: 'At Miqat (for Ifrad), or in Makkah on 8th Dhul Hijjah (for Tamattu‘)',
    arabic: 'لَبَّيْكَ اللَّهُمَّ حَجًّا',
    transliteration: 'Labbayk Allahumma Hajjan',
    translation: 'Here I am, O Allah, for Hajj.',
    howToRecite: 'Utter softly after wearing Ihram, then immediately recite Talbiyah.',
    category: 'ihram',
  },
  talbiyah: {
    id: 'talbiyah',
    title: 'Al-Talbiyah',
    occasion: 'Repeatedly from Miqat until Tawaf (Umrah) and from 8th Dhul Hijjah until first pebble on 10th',
    arabic:
      'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
    transliteration:
      'Labbayk Allahumma labbayk, labbayka la sharika laka labbayk. Innal-hamda wan-ni‘mata laka wal-mulk, la sharika lak.',
    translation:
      'Here I am at Your service, O Allah, here I am. Here I am, You have no partner, here I am. Truly all praise, grace, and sovereignty belong to You; You have no partner.',
    howToRecite: 'Men raise their voices clearly; women recite softly so only they or those directly beside them hear.',
    category: 'ihram',
  },
  masjid_entry: {
    id: 'masjid_entry',
    title: 'Du‘a Entering Masjid al-Haram',
    occasion: 'Stepping in with the right foot',
    arabic:
      'بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَىٰ رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    transliteration:
      'Bismillahi was-salatu was-salamu ‘ala Rasulillah. Allahumma-ftah li abwaba rahmatik.',
    translation:
      'In the name of Allah, and peace and blessings be upon the Messenger of Allah. O Allah, open for me the gates of Your mercy.',
    howToRecite: 'Step over the threshold with your right foot first.',
    category: 'general',
  },
  first_sight_kaaba: {
    id: 'first_sight_kaaba',
    title: 'Du‘a Upon First Sight of the Kaaba',
    occasion: 'Stopping briefly upon first seeing the Holy Kaaba',
    arabic:
      'اللَّهُمَّ زِدْ هَٰذَا الْبَيْتَ تَشْرِيفًا وَتَعْظِيمًا وَتَكْرِيمًا وَمَهَابَةً، وَزِدْ مَنْ شَرَّفَهُ وَكَرَّمَهُ مِمَّنْ حَجَّهُ أَوِ اعْتَمَرَهُ تَشْرِيفًا وَتَكْرِيمًا وَتَعْظِيمًا وَبِرًّا',
    transliteration:
      'Allahumma zid hadhal-bayta tashrifan wa ta‘ziman wa takriman wa mahabah, wa zid man sharrafahu wa karramahu mimman hajjahu awi‘tamarahu tashrifan wa takriman wa ta‘ziman wa birra.',
    translation:
      'O Allah, increase this House in honor, greatness, nobility, and awe; and increase those who honor and revere it among those who perform Hajj or Umrah in honor, nobility, greatness, and righteousness.',
    howToRecite: 'Pause without blocking foot traffic, raise your hands, and make heartfelt personal du‘a (reported from Umar ibn al-Khattab RA).',
    category: 'tawaf',
  },
  tawaf_start: {
    id: 'tawaf_start',
    title: 'Takbir at Hajar al-Aswad (Start of Every Circuit)',
    occasion: 'Aligned with the Black Stone (green line on Mataf floor) for circuits 1–7',
    arabic: 'بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ',
    transliteration: 'Bismillahi wallahu Akbar',
    translation: 'In the name of Allah, and Allah is the Greatest.',
    howToRecite: 'Face the Black Stone, raise your right hand toward it once (do not kiss your hand after pointing), say the phrase, and begin walking counter-clockwise.',
    category: 'tawaf',
  },
  rukn_yamani_dua: {
    id: 'rukn_yamani_dua',
    title: 'Du‘a Between Rukn al-Yamani & Hajar al-Aswad',
    occasion: 'During the 4th wall of every Tawaf circuit',
    arabic:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration:
      'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar.',
    translation:
      'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the torment of the Fire.',
    howToRecite: 'The Sunnah du‘a consistently recited by the Prophet ﷺ along the southern wall of the Kaaba.',
    category: 'tawaf',
  },
  maqam_ibrahim: {
    id: 'maqam_ibrahim',
    title: 'Verse Before Praying Behind Maqam Ibrahim',
    occasion: 'Walking toward Maqam Ibrahim after completing 7 circuits of Tawaf',
    arabic: 'وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى',
    transliteration: 'Wattakhidhu min Maqami Ibrahima musalla',
    translation: 'And take the Station of Ibrahim as a place of prayer.',
    howToRecite: 'Recite while walking behind Maqam Ibrahim, then pray 2 rak‘ahs (Surah al-Kafirun in 1st, Surah al-Ikhlas in 2nd).',
    category: 'tawaf',
  },
  zamzam_dua: {
    id: 'zamzam_dua',
    title: 'Du‘a When Drinking Zamzam Water',
    occasion: 'After the 2 rak‘ahs of Tawaf, facing the Qiblah',
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ',
    transliteration:
      'Allahumma inni as’aluka ‘ilman nafi‘an, wa rizqan wasi‘an, wa shifa’an min kulli da’.',
    translation:
      'O Allah, I ask You for beneficial knowledge, abundant provision, and healing from every illness.',
    howToRecite: 'Say Bismillah, drink to your fill in 3 breaths while facing the Qiblah, make any sincere du‘a (Ibn Abbas RA used to recite this exact du‘a).',
    category: 'tawaf',
  },
  safa_marwah_start: {
    id: 'safa_marwah_start',
    title: 'Approaching Mount Safa (Beginning Sa‘i)',
    occasion: 'Once upon ascending Safa at the start of Sa‘i',
    arabic:
      'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ ۖ فَمَنْ حَجَّ الْبَيْتَ أَوِ اعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَنْ يَطَّوَّفَ بِهِمَا ۚ وَمَنْ تَطَوَّعَ خَيْرًا فَإِنَّ اللَّهَ شَاكِرٌ عَلِيمٌ — أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ',
    transliteration:
      'Innas-Safa wal-Marwata min sha‘a’irillah, faman hajjal-bayta awi‘tamara fala junaha ‘alayhi an yattawwafa bihima, wa man tatawwa‘a khayran fa innallaha Shakirun ‘Alim. — Abda’u bima bada’Allahu bih.',
    translation:
      'Indeed, Safa and Marwah are among the symbols of Allah. So whoever makes Hajj to the House or performs Umrah, there is no blame upon him for walking between them. And whoever volunteers good, then indeed Allah is Appreciative and Knowing. — I begin with what Allah began with.',
    howToRecite: 'Recite once when approaching Safa for Lap 1 (do not repeat at Marwah or subsequent laps).',
    category: 'sai',
  },
  safa_marwah_dhikr: {
    id: 'safa_marwah_dhikr',
    title: 'Dhikr & Du‘a on Safa and Marwah',
    occasion: 'At the top of Safa and Marwah on every turn (facing the Kaaba)',
    arabic:
      'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ',
    transliteration:
      'Allahu Akbar, Allahu Akbar, Allahu Akbar. La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa ‘ala kulli shay’in qadir. La ilaha illallahu wahdah, anjaza wa‘dah, wa nasara ‘abdah, wa hazamal-ahzaba wahdah.',
    translation:
      'Allah is the Greatest (3x). There is no deity worthy of worship except Allah alone, without partner. To Him belongs sovereignty and praise, and He is over all things omnipotent. There is no deity except Allah alone; He fulfilled His promise, aided His servant, and defeated the confederates alone.',
    howToRecite: 'Face the Kaaba, raise both hands, recite this dhikr, make personal du‘a; repeat this cycle 3 times (i.e. dhikr → du‘a → dhikr → du‘a → dhikr, or dhikr-du‘a 3x) except after Lap 7 on Marwah.',
    category: 'sai',
  },
  sai_green_lights: {
    id: 'sai_green_lights',
    title: 'Du‘a Between the Green Lights in Sa‘i',
    occasion: 'While men jog briskly (and women walk) between the two green markers',
    arabic: 'رَبِّ اغْفِرْ وَارْحَمْ إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ',
    transliteration: 'Rabbighfir warham innaka Antal-A‘azzul-Akram.',
    translation: 'My Lord, forgive and have mercy, for You are the Most Mighty, the Most Generous.',
    howToRecite: 'Reported from Ibn Mas‘ud & Ibn Umar (RA); any sincere du‘a is also welcome during Sa‘i.',
    category: 'sai',
  },
  arafah_dua: {
    id: 'arafah_dua',
    title: 'Best Du‘a on the Day of Arafah',
    occasion: 'Repeatedly during Wuquf at Arafah (9th Dhul Hijjah, Dhuhr to Sunset)',
    arabic:
      'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration:
      'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, wa huwa ‘ala kulli shay’in qadir.',
    translation:
      'There is no deity worthy of worship except Allah alone, without any partner. To Him belongs all sovereignty and all praise, and He has power over all things.',
    howToRecite: 'Face the Qiblah with raised hands and complete humility. The Prophet ﷺ said: "The best supplication is the supplication on the Day of Arafah, and the best thing I and the prophets before me have said is..."',
    category: 'arafah',
  },
  jamarat_takbir: {
    id: 'jamarat_takbir',
    title: 'Takbir While Throwing Pebbles (Rami)',
    occasion: 'With each of the 7 pebbles thrown at every Jamarah (10th–13th Dhul Hijjah)',
    arabic: 'بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ',
    transliteration: 'Bismillahi, Allahu Akbar (or Allahu Akbar)',
    translation: 'In the name of Allah, Allah is the Greatest.',
    howToRecite: 'Say clearly with every single pebble thrown. On the 10th, Talbiyah stops as soon as the first pebble is thrown at Jamarah al-Aqabah.',
    category: 'jamarat',
  },
  takbir_tashriq: {
    id: 'takbir_tashriq',
    title: 'Takbirat al-Tashriq',
    occasion: '10th–13th Dhul Hijjah (Eid & Days in Mina, especially after obligatory prayers)',
    arabic:
      'اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ، لَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ',
    transliteration:
      'Allahu Akbar, Allahu Akbar, la ilaha illallahu, wallahu Akbar, Allahu Akbar, wa lillahil-hamd.',
    translation:
      'Allah is the Greatest, Allah is the Greatest; there is no deity worthy of worship except Allah. Allah is the Greatest, Allah is the Greatest, and to Allah belongs all praise.',
    howToRecite: 'Men recite aloud; women recite softly.',
    category: 'jamarat',
  },
  masjid_exit: {
    id: 'masjid_exit',
    title: 'Du‘a Exiting Masjid al-Haram (Tawaf al-Wada‘)',
    occasion: 'Stepping out with the left foot after completing Farewell Tawaf',
    arabic:
      'بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَىٰ رَسُولِ اللَّهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    transliteration:
      'Bismillahi was-salatu was-salamu ‘ala Rasulillah. Allahumma inni as’aluka min fadlik.',
    translation:
      'In the name of Allah, and peace and blessings be upon the Messenger of Allah. O Allah, I ask You from Your bounty.',
    howToRecite: 'Exit naturally facing forward with your left foot first (do NOT walk backward out of the Masjid).',
    category: 'general',
  },
};

export const MIQAT_POINTS = [
  {
    id: 'dhul-hulayfah',
    name: 'Dhul Hulayfah (Abyar Ali)',
    arabic: 'ذو الحليفة (أبيار علي)',
    forWhom: 'People of Madinah & anyone arriving via Madinah',
    distanceToMakkah: '~450 km north of Makkah (~10 km from Masjid an-Nabawi)',
    x: 235,
    y: 122,
    highlights: 'Farthest Miqat; has a large mosque with shower/Ihram facilities. Both Madinah-landing pilgrims and Haramain High-Speed Train riders enter Ihram here or just before.',
  },
  {
    id: 'al-juhfah',
    name: 'Al-Juhfah (Rabigh)',
    arabic: 'الجحفة (رابغ)',
    forWhom: 'Pilgrims arriving from North America, Europe, North Africa, Egypt, Levant',
    distanceToMakkah: '~183 km northwest of Makkah',
    x: 175,
    y: 255,
    highlights: 'Red Sea coastal corridor Miqat. Flights from the West/North flying into Jeddah cross parallel to Rabigh/Al-Juhfah before landing.',
  },
  {
    id: 'dhat-irq',
    name: 'Dhat ‘Irq',
    arabic: 'ذات عرق',
    forWhom: 'Pilgrims from Iraq, Iran, Central Asia, Northeast',
    distanceToMakkah: '~94 km northeast of Makkah',
    x: 348,
    y: 262,
    highlights: 'Northeastern mountain pass Miqat.',
  },
  {
    id: 'qarn-al-manazil',
    name: 'Qarn al-Manazil (Al-Sayl al-Kabir)',
    arabic: 'قرن المنازل (السيل الكبير)',
    forWhom: 'Pilgrims from Najd, Riyadh, GCC, East Asia (via Riyadh/Gulf)',
    distanceToMakkah: '~75 km east of Makkah',
    x: 356,
    y: 342,
    highlights: 'Eastern Miqat near Ta’if; flights from Gulf countries & parts of Asia into Jeddah cross parallel to this zone.',
  },
  {
    id: 'yalamlam',
    name: 'Yalamlam (Al-Sa‘diyyah)',
    arabic: 'يلملم (السعدية)',
    forWhom: 'Pilgrims from Yemen, South Asia (India, Pakistan, Bangladesh), Southeast Asia, East Africa',
    distanceToMakkah: '~92 km southeast/south of Makkah',
    x: 278,
    y: 432,
    highlights: 'Southern Miqat; flights coming across the Indian Ocean/Red Sea from the South cross parallel to Yalamlam prior to descending into Jeddah.',
  },
];

export const HAJJ_STEPS: HajjStep[] = [
  {
    id: 'prep-departure',
    order: 0,
    hijriDate: 'Pre-Dhul Hijjah (Before Departure)',
    arabicDayName: 'التجهيز والسفر (Departure from Home)',
    title: 'Preparation & Departing Home Country',
    location: 'Home Country → International Airport',
    visualMode: 'departure',
    ihramState: 'Out of Ihram',
    prayerRule: 'Pray 2 rak‘ahs Sunnah at home before leaving; shorten (Qasr) 4-rak‘ah prayers once travel begins.',
    summary:
      'Hajj begins with spiritual purification, resolving obligations, packing Ihram essentials, and departing with sincere intention (Ikhlas) and lawful provision.',
    actions: [
      'Renew sincere intention (Niyyah) solely for Allah — not for status, title, or tourism.',
      'Make heartfelt Tawbah (repentance), return any owed trusts, settle debts, and ask family/friends for forgiveness.',
      'Write or update your Islamic will (Wasiyyah) and ensure family dependents are provided for.',
      'Learn the rites of Hajj (Manasik) according to your chosen Hajj type (Tamattu‘, Qiran, or Ifrad).',
      'Pack Ihram garments (men: 2 white unstitched cloths + waist belt + sandals leaving ankles/instep bare; women: loose modest clothing), unscented soap/deodorant, safety pins/pouch, small pebble bag, and comfortable walking footwear.',
      'Upon boarding your flight/vehicle, recite the Travel Du‘a (Du‘a al-Safar).',
    ],
    movements: [
      {
        title: 'Packing & Ihram Access',
        postureOrMotion: 'Keep your Ihram cloths in your carry-on bag (NOT checked luggage) if landing in Jeddah, so you can change before crossing the Miqat in the air.',
        countOrDuration: 'Before airport check-in',
      },
      {
        title: 'Boarding & Departure',
        postureOrMotion: 'Sit calmly, say Bismillah, Takbir 3x, and recite Du‘a al-Safar once seated in the plane/vehicle.',
        countOrDuration: 'Upon departure',
      },
    ],
    menSpecific: [
      'Pack two clean white unstitched cloths: Izar (lower wrap) and Rida (upper drape).',
      'Bring a money/Ihram belt and sandals that expose the ankles and top bone (instep) of the foot.',
      'Note: If flying directly to Jeddah, you may wear Ihram at the departure airport or change on the aircraft before the Miqat announcement.',
    ],
    womenSpecific: [
      'No special white uniform is required—wear your regular, loose, opaque, dignified modest dress (abaya/hijab) of any non-flashy color.',
      'Pack breathable cotton socks and comfortable closed walking shoes (unlike men, women may wear stitched garments and regular shoes).',
      'If expecting menstruation near travel, consult a Muslim scholar/physician if needed—note that menstruating women STILL enter Ihram at the Miqat and perform every rite of Hajj except Tawaf until pure.',
    ],
    duaIds: ['travel_dua'],
    madhabNotes: [
      {
        topic: 'Wearing Ihram before boarding when flying to Jeddah',
        majority: 'Permitted to put on the Ihram cloth early at home/airport in regular clothes-off state, while delaying the Niyyah (verbal intention + Talbiyah) until just before the plane reaches the Miqat.',
        hanafi: 'Same: wearing the cloths is not Ihram; Ihram only begins once you make Niyyah and say Talbiyah/Tasmiyah.',
        shafii: 'Same: Niyyah + Talbiyah at or slightly before the Miqat initiates Ihram.',
      },
    ],
    commonMistakes: [
      'Packing Ihram cloths inside checked baggage when flying to Jeddah (making it impossible to change before the Miqat).',
      'Thinking that simply putting on the two white sheets puts you in Ihram—Ihram only starts with Niyyah + Talbiyah.',
      'Delaying debt settlement or leaving family without clear arrangements.',
    ],
  },
  {
    id: 'arrival-miqat',
    order: 1,
    hijriDate: 'Early Dhul Hijjah (Before 8th)',
    arabicDayName: 'الوصول والميقات (Arrival & Crossing Miqat)',
    title: 'Landing in Madinah vs. Jeddah & Entering Ihram',
    location: 'Airspace Miqat (for Jeddah) OR Dhul Hulayfah (for Madinah)',
    visualMode: 'miqat-map',
    ihramState: 'Entering Ihram',
    prayerRule: '2 rak‘ahs Sunnah of Wudu/Ihram (or after a Fard prayer) before uttering the Niyyah at the Miqat.',
    summary:
      'This is the biggest logistical & fiqh difference in international Hajj travel: Jeddah lies INSIDE the Miqat boundary, whereas Madinah lies OUTSIDE it. Toggle Madinah vs. Jeddah above to see the exact difference.',
    entryOverrides: {
      madinah: {
        headline: 'Landing in Madinah (MED): Relaxed Arrival, Madinah Visit First, Ihram Later at Dhul Hulayfah',
        miqatName: 'Dhul Hulayfah / Abyar Ali (~450 km north of Makkah)',
        details: [
          'Fly into Prince Mohammad bin Abdulaziz Airport (MED) in regular clothes — NO Ihram needed on the flight!',
          'Spend your initial days in Madinah: pray in Masjid an-Nabawi (1 prayer = 1,000 prayers), visit Al-Rawdah al-Sharifah (via Nusuk permit), offer Salam to the Prophet ﷺ, Abu Bakr (RA), and Umar (RA), and visit Masjid Quba.',
          'When departing Madinah for Makkah (by bus or Haramain High-Speed Train): perform Ghusl at your hotel, apply perfume to your body (not the Ihram cloth), and put on Ihram.',
          'Stop at Masjid Dhul Hulayfah (Abyar Ali), ~10 km south of Madinah (or just before the Miqat line on the Haramain train).',
          'Pray 2 rak‘ahs (or current obligatory prayer), face the Qiblah, make your Niyyah for Umrah (Tamattu‘) / Qiran / Ifrad, and recite Talbiyah loudly (men) or softly (women) all the way to Makkah.',
        ],
        alert: 'Advantage: You bathe, rest in a hotel, and enter Ihram calmly on land at the Prophet’s ﷺ own Miqat without rushing in an airplane aisle.',
      },
      jeddah: {
        headline: 'Landing in Jeddah (JED): CRITICAL — Must Enter Ihram IN THE AIR Before Crossing the Miqat!',
        miqatName: 'Parallel to Al-Juhfah / Qarn al-Manazil / Yalamlam / Dhat ‘Irq (in-flight)',
        details: [
          'King Abdulaziz International Airport (JED) is located INSIDE the Miqat perimeter (~75 km west of Makkah). You CANNOT wait until landing in Jeddah to enter Ihram!',
          'Perform Ghusl and apply body perfume before leaving home or at a layover airport. Wear your Ihram cloths before boarding the final leg to Jeddah (or change in the plane cabin ~45–60 min before arrival).',
          'Listen closely for the captain’s Miqat announcement (~20–30 minutes before landing). Depending on your flight direction, you cross parallel to Al-Juhfah (West/North), Qarn al-Manazil (East), Yalamlam (South), or Dhat ‘Irq (Northeast).',
          'Right when the Miqat is announced (slightly before crossing is safer than after): make your Niyyah in your seat and begin Talbiyah immediately.',
          'All Ihram prohibitions apply from that moment in the air through immigration, baggage claim, and the bus/train ride to Makkah.',
        ],
        alert: 'WARNING: Crossing the Miqat boundary by air into Jeddah without Ihram is a violation. To fix it, you must go out to a Miqat (e.g., Rabigh/Al-Juhfah or Sayl al-Kabir) before starting Umrah—otherwise a sacrificial penalty (Dam) is owed!',
      },
    },
    nusukOverrides: {
      tamattu: {
        badge: 'Hajj al-Tamattu‘',
        summary: 'Make Niyyah for ‘UMRAH ONLY at the Miqat: "Labbayk Allahumma ‘Umratan".',
        actions: [
          'At the Miqat, intend ONLY ‘Umrah ("Labbayk Allahumma ‘Umratan").',
          'After completing Umrah in Makkah, you will exit Ihram completely until 8th Dhul Hijjah.',
        ],
        hadyRequired: true,
      },
      qiran: {
        badge: 'Hajj al-Qiran',
        summary: 'Make Niyyah for BOTH Hajj & ‘Umrah at the Miqat: "Labbayk Allahumma Hajjan wa ‘Umratan".',
        actions: [
          'At the Miqat, intend BOTH Hajj and ‘Umrah together.',
          'You will remain continuously in Ihram until 10th Dhul Hijjah (cannot wear normal clothes or cut hair after your first Tawaf/Sa‘i!).',
        ],
        hadyRequired: true,
      },
      ifrad: {
        badge: 'Hajj al-Ifrad',
        summary: 'Make Niyyah for HAJJ ONLY at the Miqat: "Labbayk Allahumma Hajjan".',
        actions: [
          'At the Miqat, intend ONLY Hajj ("Labbayk Allahumma Hajjan").',
          'You remain in Ihram until 10th Dhul Hijjah. No sacrificial Hady is obligatory upon you.',
        ],
        hadyRequired: false,
      },
    },
    actions: [
      'Trim nails, remove unwanted underarm/pubic hair, and perform Ghusl (full ritual bath) prior to entering Ihram.',
      'Men apply a light non-alcoholic/natural perfume to their body (head/beard) ONLY — never onto the white Ihram cloths.',
      'Put on Ihram garments, pray 2 rak‘ahs (or a regular obligatory prayer), face the Qiblah, utter the Niyyah for your Nusuk, and begin the Talbiyah.',
      'Strictly observe all Ihram prohibitions (Mahzurat al-Ihram): no stitched/tailored garments (men), no face veil/niqab or gloves (women), no perfume, no cutting hair or nails, no hunting, no marriage contracts, no marital intimacy, and no arguing/profanity.',
    ],
    movements: [
      {
        title: 'Ihram Posture (Men)',
        postureOrMotion: 'Wrap Izar securely around waist below navel/above ankles. Drape Rida over BOTH shoulders (keep both shoulders covered until Tawaf begins!).',
        countOrDuration: 'Throughout Ihram',
      },
      {
        title: 'Ihram Posture (Women)',
        postureOrMotion: 'Wear normal loose modest clothing. Keep face uncovered (do not fasten a niqab) and hands bare (no gloves). If unrelated men pass closely, drape a loose headscarf/khimar briefly from the top of the head without tying it to the face.',
        countOrDuration: 'Throughout Ihram',
      },
    ],
    menSpecific: [
      'Cover both shoulders with the Rida at the Miqat (Idtiba‘—uncovering the right shoulder—is ONLY done later during Tawaf!).',
      'No underwear, socks, caps, or stitched shirts/trousers. An unstitched waist belt or pouch is fine.',
      'Recite Talbiyah aloud with confidence and humility.',
    ],
    womenSpecific: [
      'Do NOT wear a stitched niqab (face veil) or gloves while in Ihram.',
      'Even if menstruating or in post-natal bleeding, you MUST still perform Ghusl, enter Ihram, make Niyyah, and recite Talbiyah at the Miqat.',
      'Recite Talbiyah softly so only you or women right next to you hear.',
    ],
    duaIds: ['niyyah_tamattu', 'niyyah_qiran', 'niyyah_ifrad', 'talbiyah'],
    madhabNotes: [
      {
        topic: 'Entering Ihram slightly before the Miqat (on an airplane)',
        majority: 'Entering Ihram slightly early (e.g., 10–15 minutes before the Miqat line) on a fast-moving plane is valid and strongly recommended so you do not accidentally cross the boundary out of Ihram.',
        hanafi: 'Valid; in fact, caution dictates making Niyyah once the pilot announces ~15–20 minutes prior to the Miqat.',
        shafii: 'Valid, though entering right at the Miqat is ideal when on land (Dhul Hulayfah).',
      },
      {
        topic: 'Is Jeddah itself a Miqat for international travelers?',
        majority: 'All 4 schools agree: Jeddah is INSIDE the Miqat zone for anyone coming from outside the Miqats with the intention of Hajj/Umrah. Only residents of Jeddah enter Ihram from Jeddah.',
      },
      {
        topic: 'Praying 2 rak‘ahs before Ihram',
        majority: 'Recommended Sunnah (Hanafi, Maliki, Hanbali). Shafi‘i: Sunnah unless it follows an obligatory prayer, which suffices.',
      },
    ],
    commonMistakes: [
      'Landing in Jeddah in regular clothes assuming you can put on Ihram at Jeddah airport or hotel.',
      'Performing Idtiba‘ (baring the right shoulder) right at the Miqat or during prayers—it is ONLY for Tawaf!',
      'Using scented soap, lotion, or wet wipes after pronouncing the Niyyah.',
      'Believing a woman in menses cannot enter Ihram at the Miqat.',
    ],
  },
  {
    id: 'makkah-umrah',
    order: 2,
    hijriDate: 'Early Dhul Hijjah (Upon Reaching Makkah)',
    arabicDayName: 'القدوم والطواف والسعي (Arrival in Makkah)',
    title: 'Masjid al-Haram: Tawaf, Maqam Ibrahim, Zamzam & Sa‘i',
    location: 'Masjid al-Haram (Mataf & Mas‘a), Makkah',
    visualMode: 'tawaf-sai',
    ihramState: 'Mixed (Nusuk Dependent)',
    prayerRule: '2 rak‘ahs behind Maqam Ibrahim after Tawaf (Surah al-Kafirun & Surah al-Ikhlas).',
    summary:
      'Enter the Sacred Mosque with humility, perform 7 counter-clockwise circuits of Tawaf around the Kaaba, pray 2 rak‘ahs behind Maqam Ibrahim, drink Zamzam, and walk 7 laps of Sa‘i between Safa and Marwah.',
    nusukOverrides: {
      tamattu: {
        badge: 'Hajj al-Tamattu‘ — Full ‘Umrah',
        summary: 'You perform Umrah (Tawaf + Sa‘i), then trim/shave hair and EXIT Ihram until 8th Dhul Hijjah.',
        actions: [
          'Stop Talbiyah as soon as you reach Hajar al-Aswad to begin Tawaf.',
          'Perform 7 rounds of Tawaf (men: Idtiba‘ + Raml in rounds 1–3), 2 rak‘ahs at Maqam Ibrahim, drink Zamzam, and 7 laps of Sa‘i.',
          'Trim hair (Taqsir — recommended for men in Tamattu‘ so you can shave completely on the 10th!) or shave, then exit Ihram completely and wear regular clothes until 8th Dhul Hijjah.',
        ],
        hadyRequired: true,
      },
      qiran: {
        badge: 'Hajj al-Qiran — Tawaf al-Qudum',
        summary: 'Perform Arrival Tawaf (Tawaf al-Qudum), optionally Sa‘i now (so you don’t repeat it on the 10th), and STAY in Ihram.',
        actions: [
          'Perform 7 rounds of Tawaf al-Qudum (men: Idtiba‘ + Raml in rounds 1–3).',
          'You may perform your Hajj/Umrah Sa‘i right now after Tawaf al-Qudum (or defer it until after Tawaf al-Ifadah on 10th Dhul Hijjah).',
          'DO NOT cut hair and DO NOT remove Ihram! Stay in Ihram until 10th Dhul Hijjah.',
        ],
        hadyRequired: true,
      },
      ifrad: {
        badge: 'Hajj al-Ifrad — Tawaf al-Qudum',
        summary: 'Perform Arrival Tawaf (Tawaf al-Qudum), optionally Sa‘i now, and STAY in Ihram.',
        actions: [
          'Perform 7 rounds of Tawaf al-Qudum (men: Idtiba‘ + Raml in rounds 1–3).',
          'You may perform your Hajj Sa‘i right now after Tawaf al-Qudum (or defer until 10th Dhul Hijjah).',
          'DO NOT cut hair and DO NOT remove Ihram! Stay in Ihram until 10th Dhul Hijjah.',
        ],
        hadyRequired: false,
      },
    },
    actions: [
      'Ensure you are in a state of Wudu (ritual purity) before beginning Tawaf.',
      'Enter Masjid al-Haram with your right foot, reciting the Masjid entry du‘a.',
      'Upon first sight of the Kaaba, pause briefly to the side, raise hands, and make heartfelt du‘a.',
      'For Men: Perform Idtiba‘ (pass Rida under right armpit, over left shoulder) ONLY for this Tawaf.',
      'Begin at the green light / line aligned with Hajar al-Aswad. Face it, raise right hand and say "Bismillahi wallahu Akbar" (kiss/touch only if completely uncrowded without pushing anyone).',
      'Walk 7 complete counter-clockwise circuits around the Kaaba, keeping the Kaaba on your LEFT and walking OUTSIDE the semicircular Hatim (Hijr Ismail) wall.',
      'Men walk briskly (Raml) in rounds 1–3, and normally in rounds 4–7. Touch Rukn al-Yamani with right hand if possible (never kiss it or point from afar). Between Rukn al-Yamani and Hajar al-Aswad, recite "Rabbana atina fid-dunya hasanatan...".',
      'After 7 circuits, Men cover their right shoulder immediately! Walk behind Maqam Ibrahim (or anywhere in the mosque if crowded), recite "Wattakhidhu min Maqami Ibrahima musalla", and pray 2 short rak‘ahs.',
      'Go to Zamzam dispensers, face the Qiblah, say Bismillah, drink to your fill, and make du‘a.',
      'Proceed to Safa for Sa‘i (7 laps): Safa → Marwah is Lap 1, Marwah → Safa is Lap 2 ... ending at Marwah on Lap 7. Men jog lightly between the two green lights.',
      'Tamattu‘ ONLY: Trim hair evenly (Taqsir) and exit Ihram! Qiran & Ifrad: Stay in Ihram without cutting hair.',
    ],
    movements: [
      {
        title: 'Idtiba‘ & Raml (Men Only)',
        postureOrMotion: 'Idtiba‘ = right shoulder bare during Tawaf only. Raml = brisk confident stride with short steps and chest slightly forward during circuits 1–3.',
        countOrDuration: 'Circuits 1–3 (Raml); 1–7 (Idtiba‘)',
      },
      {
        title: 'Istilam (Greeting the Black Stone)',
        postureOrMotion: 'Align shoulder/chest with Hajar al-Aswad, turn to face it, raise right palm once toward it saying "Bismillahi wallahu Akbar", then lower hand without kissing your hand.',
        direction: 'Counter-clockwise around Kaaba',
        countOrDuration: 'Start of each of the 7 circuits (8 times total, or 7 starts)',
      },
      {
        title: 'Sa‘i Laps & Green Lights',
        postureOrMotion: 'At Safa & Marwah tops, face Kaaba and raise hands in du‘a. Between the two green neon lights in the valley floor, men jog lightly; women walk normally.',
        direction: 'Safa → Marwah (odd laps) | Marwah → Safa (even laps)',
        countOrDuration: '7 laps total (~3.15 km total)',
      },
    ],
    menSpecific: [
      'Perform Idtiba‘ during this Tawaf, then cover your right shoulder BEFORE praying the 2 rak‘ahs at Maqam Ibrahim.',
      'Perform Raml (brisk stride) in the first 3 circuits of Tawaf, and jog lightly between the two green lights during all 7 laps of Sa‘i.',
      'For Tamattu‘: Trimming hair evenly all over the head (Taqsir) is preferred over shaving now so you can shave (Halq) on 10th Dhul Hijjah.',
    ],
    womenSpecific: [
      'Do NOT perform Idtiba‘ or Raml in Tawaf, and do NOT run between the green lights in Sa‘i — walk at a normal modest pace throughout.',
      'Avoid pushing into crowds near Hajar al-Aswad or Maqam Ibrahim; point from a distance and pray the 2 rak‘ahs further back in a calm women’s/open area.',
      'If menstruating upon reaching Makkah: wait in Ihram until purity returns before doing Tawaf. (Once pure, perform Ghusl, Tawaf, and Sa‘i).',
      'For Tamattu‘: Gather your hair ends and trim ~1–2 cm (length of a fingertip). Never shave.',
    ],
    duaIds: [
      'masjid_entry',
      'first_sight_kaaba',
      'tawaf_start',
      'rukn_yamani_dua',
      'maqam_ibrahim',
      'zamzam_dua',
      'safa_marwah_start',
      'safa_marwah_dhikr',
      'sai_green_lights',
    ],
    madhabNotes: [
      {
        topic: 'Wudu during Tawaf vs. Sa‘i',
        majority: 'Shafi‘i, Maliki, Hanbali: Wudu is a condition for Tawaf to be valid. Hanafi: Wudu is Wajib (if broken, Tawaf is valid with a penalty/Dam unless repeated, so maintain Wudu!). For Sa‘i: All 4 schools agree Wudu is recommended (Sunnah) but NOT required for validity.',
      },
      {
        topic: 'How much hair to trim in Taqsir (Tamattu‘)',
        majority: 'Hanbali & Maliki: Trim evenly across the ENTIRE head. Hanafi: At least 1/4 of the head by a fingertip’s length. Shafi‘i: At least 3 strands, though trimming all around is Sunnah.',
      },
    ],
    commonMistakes: [
      'Walking inside the Hatim (Hijr Ismail) during Tawaf — that area is part of the Kaaba, so that circuit is invalid!',
      'Kissing your own hand after waving at the Black Stone, or pointing/waving toward Rukn al-Yamani (only touch Rukn al-Yamani with right hand if close; otherwise keep walking).',
      'Praying the 2 rak‘ahs at Maqam Ibrahim with the right shoulder still uncovered (Idtiba‘).',
      'Counting Safa → Marwah → Safa as 1 lap instead of 2 laps (total must be 7 one-way trips, ending at Marwah!).',
      'Men in Tamattu‘ cutting only 2–3 tiny strands on one side instead of trimming evenly over the whole head.',
    ],
  },
  {
    id: 'day-8-mina',
    order: 3,
    hijriDate: '8th Dhul Hijjah',
    arabicDayName: 'يوم التروية — منى (Yawm al-Tarwiyah)',
    title: '8th Dhul Hijjah: Re-Entering Ihram & Staying in Mina',
    location: 'Makkah Residence → Mina (Tent City, ~8 km east)',
    visualMode: 'mashair-mina',
    ihramState: 'In Ihram',
    prayerRule: 'QASR WITHOUT JAM‘: Pray Dhuhr (2), Asr (2), Maghrib (3), Isha (2) on 8th, and Fajr (2) on 9th — each at its own time!',
    summary:
      'The official start of the Hajj rites! Tamattu‘ pilgrims enter Ihram for Hajj from their Makkah accommodation, and all pilgrims travel to Mina before Dhuhr to pray five shortened prayers and spend the night.',
    nusukOverrides: {
      tamattu: {
        badge: 'Hajj al-Tamattu‘ — New Ihram for Hajj',
        summary: 'Perform Ghusl, wear Ihram at your Makkah hotel, make Niyyah for Hajj ("Labbayk Allahumma Hajjan"), and resume Talbiyah!',
        actions: [
          'In the morning of 8th Dhul Hijjah, perform Ghusl, apply perfume to your body, and wear your Ihram garments right at your Makkah hotel/residence (you do NOT go out to a Miqat or Masjid Aisha!).',
          'Make Niyyah for Hajj: "Labbayk Allahumma Hajjan", and resume reciting Talbiyah continuously.',
        ],
        hadyRequired: true,
      },
      qiran: {
        badge: 'Hajj al-Qiran — Already in Ihram',
        summary: 'You have remained in Ihram since arriving in Makkah. Simply depart for Mina reciting Talbiyah.',
        actions: [
          'Keep observing all Ihram rules as before.',
          'Proceed to Mina in the morning reciting Talbiyah and preparing spiritually for Arafah.',
        ],
        hadyRequired: true,
      },
      ifrad: {
        badge: 'Hajj al-Ifrad — Already in Ihram',
        summary: 'You have remained in Ihram since arriving in Makkah. Simply depart for Mina reciting Talbiyah.',
        actions: [
          'Keep observing all Ihram rules as before.',
          'Proceed to Mina in the morning reciting Talbiyah and preparing spiritually for Arafah.',
        ],
        hadyRequired: false,
      },
    },
    actions: [
      'Depart Makkah for Mina in the forenoon (Duha time, before Dhuhr) on 8th Dhul Hijjah.',
      'Settle into your designated Mina camp/tent and focus on Dhikr, Qur’an, Talbiyah, and preparing your heart for tomorrow’s Day of Arafah.',
      'Pray Dhuhr (2 rak‘ahs), Asr (2 rak‘ahs), Maghrib (3 rak‘ahs), and Isha (2 rak‘ahs) inside Mina, each at its normal time (shorten 4-rak‘ah prayers, do NOT combine them).',
      'Conserve energy, stay hydrated, avoid idle talk or arguing in crowded tents, and sleep in Mina overnight.',
    ],
    movements: [
      {
        title: 'Prayer Format in Mina',
        postureOrMotion: 'Shorten Dhuhr, Asr, and Isha from 4 rak‘ahs to 2 rak‘ahs (Qasr). Pray Maghrib as 3 rak‘ahs and Fajr as 2 rak‘ahs. Pray each on time without combining.',
        countOrDuration: '5 prayers (Dhuhr 8th → Fajr 9th)',
      },
      {
        title: 'Camp Etiquette & Rest',
        postureOrMotion: 'Stay within the boundaries of Mina; maintain calm, patience, and mutual kindness in shared tents.',
        countOrDuration: 'Full day & night of 8th Dhul Hijjah',
      },
    ],
    menSpecific: [
      'Tamattu‘ men: Put on Izar & Rida at your Makkah accommodation (both shoulders covered — NO Idtiba‘ here!).',
      'Recite Talbiyah aloud on the bus/train/walk to Mina and throughout the day.',
    ],
    womenSpecific: [
      'Tamattu‘ women: Perform Ghusl, wear modest clothing (no niqab or gloves), intend Hajj, and recite Talbiyah softly.',
      'Keep prayer mats, hydration, and light essentials handy in the Mina tent.',
    ],
    duaIds: ['niyyah_ifrad', 'talbiyah'],
    madhabNotes: [
      {
        topic: 'Going to Mina on 8th Dhul Hijjah',
        majority: 'Sunnah Mu’akkadah (confirmed Sunnah) across all four schools — not an obligatory pillar, so if a group’s transport goes directly to Arafah late on the 8th night, their Hajj remains completely valid.',
      },
      {
        topic: 'Shortening (Qasr) prayers in Mina for Makkah residents',
        majority: 'Hanbali & Maliki: Even Makkah residents shorten prayers in Mina, Arafah, and Muzdalifah because the Prophet ﷺ led everyone in Qasr. Hanafi & Shafi‘i: Makkah residents pray full 4 rak‘ahs unless praying behind a shortening Imam (Shafi‘i).',
      },
    ],
    commonMistakes: [
      'Tamattu‘ pilgrims going out to Masjid Aisha (Tan‘im) on the 8th to enter Ihram — you enter Ihram right from where you are staying in Makkah!',
      'Combining Dhuhr & Asr or Maghrib & Isha in Mina on the 8th (combining is ONLY at Arafah and Muzdalifah on the 9th!).',
      'Spending the entire day in useless debate or stressing over tent logistics instead of preparing for Arafah.',
    ],
  },
  {
    id: 'day-9-arafah',
    order: 4,
    hijriDate: '9th Dhul Hijjah (Daytime)',
    arabicDayName: 'يوم عرفة — الوقوف بعرفة (Yawm al-Arafah)',
    title: '9th Dhul Hijjah: Standing at Arafah (The Pinnacle of Hajj)',
    location: 'Mina → Plain of Arafah (~14 km southeast of Mina)',
    visualMode: 'arafah-wuquf',
    ihramState: 'In Ihram',
    prayerRule: 'JAM‘ TAQDIM + QASR: Pray Dhuhr (2) & Asr (2) combined at Dhuhr time! Do NOT pray Maghrib in Arafah!',
    summary:
      'The Prophet ﷺ declared: "Al-Hajj ‘Arafah" (Hajj IS Arafah). After sunrise, move to Arafah, combine and shorten Dhuhr & Asr at Dhuhr time, and spend the entire afternoon until sunset standing/sitting in earnest du‘a facing the Qiblah.',
    actions: [
      'Pray Fajr (2 rak‘ahs) in Mina on 9th Dhul Hijjah; wait until after sunrise, then proceed to Arafah reciting Talbiyah and Takbir.',
      'Ensure you are INSIDE the marked boundaries of Arafah (check signs: Wadi Uranah, where the front portion of Masjid Namirah sits, is OUTSIDE Arafah!).',
      'At Dhuhr time, listen to the Arafah sermon (Khutbah), then pray Dhuhr (2 rak‘ahs) and Asr (2 rak‘ahs) combined right away with 1 Adhan and 2 Iqamahs (no Sunnah prayers in between).',
      'Immediately turn toward the QIBLAH (Makkah) for Wuquf (standing in supplication) from Dhuhr until exact sunset.',
      'Pour your heart out in Tawbah, Istighfar, praising Allah, sending Salawat on the Prophet ﷺ, repeating "La ilaha illallahu wahdahu la sharika lah...", and making comprehensive du‘as for yourself, family, and the Ummah.',
      'Wait until the sun has COMPLETELY set before leaving Arafah. Do NOT pray Maghrib in Arafah — you will combine Maghrib and Isha in Muzdalifah!',
    ],
    movements: [
      {
        title: 'Wuquf Posture (Standing in Du‘a)',
        postureOrMotion: 'Face the Qiblah (do NOT face Jabal al-Rahmah unless it happens to align with Qiblah), raise both hands up to chest/shoulder level with palms open toward the sky. Stand when able; sit in your tent or shade whenever tired—both are completely valid.',
        direction: 'Facing Qiblah (Northwest toward Makkah)',
        countOrDuration: 'Dhuhr until Sunset (~5–6 hours)',
      },
      {
        title: 'Combining Prayers at Dhuhr',
        postureOrMotion: '1 Adhan → Iqamah → Dhuhr (2 rak‘ahs) → Iqamah → Asr (2 rak‘ahs). No Nafl/Sunnah prayers before or after.',
        countOrDuration: 'At Dhuhr entry time',
      },
    ],
    menSpecific: [
      'Keep head uncovered at all times (umbrellas or tent roofs are completely permissible and encouraged in heat!).',
      'Alternate between Talbiyah, Takbir, Qur’an, and quiet personal tears/supplication.',
    ],
    womenSpecific: [
      'Menstruating or post-natal women perform full Wuquf at Arafah — your du‘a is equally accepted! (Only the Dhuhr/Asr salah is excused; spend the entire afternoon in dhikr and du‘a).',
      'Stay shaded and hydrated inside camp while facing the Qiblah.',
    ],
    duaIds: ['arafah_dua', 'talbiyah'],
    madhabNotes: [
      {
        topic: 'Leaving Arafah before Sunset',
        majority: 'Jumhur (Hanafi, Shafi‘i, Hanbali): Staying until sunset is Wajib (obligatory); leaving before sunset without returning before dawn requires a Dam (sacrifice). Maliki: Staying for at least part of the night of the 10th is a pillar (Rukn).',
      },
      {
        topic: 'Timing of Wuquf validity (for latecomers)',
        majority: 'Anyone who stands in Arafah even for a moment between Dhuhr (Hanafi/Maliki/Shafi‘i) or Fajr (Hanbali) of the 9th until Fajr of the 10th Dhul Hijjah has achieved the pillar of Arafah.',
      },
      {
        topic: 'Combining Dhuhr & Asr outside Masjid Namirah (in tents)',
        majority: 'Shafi‘i, Maliki, Hanbali: Permitted in your tent too (just as the Prophet ﷺ combined for travelers). Hanafi: Combining is only valid behind the Imam at Masjid Namirah; in tents, Hanafis pray Dhuhr at Dhuhr time and Asr at Asr time (each 2 rak‘ahs).',
      },
    ],
    commonMistakes: [
      'Standing inside Wadi Uranah (front courtyard of Masjid Namirah) — outside Arafah’s boundary!',
      'Facing Jabal al-Rahmah instead of facing the Qiblah during Wuquf, or thinking you must climb the rocky hill in extreme heat.',
      'Leaving Arafah 15–30 minutes early before sunset to beat traffic — violates an obligation!',
      'Praying Maghrib inside Arafah instead of delaying it for Muzdalifah.',
      'Wasting the priceless golden hours before sunset packing bags, taking selfies, or sleeping.',
    ],
  },
  {
    id: 'night-9-muzdalifah',
    order: 5,
    hijriDate: 'Night of 9th → Dawn of 10th Dhul Hijjah',
    arabicDayName: 'المزدلفة — المشعر الحرام (Muzdalifah)',
    title: 'Night in Muzdalifah: Combined Maghrib/Isha, Pebbles & Fajr',
    location: 'Arafah → Muzdalifah (~9 km northwest toward Mina)',
    visualMode: 'muzdalifah',
    ihramState: 'In Ihram',
    prayerRule: 'JAM‘ TA’KHIR + QASR: Delay Maghrib and pray Maghrib (3) + Isha (2) combined upon arriving in Muzdalifah; Fajr (2) at earliest time.',
    summary:
      'After sunset on the 9th, move calmly to Muzdalifah. Combine Maghrib and Isha, sleep under the open sky, collect pebbles, pray Fajr early, and stand at Mash‘ar al-Haram in du‘a until just before sunrise.',
    actions: [
      'Depart Arafah calmly after sunset reciting Talbiyah (avoid pushing or speeding).',
      'Upon arriving in Muzdalifah (within its boundaries — NOT Wadi Muhassir!), immediately pray Maghrib (3 rak‘ahs) and Isha (2 rak‘ahs) combined with 1 Adhan and 2 Iqamahs (plus Witr after Isha; no Sunnahs between Maghrib & Isha).',
      'Sleep/rest under the open sky on your mat/sleeping bag until Fajr.',
      'Collect chickpea-sized pebbles (~0.5–1 cm): collect 7 for the 10th Dhul Hijjah (or 49/70 for all days; you may also collect later days’ pebbles in Mina). Do NOT wash them with soap.',
      'Pray Fajr at its earliest dawn time (2 rak‘ahs).',
      'Stand at Al-Mash‘ar al-Haram (anywhere in Muzdalifah facing Qiblah), raise hands, and glorify Allah (Takbir, Tahlil, Du‘a) until the sky becomes very bright just BEFORE sunrise.',
      'Depart Muzdalifah for Mina before sunrise (hurrying slightly through Wadi Muhassir if passing it on foot).',
    ],
    movements: [
      {
        title: 'Pebble Size & Collection',
        postureOrMotion: 'Pick clean pebbles roughly the size of a chickpea or hazelnut (about 0.5–1 cm — slightly larger than a lentil, smaller than a thumb tip).',
        countOrDuration: '7 pebbles for 10th (or 49/70 total)',
      },
      {
        title: 'Mash‘ar al-Haram Wuquf',
        postureOrMotion: 'After Fajr, stand facing Qiblah with raised hands making intense du‘a until bright pre-sunrise light.',
        direction: 'Facing Qiblah',
        countOrDuration: 'From Fajr until shortly before sunrise',
      },
    ],
    menSpecific: [
      'Continue Talbiyah throughout the night and morning until throwing the first pebble at Jamarah al-Aqabah.',
      'Assist elderly or family members with mats and staying together in the open-air plains.',
    ],
    womenSpecific: [
      'Women, elderly, sick, and their caretakers have a Prophetic concession to leave Muzdalifah for Mina after the second half of the night (after moonset / ~1–2 AM) to avoid the dawn bottleneck.',
      'Keep modest covering secure while sleeping outdoors.',
    ],
    duaIds: ['talbiyah', 'arafah_dua'],
    madhabNotes: [
      {
        topic: 'Minimum stay in Muzdalifah (Mabit)',
        majority: 'Shafi‘i & Hanbali: Being in Muzdalifah after midnight (even briefly) fulfills the obligation; weak/women may leave after midnight. Maliki: Staying long enough to set down luggage & pray suffices, though overnight is Sunnah. Hanafi: Being present between Subh Sadiq (Fajr) and sunrise is the Wajib period (leaving after midnight without excuse incurs Dam in Hanafi fiqh, except for women/elderly/weak due to crowding).',
      },
    ],
    commonMistakes: [
      'Thinking you MUST collect all pebbles exclusively in Muzdalifah — pebbles may also be collected in Mina.',
      'Collecting oversized stones or washing pebbles as if they were impure.',
      'Missing Fajr at earliest dawn or leaving Muzdalifah before midnight without a valid excuse.',
      'Praying Maghrib on the road before reaching Muzdalifah (unless fearing Fajr will arrive before you reach Muzdalifah!).',
    ],
  },
  {
    id: 'day-10-nahr',
    order: 6,
    hijriDate: '10th Dhul Hijjah',
    arabicDayName: 'يوم النحر — عيد الأضحى (Yawm al-Nahr)',
    title: '10th Dhul Hijjah: Rami Aqabah, Hady, Shaving & Tawaf al-Ifadah',
    location: 'Mina (Jamarat) → Makkah (Masjid al-Haram) → Mina',
    visualMode: 'day10-nahr',
    ihramState: 'Tahallul al-Awwal → Akbar',
    prayerRule: 'QASR WITHOUT JAM‘ in Mina (or full/Qasr in Makkah if behind local Imam).',
    summary:
      'The most action-packed day of Hajj (Eid al-Adha)! Four great rites take place: (1) Stone Jamarah al-Aqabah, (2) Offer Hady sacrifice, (3) Shave or trim hair (1st Release), and (4) Perform Tawaf al-Ifadah + Sa‘i (Complete Release).',
    nusukOverrides: {
      tamattu: {
        badge: 'Hajj al-Tamattu‘ — Hady & Full Sa‘i Required',
        summary: 'After Halq/Taqsir, you perform Tawaf al-Ifadah AND a full Hajj Sa‘i (since your earlier Sa‘i was for Umrah). Hady sacrifice is obligatory.',
        actions: [
          '1. Stone Jamarah al-Aqabah (7 pebbles) — stop Talbiyah at the first pebble!',
          '2. Offer Hady sacrifice (obligatory for Tamattu‘ — usually confirmed via Adahi/bank voucher).',
          '3. Shave (Halq, preferred for men) or trim hair -> Tahallul al-Awwal (regular clothes allowed!).',
          '4. Perform Tawaf al-Ifadah AND Hajj Sa‘i -> Tahallul al-Akbar (complete release!).',
        ],
        hadyRequired: true,
      },
      qiran: {
        badge: 'Hajj al-Qiran — Hady Required; Sa‘i Only If Deferred',
        summary: 'Hady sacrifice is obligatory. Perform Tawaf al-Ifadah; perform Sa‘i ONLY if you did not do it after Tawaf al-Qudum.',
        actions: [
          '1. Stone Jamarah al-Aqabah (7 pebbles) — stop Talbiyah at first pebble.',
          '2. Offer Hady sacrifice (obligatory for Qiran).',
          '3. Shave (Halq) or trim hair -> Tahallul al-Awwal (finally exiting the long Ihram since Miqat!).',
          '4. Perform Tawaf al-Ifadah (plus Sa‘i ONLY if you skipped Sa‘i on arrival).',
        ],
        hadyRequired: true,
      },
      ifrad: {
        badge: 'Hajj al-Ifrad — No Hady Required',
        summary: 'No Hady sacrifice is required! Perform Rami, Halq/Taqsir, and Tawaf al-Ifadah (plus Sa‘i only if deferred from arrival).',
        actions: [
          '1. Stone Jamarah al-Aqabah (7 pebbles) — stop Talbiyah at first pebble.',
          '2. NO Hady sacrifice is obligatory for Ifrad (though voluntary charity/sacrifice is fine).',
          '3. Shave (Halq) or trim hair -> Tahallul al-Awwal (finally wearing regular clothes!).',
          '4. Perform Tawaf al-Ifadah (plus Sa‘i ONLY if you skipped Sa‘i on arrival).',
        ],
        hadyRequired: false,
      },
    },
    actions: [
      'Step 1 — Rami al-Jamarah al-Kubra (Al-Aqabah ONLY): Walk to the largest/last Jamarah (closest to Makkah). Throw 7 pebbles one by one into the basin around the wall/pillar, saying "Bismillahi, Allahu Akbar" on each. STOP reciting Talbiyah as soon as you throw the 1st pebble! Do NOT pause for du‘a afterward.',
      'Step 2 — Hady (Sacrifice): Ensure your sacrificial animal (Tamattu‘ & Qiran) is slaughtered on 10th–13th Dhul Hijjah (via official Adahi/bank confirmation or authorized abattoir).',
      'Step 3 — Halq (Shaving) or Taqsir (Trimming): Men shave the entire head (preferred, 3x Prophetic du‘a!) or trim evenly. Women trim ~1–2 cm from hair ends. You now reach Tahallul al-Awwal (Minor Release): shower, wear normal clothes, use perfume! Everything except marital intimacy is now allowed.',
      'Step 4 — Tawaf al-Ifadah (al-Ziyarah): Travel to Masjid al-Haram in regular clothes and perform 7 circuits around the Kaaba (no Idtiba‘, no Raml!), pray 2 rak‘ahs at Maqam Ibrahim, drink Zamzam, and perform Sa‘i (required for Tamattu‘; for Qiran/Ifrad only if not done earlier).',
      'You have now achieved Tahallul al-Akbar (Complete Release): ALL Ihram restrictions are lifted!',
      'Return to Mina before nightfall to spend the night of 11th Dhul Hijjah in Mina.',
    ],
    movements: [
      {
        title: 'Throwing Technique at Jamarat',
        postureOrMotion: 'Hold pebble between thumb and index finger of right hand, raise hand, and toss cleanly into the elliptical basin so the pebble lands inside (it does not need to strike the wall/pillar directly, though aiming at the pillar so it falls into the basin is fine). Throw one at a time!',
        direction: 'At Jamarah al-Kubra (Aqabah) ONLY on the 10th',
        countOrDuration: '7 individual throws ("Allahu Akbar" each)',
      },
      {
        title: 'Tawaf al-Ifadah Posture',
        postureOrMotion: 'Performed in normal stitched clothes (after Tahallul al-Awwal). Walk normally in all 7 circuits — NO Idtiba‘ and NO Raml.',
        direction: '7 counter-clockwise circuits around Kaaba',
        countOrDuration: '7 circuits + 2 rak‘ahs',
      },
    ],
    menSpecific: [
      'Halq (shaving the entire head cleanly) is vastly superior to trimming (the Prophet ﷺ prayed "May Allah have mercy on those who shave" 3 times, vs. once for those who trim).',
      'Remember: No Idtiba‘ or Raml during Tawaf al-Ifadah.',
    ],
    womenSpecific: [
      'NEVER shave the head — gather your hair ends and trim a fingertip’s length (~1–2 cm).',
      'If menstruating: you can still complete Rami, Hady, and Taqsir on the 10th (achieving Tahallul al-Awwal!), and simply delay Tawaf al-Ifadah until purity returns before leaving Makkah.',
    ],
    duaIds: ['jamarat_takbir', 'takbir_tashriq', 'tawaf_start', 'rukn_yamani_dua'],
    madhabNotes: [
      {
        topic: 'Changing the order of the 4 rites on 10th Dhul Hijjah',
        majority: 'Shafi‘i & Hanbali: The Sunnah order is Rami → Sacrifice → Shave → Tawaf, yet changing the order (e.g., doing Tawaf before Rami, or Shaving before Sacrifice) is completely valid with NO penalty ("Do it, there is no harm"). Hanafi: Keeping the order (Rami → Sacrifice → Shave) is Wajib among the 3 Mina rites, whereas Tawaf may precede or follow; Imam Abu Yusuf & Muhammad allowed flexibility.',
      },
      {
        topic: 'Delaying Tawaf al-Ifadah to 11th or 12th Dhul Hijjah',
        majority: 'Permitted across all 4 schools to reduce extreme 10th-day crowding (Shafi‘i/Hanbali: best on 10th, valid anytime afterward; Hanafi: best within 10th–12th before sunset of 12th).',
      },
    ],
    commonMistakes: [
      'Throwing all 7 pebbles at once in one handful — counts as only ONE throw! Must throw 7 individual pebbles.',
      'Throwing shoes, umbrellas, large rocks, or shouting insults ("stoning the devil" with anger) instead of calm worship and Takbir.',
      'Stoning all 3 Jamarat on the 10th — ONLY Jamarah al-Aqabah is stoned on the 10th!',
      'Stopping for du‘a after Jamarah al-Aqabah (unlike Small & Middle on days 11–13, you walk straight away after Aqabah).',
      'Forgetting that Tawaf al-Ifadah is a PILLAR (Rukn) of Hajj — without it, Hajj is incomplete!',
    ],
  },
  {
    id: 'days-11-13-tashriq',
    order: 7,
    hijriDate: '11th, 12th (& 13th) Dhul Hijjah',
    arabicDayName: 'أيام التشريق — رمي الجمرات (Ayyam al-Tashriq)',
    title: '11th–13th Dhul Hijjah: Overnight in Mina & Stoning All 3 Jamarat',
    location: 'Mina & Jamarat Bridge',
    visualMode: 'jamarat-tashriq',
    ihramState: 'Out of Ihram',
    prayerRule: 'QASR WITHOUT JAM‘ in Mina. Recite Takbirat al-Tashriq after obligatory prayers until Asr of 13th.',
    summary:
      'Spend the nights in Mina (Mabit) and, after solar noon (Zawal) each day, stone all three Jamarat in strict order: Small (with long du‘a), Middle (with long du‘a), and Large (no du‘a). Choose early departure on 12th before sunset or stay for 13th.',
    actions: [
      'Spend the majority of the night inside Mina (Mabit) on the nights of 11th and 12th Dhul Hijjah.',
      'Wait until AFTER Zawal (solar noon / Dhuhr time) each day — do not stone in the morning!',
      '1st Pillar — Al-Jamarah al-Sughra (Small): Throw 7 pebbles one by one ("Allahu Akbar" each). Then move slightly ahead & aside out of the throwing stream, face the Qiblah, raise hands, and make a LONG heartfelt du‘a.',
      '2nd Pillar — Al-Jamarah al-Wusta (Middle): Throw 7 pebbles one by one ("Allahu Akbar" each). Move slightly aside to the left, face the Qiblah, raise hands, and make a LONG heartfelt du‘a.',
      '3rd Pillar — Al-Jamarah al-Kubra (Aqabah / Large): Throw 7 pebbles one by one ("Allahu Akbar" each), then walk away immediately — do NOT stop for du‘a here!',
      'Decision on 12th Dhul Hijjah: You may depart Mina BEFORE SUNSET on the 12th (Ta‘ajjul — total 49 pebbles: 7 + 21 + 21). If sunset catches you while still in Mina (or if you prefer the Sunnah of staying), remain overnight and stone all 3 Jamarat after Zawal on 13th Dhul Hijjah (Ta‘akhkhur — total 70 pebbles: 7 + 21 + 21 + 21).',
    ],
    movements: [
      {
        title: 'Strict Pillar Order (11th, 12th, 13th)',
        postureOrMotion: 'Always walk toward Makkah: Small (7 pebbles + Qiblah Du‘a) → Middle (7 pebbles + Qiblah Du‘a) → Large/Aqabah (7 pebbles, NO Du‘a).',
        direction: 'Mina → Makkah direction along Jamarat Bridge',
        countOrDuration: '21 pebbles per day (after Zawal)',
      },
      {
        title: 'Standing for Du‘a after Small & Middle',
        postureOrMotion: 'Step clear of falling pebbles, face the Qiblah (toward Makkah), raise both hands high with palms up, and supplicate calmly for several minutes.',
        direction: 'Facing Qiblah',
        countOrDuration: 'After 1st & 2nd Jamarah ONLY',
      },
    ],
    menSpecific: [
      'Recite Takbirat al-Tashriq aloud after Fard prayers and while walking in Mina.',
      'Keep family/elderly together safely on Jamarat Bridge levels; follow crowd-flow arrows.',
    ],
    womenSpecific: [
      'If elderly, sick, pregnant, or unable to manage heavy crowds, appointing a trustworthy representative (Wakil) to throw on your behalf is valid.',
      'Praying at Mina tents or Masjid al-Khaif is rewarded; continue Takbirat al-Tashriq softly.',
    ],
    duaIds: ['jamarat_takbir', 'takbir_tashriq'],
    madhabNotes: [
      {
        topic: 'Timing of Rami on 11th–13th Dhul Hijjah',
        majority: 'All 4 schools: The Sunnah & primary time begins AFTER Zawal (solar noon) until sunset (and extends into the night up to Fajr in Shafi‘i/Hanbali/Hanafi with slight dislike if delayed without excuse). Note: On the 12th, Hanafi allows Rami before Zawal only on 12th according to one narration if departing early, though waiting until Zawal is the solid consensus.',
      },
      {
        topic: 'Overnight stay in Mina (Mabit)',
        majority: 'Shafi‘i, Maliki, Hanbali: Staying most of the night in Mina on 11th & 12th is Wajib. Hanafi: Confirmed Sunnah (not Wajib with Dam).',
      },
    ],
    commonMistakes: [
      'Stoning in reverse order (Large → Middle → Small) — invalidates the stones thrown out of order!',
      'Stoning before Zawal (solar noon) on the 11th or 12th.',
      'Forgetting to pause and face Qiblah for long du‘as after the Small and Middle Jamarat (a neglected Sunnah!), OR stopping for du‘a after the Large Jamarah.',
      'Remaining in Mina past Maghrib on 12th Dhul Hijjah without staying to stone on the 13th.',
    ],
  },
  {
    id: 'farewell-wada',
    order: 8,
    hijriDate: 'Before Departing Makkah (12th/13th+ Dhul Hijjah)',
    arabicDayName: 'طواف الوداع والعودة (Farewell Tawaf & Return)',
    title: 'Tawaf al-Wada‘ (Farewell Tawaf) & Departure',
    location: 'Masjid al-Haram → Airport (or Onward to Madinah)',
    visualMode: 'farewell',
    ihramState: 'Out of Ihram',
    prayerRule: '2 rak‘ahs behind Maqam Ibrahim after the 7 Farewell circuits.',
    summary:
      'Your final covenant with the House of Allah before leaving Makkah: perform 7 circuits of Tawaf al-Wada‘, pray 2 rak‘ahs, drink Zamzam, and depart gratefully. Pilgrims who landed in Jeddah often travel to Madinah next.',
    entryOverrides: {
      madinah: {
        headline: 'Madinah-Arrival Route: Head Straight to Jeddah/Madinah Airport After Farewell Tawaf',
        miqatName: 'Completed Madinah stay prior to Hajj',
        details: [
          'Since you already visited Madinah before Hajj, your journey home begins directly after Tawaf al-Wada‘.',
          'Ensure all bags are packed before performing Tawaf al-Wada‘ so that Tawaf is truly your final act in Makkah.',
        ],
        alert: 'Do not linger in Makkah shopping or sightseeing after Tawaf al-Wada‘ — leave directly for your airport/departure.',
      },
      jeddah: {
        headline: 'Jeddah-Arrival Route: Travel to Madinah After Farewell Tawaf (or Depart via Jeddah)',
        miqatName: 'Post-Hajj Ziyarah to Masjid an-Nabawi',
        details: [
          'Most pilgrims who landed in Jeddah travel north to Madinah right after Tawaf al-Wada‘ to spend several days praying in Masjid an-Nabawi and visiting Al-Rawdah al-Sharifah.',
          'Note: Visiting Madinah is a blessed Sunnah act of devotion (not an obligatory pillar of Hajj, and requires NO Ihram).',
          'After your Madinah stay, fly home from Madinah (MED) or return to Jeddah (JED).',
        ],
        alert: 'Perform Tawaf al-Wada‘ right before leaving Makkah for Madinah — not after returning from Madinah unless re-entering Makkah.',
      },
    },
    actions: [
      'Pack all luggage and check out before going to Masjid al-Haram for Tawaf al-Wada‘, so it is your very last engagement in Makkah.',
      'Perform 7 counter-clockwise circuits around the Kaaba in regular clothing (NO Raml, NO Idtiba‘, NO Sa‘i afterward).',
      'Pray 2 rak‘ahs behind Maqam Ibrahim, drink Zamzam, and make heartfelt du‘a for acceptance of your Hajj (Hajj Mabrur) and safe return.',
      'Exit Masjid al-Haram facing forward with your left foot first reciting the exit du‘a (do NOT walk backward!).',
    ],
    movements: [
      {
        title: 'Farewell Tawaf',
        postureOrMotion: '7 calm walking circuits around the Kaaba in regular clothes, keeping Kaaba on the left and staying outside Hatim.',
        direction: 'Counter-clockwise (7 rounds)',
        countOrDuration: '7 circuits + 2 rak‘ahs (NO Sa‘i)',
      },
      {
        title: 'Exiting the Mosque',
        postureOrMotion: 'Walk out naturally facing forward with your left foot first. Glance back lovingly only if you wish, without walking backward.',
        countOrDuration: 'Upon final departure',
      },
    ],
    menSpecific: [
      'No Raml, no Idtiba‘, and no Sa‘i for Tawaf al-Wada‘.',
      'Keep your spiritual state humble—the sign of an accepted Hajj (Hajj Mabrur) is returning home better in character, prayer, and kindness than before.',
    ],
    womenSpecific: [
      'Menstruating or post-natal women are COMPLETELY EXEMPT from Tawaf al-Wada‘! Do not delay your flight or group; simply depart with du‘a from outside the mosque (no sacrifice/Dam is owed).',
      'Crucial Distinction: You are ONLY exempt from Tawaf al-Wada‘ — you are NEVER exempt from Tawaf al-Ifadah (the pillar of the 10th), which must be done in purity.',
    ],
    duaIds: ['tawaf_start', 'rukn_yamani_dua', 'maqam_ibrahim', 'zamzam_dua', 'masjid_exit'],
    madhabNotes: [
      {
        topic: 'Ruling of Tawaf al-Wada‘',
        majority: 'Hanafi, Shafi‘i, Hanbali: Wajib (obligatory); skipping it without excuse (other than menstruation/post-natal bleeding) incurs a Dam. Maliki: Confirmed Sunnah (highly recommended, no Dam).',
      },
    ],
    commonMistakes: [
      'Walking backward out of Masjid al-Haram thinking it shows respect — it is an innovation and safety hazard; exit normally facing forward!',
      'Performing Tawaf al-Wada‘ days early and then staying in Makkah shopping.',
      'Thinking a menstruating woman must pay a penalty (Dam) because she could not do Tawaf al-Wada‘ — she is completely excused by explicit Hadith.',
    ],
  },
];

export const CALENDAR_MATRIX = [
  {
    day: 'Pre-8th Dhul Hijjah',
    title: 'Arrival & Umrah / Qudum',
    location: 'Miqat → Makkah',
    ihram: 'Enter at Miqat (Tamattu‘ exits after Umrah; Qiran/Ifrad stay in Ihram)',
    prayers: 'Qasr while traveling; full behind Makkah Imams',
    keyRite: 'Tawaf + Sa‘i (+ Taqsir for Tamattu‘)',
  },
  {
    day: '8th Dhul Hijjah',
    title: 'Yawm al-Tarwiyah',
    location: 'Makkah → Mina',
    ihram: 'Tamattu‘ re-enters Ihram at Makkah hotel; all in Ihram',
    prayers: 'Dhuhr (2), Asr (2), Maghrib (3), Isha (2) — Qasr, NO Jam‘',
    keyRite: 'Stay & worship in Mina',
  },
  {
    day: '9th Dhul Hijjah (Day)',
    title: 'Yawm al-Arafah',
    location: 'Mina → Arafah',
    ihram: 'In Ihram (Talbiyah & Takbir)',
    prayers: 'Fajr (2) in Mina; Dhuhr (2) + Asr (2) COMBINED at Dhuhr in Arafah; NO Maghrib here!',
    keyRite: 'Wuquf facing Qiblah until sunset (Pillar of Hajj)',
  },
  {
    day: '9th Night → 10th Dawn',
    title: 'Laylat al-Muzdalifah',
    location: 'Arafah → Muzdalifah',
    ihram: 'In Ihram',
    prayers: 'Maghrib (3) + Isha (2) COMBINED upon arrival; Fajr (2) at earliest dawn',
    keyRite: 'Open-sky sleep, pebbles, Mash‘ar al-Haram du‘a',
  },
  {
    day: '10th Dhul Hijjah',
    title: 'Yawm al-Nahr (Eid)',
    location: 'Muzdalifah → Mina → Makkah → Mina',
    ihram: 'Tahallul al-Awwal after Halq/Taqsir → Tahallul al-Akbar after Tawaf',
    prayers: 'Qasr in Mina; normal/behind Imam in Makkah',
    keyRite: 'Rami Aqabah (7) → Hady → Halq/Taqsir → Tawaf al-Ifadah + Sa‘i',
  },
  {
    day: '11th–12th (13th) Dhul Hijjah',
    title: 'Ayyam al-Tashriq',
    location: 'Mina & Jamarat',
    ihram: 'Out of Ihram (regular clothes)',
    prayers: 'Qasr without Jam‘ in Mina; Takbirat al-Tashriq',
    keyRite: 'Mabit in Mina + Stone all 3 Jamarat (21/day) after Zawal',
  },
  {
    day: 'Departure',
    title: 'Farewell & Return',
    location: 'Masjid al-Haram → Airport / Madinah',
    ihram: 'Out of Ihram',
    prayers: '2 rak‘ahs behind Maqam Ibrahim',
    keyRite: 'Tawaf al-Wada‘ (7 circuits, no Sa‘i; menstruating women exempt)',
  },
];
