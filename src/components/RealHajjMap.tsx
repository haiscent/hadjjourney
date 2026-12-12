import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Layers, Navigation, Plane, Bus, Compass } from 'lucide-react';
import { EntryCity } from '../data/hajjData';

export interface HajjGeoPlace {
  id: string;
  name: string;
  arabic: string;
  category: 'haram' | 'mashair' | 'miqat' | 'airport' | 'madinah';
  lat: number;
  lng: number;
  dayOrStage: string;
  description: string;
}

export const HAJJ_GEO_PLACES: HajjGeoPlace[] = [
  {
    id: 'kaaba',
    name: 'Masjid al-Haram & The Holy Kaaba',
    arabic: 'المسجد الحرام والكعبة المشرفة',
    category: 'haram',
    lat: 21.4225,
    lng: 39.8262,
    dayOrStage: 'Arrival, 10th Dhul Hijjah (Ifadah) & Farewell',
    description: 'Center of Tawaf (7 counter-clockwise circuits), Maqam Ibrahim, Zamzam, and Multazam.',
  },
  {
    id: 'safa-marwah',
    name: 'Al-Mas‘a (Mount Safa & Marwah)',
    arabic: 'المسعى — الصفا والمروة',
    category: 'haram',
    lat: 21.4228,
    lng: 39.8273,
    dayOrStage: 'Umrah & 10th Dhul Hijjah Sa‘i',
    description: 'Enclosed 450m corridor (~3.15 km total for 7 laps) starting at Safa and ending at Marwah.',
  },
  {
    id: 'jamarat',
    name: 'Jamarat Bridge (Sughra, Wusta, Aqabah)',
    arabic: 'جسر الجمرات (الصغرى، الوسطى، العقبة)',
    category: 'mashair',
    lat: 21.4209,
    lng: 39.8732,
    dayOrStage: '10th Dhul Hijjah (Aqabah only) & 11th–13th (All 3)',
    description: 'Multi-level bridge on the western edge of Mina where pilgrims throw 7 pebbles per pillar.',
  },
  {
    id: 'mina',
    name: 'Mina (Tent City)',
    arabic: 'منى — مدينة الخيام',
    category: 'mashair',
    lat: 21.4133,
    lng: 39.8933,
    dayOrStage: '8th Dhul Hijjah & Nights of 10th–12th/13th',
    description: 'Valley ~8 km east of Makkah where pilgrims stay in tents, pray Qasr without combining, and rest.',
  },
  {
    id: 'muzdalifah',
    name: 'Muzdalifah (Al-Mash‘ar al-Haram)',
    arabic: 'مزدلفة — المشعر الحرام',
    category: 'mashair',
    lat: 21.3917,
    lng: 39.9275,
    dayOrStage: 'Night of 9th → Fajr of 10th Dhul Hijjah',
    description: 'Open plain between Arafah & Mina: combined Maghrib/Isha, open-sky sleep, pebbles, and dawn du‘a.',
  },
  {
    id: 'namirah',
    name: 'Masjid Namirah & Wadi Uranah Boundary',
    arabic: 'مسجد نمرة ووادي عرنة',
    category: 'mashair',
    lat: 21.3531,
    lng: 39.9669,
    dayOrStage: '9th Dhul Hijjah (Dhuhr/Asr Khutbah)',
    description: 'Western edge of Arafah. Caution: the front half of Masjid Namirah lies in Wadi Uranah (outside Arafah!).',
  },
  {
    id: 'arafah',
    name: 'Plain of Arafah & Jabal al-Rahmah',
    arabic: 'صعيد عرفات وجبل الرحمة',
    category: 'mashair',
    lat: 21.3549,
    lng: 39.9841,
    dayOrStage: '9th Dhul Hijjah (Dhuhr → Sunset)',
    description: 'The pinnacle of Hajj ("Al-Hajj ‘Arafah"). Stand/sit facing Qiblah in du‘a until exact sunset.',
  },
  {
    id: 'jeddah-airport',
    name: 'Jeddah Airport (JED — King Abdulaziz Intl)',
    arabic: 'مطار الملك عبدالعزيز بجدة',
    category: 'airport',
    lat: 21.6796,
    lng: 39.1565,
    dayOrStage: 'Arrival (Jeddah Route)',
    description: 'Lies INSIDE the Miqat boundary (~75 km west of Makkah). Must enter Ihram in the air BEFORE landing!',
  },
  {
    id: 'madinah-airport',
    name: 'Madinah Airport (MED — Prince Mohammad Intl)',
    arabic: 'مطار الأمير محمد بن عبدالعزيز بالمدينة',
    category: 'airport',
    lat: 24.5534,
    lng: 39.7051,
    dayOrStage: 'Arrival (Madinah Route)',
    description: 'Lies far OUTSIDE the Miqat zone. Land in regular travel clothes — no Ihram needed on the plane.',
  },
  {
    id: 'masjid-nabawi',
    name: 'Al-Masjid an-Nabawi (Madinah)',
    arabic: 'المسجد النبوي الشريف',
    category: 'madinah',
    lat: 24.4672,
    lng: 39.6112,
    dayOrStage: 'Pre-Hajj (Madinah Route) or Post-Hajj (Jeddah Route)',
    description: 'The Prophet’s ﷺ Mosque, Al-Rawdah al-Sharifah, and Salam to the Prophet ﷺ, Abu Bakr, and Umar (RA).',
  },
  {
    id: 'miqat-dhul-hulayfah',
    name: 'Miqat Dhul Hulayfah (Abyar Ali)',
    arabic: 'ميقات ذو الحليفة (أبيار علي)',
    category: 'miqat',
    lat: 24.4142,
    lng: 39.5425,
    dayOrStage: 'Leaving Madinah for Makkah (~450 km N)',
    description: 'Miqat for Madinah arrivals & residents. Bathe, pray 2 rak‘ahs, and enter Ihram calmly on land.',
  },
  {
    id: 'miqat-juhfah',
    name: 'Miqat Al-Juhfah (Rabigh)',
    arabic: 'ميقات الجحفة (رابغ)',
    category: 'miqat',
    lat: 22.7072,
    lng: 39.1469,
    dayOrStage: 'Northwest Corridor (~183 km NW of Makkah)',
    description: 'Miqat for pilgrims coming from North America, Europe, Egypt, Levant, and North Africa.',
  },
  {
    id: 'miqat-dhat-irq',
    name: 'Miqat Dhat ‘Irq',
    arabic: 'ميقات ذات عرق',
    category: 'miqat',
    lat: 21.9333,
    lng: 40.4167,
    dayOrStage: 'Northeast Corridor (~94 km NE of Makkah)',
    description: 'Miqat for pilgrims arriving from Iraq, Iran, and Central Asia.',
  },
  {
    id: 'miqat-qarn',
    name: 'Miqat Qarn al-Manazil (Al-Sayl al-Kabir)',
    arabic: 'ميقات قرن المنازل (السيل الكبير)',
    category: 'miqat',
    lat: 21.6228,
    lng: 40.4272,
    dayOrStage: 'Eastern Corridor (~75 km E of Makkah)',
    description: 'Miqat for pilgrims coming from Riyadh, GCC, and eastern corridors.',
  },
  {
    id: 'miqat-yalamlam',
    name: 'Miqat Yalamlam (Al-Sa‘diyyah)',
    arabic: 'ميقات يلملم (السعدية)',
    category: 'miqat',
    lat: 20.525,
    lng: 39.8833,
    dayOrStage: 'Southern Corridor (~92 km S of Makkah)',
    description: 'Miqat for pilgrims coming from Yemen, South Asia, Southeast Asia, and East Africa.',
  },
];

const CATEGORY_COLORS: Record<HajjGeoPlace['category'], { bg: string; label: string }> = {
  haram: { bg: '#181A18', label: 'Masjid al-Haram' },
  mashair: { bg: '#2A6F5E', label: 'Mashair (Hajj Plains)' },
  miqat: { bg: '#B88B3A', label: 'Miqat Station' },
  airport: { bg: '#9E2A2B', label: 'Airport' },
  madinah: { bg: '#3A8774', label: 'Madinah' },
};

type ZoomPreset = 'hijaz' | 'mashair' | 'haram' | 'madinah';
type TileStyle = 'osm' | 'satellite' | 'light';

interface RealHajjMapProps {
  entryCity: EntryCity;
  onChangeEntryCity: (city: EntryCity) => void;
}

export const RealHajjMap: React.FC<RealHajjMapProps> = ({ entryCity, onChangeEntryCity }) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Record<string, L.CircleMarker>>({});

  const [selectedPlace, setSelectedPlace] = useState<HajjGeoPlace>(HAJJ_GEO_PLACES[0]);
  const [filterCat, setFilterCat] = useState<'all' | HajjGeoPlace['category']>('all');
  const [tileStyle, setTileStyle] = useState<TileStyle>('osm');
  const [zoomPreset, setZoomPreset] = useState<ZoomPreset>('mashair');

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [21.39, 39.905],
      zoom: 12,
      scrollWheelZoom: true,
    });

    mapInstanceRef.current = map;

    const routeGroup = L.layerGroup().addTo(map);
    routeLayerRef.current = routeGroup;

    // Add markers for every place
    HAJJ_GEO_PLACES.forEach((place) => {
      const color = CATEGORY_COLORS[place.category].bg;
      const marker = L.circleMarker([place.lat, place.lng], {
        radius: place.id === 'kaaba' ? 10 : 8,
        fillColor: color,
        color: '#FFFFFF',
        weight: 2.5,
        opacity: 1,
        fillOpacity: 0.95,
      }).addTo(map);

      marker.bindTooltip(`${place.name}`, { direction: 'top', offset: [0, -6] });
      marker.bindPopup(
        `<div style="min-width:210px;font-family:sans-serif">
          <div style="font-size:11px;font-weight:700;color:#B88B3A;text-transform:uppercase">${CATEGORY_COLORS[place.category].label}</div>
          <div style="font-size:14px;font-weight:800;color:#2A6F5E;margin:2px 0">${place.name}</div>
          <div style="font-size:15px;color:#181A18;direction:rtl;text-align:right;margin-bottom:4px">${place.arabic}</div>
          <div style="font-size:11px;color:#5A655F;margin-bottom:4px"><strong>Timing:</strong> ${place.dayOrStage}</div>
          <div style="font-size:12px;color:#1E2421">${place.description}</div>
          <div style="font-size:10.5px;color:#5A655F;margin-top:5px">GPS: ${place.lat.toFixed(4)}° N, ${place.lng.toFixed(4)}° E</div>
        </div>`
      );

      marker.on('click', () => {
        setSelectedPlace(place);
      });

      markersRef.current[place.id] = marker;
    });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Tile Layer when tileStyle changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const tileConfig: Record<TileStyle, { url: string; attribution: string }> = {
      osm: {
        url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        attribution: '&copy; OpenStreetMap contributors',
      },
      satellite: {
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attribution: 'Tiles &copy; Esri',
      },
      light: {
        url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
        attribution: '&copy; OpenStreetMap &copy; CARTO',
      },
    };

    const cfg = tileConfig[tileStyle];
    tileLayerRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: 18,
    }).addTo(map);
  }, [tileStyle]);

  // Update Routes & Miqat Boundary Polygon when entryCity changes
  useEffect(() => {
    const group = routeLayerRef.current;
    if (!group) return;
    group.clearLayers();

    // Miqat Perimeter Polygon (linking coastal/mountain Miqat stations around Makkah)
    const miqatBoundaryCoords: [number, number][] = [
      [24.4142, 39.5425], // Dhul Hulayfah
      [21.9333, 40.4167], // Dhat Irq
      [21.6228, 40.4272], // Qarn al-Manazil
      [20.525, 39.8833],  // Yalamlam
      [22.7072, 39.1469], // Al-Juhfah
    ];
    L.polygon(miqatBoundaryCoords, {
      color: '#B88B3A',
      weight: 2,
      dashArray: '6 6',
      fillColor: '#D4A853',
      fillOpacity: 0.06,
    })
      .bindTooltip('Approximate Miqat Perimeter (Notice Jeddah lies INSIDE!)')
      .addTo(group);

    // Mashair Pilgrimage Circuit (Makkah -> Mina -> Arafah -> Muzdalifah -> Jamarat -> Makkah)
    const mashairCoords: [number, number][] = [
      [21.4225, 39.8262], // Makkah
      [21.4133, 39.8933], // Mina (8th)
      [21.3549, 39.9841], // Arafah (9th)
      [21.3917, 39.9275], // Muzdalifah (9th night)
      [21.4209, 39.8732], // Jamarat (10th-13th)
      [21.4225, 39.8262], // Makkah (Ifadah/Wada)
    ];
    L.polyline(mashairCoords, {
      color: '#2A6F5E',
      weight: 4,
      opacity: 0.85,
    })
      .bindTooltip('Hajj Mashair Route (8th–13th Dhul Hijjah)')
      .addTo(group);

    // Entry City Route Line
    if (entryCity === 'madinah') {
      L.polyline(
        [
          [24.5534, 39.7051], // MED
          [24.4672, 39.6112], // Masjid Nabawi
          [24.4142, 39.5425], // Dhul Hulayfah Miqat
          [21.4225, 39.8262], // Makkah
        ],
        { color: '#3A8774', weight: 3.5, dashArray: '8 6' }
      )
        .bindTooltip('Madinah Entry Route: Land at MED → Visit Madinah → Ihram at Dhul Hulayfah → Makkah')
        .addTo(group);
    } else {
      L.polyline(
        [
          [22.7072, 39.1469], // Airspace parallel to Juhfah
          [21.6796, 39.1565], // Jeddah JED
          [21.4225, 39.8262], // Makkah
        ],
        { color: '#9E2A2B', weight: 3.5, dashArray: '8 6' }
      )
        .bindTooltip('Jeddah Entry Route: Enter Ihram IN AIR before Miqat → Land at JED → Makkah')
        .addTo(group);
    }
  }, [entryCity]);

  const applyZoomPreset = (preset: ZoomPreset) => {
    setZoomPreset(preset);
    const map = mapInstanceRef.current;
    if (!map) return;
    if (preset === 'hijaz') {
      map.flyTo([22.65, 39.75], 7, { duration: 0.9 });
    } else if (preset === 'mashair') {
      map.flyTo([21.39, 39.905], 12, { duration: 0.9 });
    } else if (preset === 'haram') {
      map.flyTo([21.4226, 39.8267], 16, { duration: 0.9 });
    } else if (preset === 'madinah') {
      map.flyTo([24.46, 39.61], 11, { duration: 0.9 });
    }
  };

  const focusPlace = (place: HajjGeoPlace) => {
    setSelectedPlace(place);
    const map = mapInstanceRef.current;
    if (!map) return;
    const targetZoom = place.category === 'haram' ? 16 : place.category === 'mashair' ? 13 : 11;
    map.flyTo([place.lat, place.lng], targetZoom, { duration: 0.8 });
    markersRef.current[place.id]?.openPopup();
  };

  const visiblePlaces = HAJJ_GEO_PLACES.filter((p) => filterCat === 'all' || p.category === filterCat);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="card" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold)' }}>
              Real-World Geographic GPS Map (Leaflet + Satellite / Street Layers)
            </span>
            <h2 className="font-serif-display" style={{ margin: '2px 0 0', fontSize: '1.6rem', color: 'var(--bg-emerald-deep)' }}>
              Actual Map of Makkah, Mashair, Madinah, Airports & All 5 Miqats
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`pill-btn ${entryCity === 'madinah' ? 'active' : ''}`}
              onClick={() => onChangeEntryCity('madinah')}
            >
              <Bus size={14} /> Madinah Route
            </button>
            <button
              type="button"
              className={`pill-btn ${entryCity === 'jeddah' ? 'active' : ''}`}
              onClick={() => onChangeEntryCity('jeddah')}
            >
              <Plane size={14} /> Jeddah Route
            </button>
          </div>
        </div>

        {/* Zoom & Layer Controls */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '10px', marginBottom: '12px', padding: '10px 12px', borderRadius: '12px', background: 'var(--bg-sand)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Navigation size={13} /> Zoom Region:
            </span>
            {(
              [
                ['mashair', 'Makkah & Mashair (8th–13th)'],
                ['haram', 'Masjid al-Haram Close-Up'],
                ['hijaz', 'Full Hijaz (Miqats + MED/JED)'],
                ['madinah', 'Madinah & Dhul Hulayfah'],
              ] as [ZoomPreset, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`pill-btn ${zoomPreset === id ? 'active' : ''}`}
                style={{ fontSize: '0.76rem', padding: '4px 10px' }}
                onClick={() => applyZoomPreset(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Layers size={13} /> Map Style:
            </span>
            {(
              [
                ['osm', 'Street Map'],
                ['satellite', 'Satellite'],
                ['light', 'Minimal Light'],
              ] as [TileStyle, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`pill-btn ${tileStyle === id ? 'active-gold' : ''}`}
                style={{ fontSize: '0.76rem', padding: '4px 10px' }}
                onClick={() => setTileStyle(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Map + Place Directory Split */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1.45fr) minmax(250px, 1fr)', gap: '16px', alignItems: 'stretch' }}>
          {/* Actual Leaflet Map */}
          <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)', minHeight: '470px', position: 'relative' }}>
            <div ref={mapContainerRef} style={{ width: '100%', height: '100%', minHeight: '470px' }} />
          </div>

          {/* Interactive Directory of Places */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '490px' }}>
            <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
              {(['all', 'haram', 'mashair', 'miqat', 'airport', 'madinah'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`pill-btn ${filterCat === cat ? 'active' : ''}`}
                  style={{ fontSize: '0.72rem', padding: '4px 9px' }}
                  onClick={() => setFilterCat(cat)}
                >
                  {cat === 'all' ? 'All (15)' : CATEGORY_COLORS[cat].label.split(' ')[0]}
                </button>
              ))}
            </div>

            <div style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '7px', paddingRight: '4px', flex: 1 }}>
              {visiblePlaces.map((place) => {
                const isSelected = selectedPlace.id === place.id;
                const meta = CATEGORY_COLORS[place.category];
                return (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => focusPlace(place)}
                    style={{
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderRadius: '12px',
                      border: isSelected ? '2px solid var(--bg-emerald-deep)' : '1px solid var(--border)',
                      background: isSelected ? 'var(--bg-emerald-soft)' : '#fff',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#fff', background: meta.bg, padding: '2px 7px', borderRadius: '999px' }}>
                        {meta.label}
                      </span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
                        {place.lat.toFixed(3)}°N, {place.lng.toFixed(3)}°E
                      </span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--bg-emerald-deep)', marginTop: '4px' }}>
                      {place.name}
                    </div>
                    <div className="font-arabic" style={{ fontSize: '0.96rem', color: 'var(--ink)', lineHeight: 1.5 }}>
                      {place.arabic}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{place.dayOrStage}</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Place Footer Card */}
            <div style={{ padding: '10px 12px', borderRadius: '12px', background: 'var(--gold-soft)', border: '1px solid #e6d3a5', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#785313', marginBottom: '2px' }}>
                <MapPin size={14} /> {selectedPlace.name}
              </div>
              <div>{selectedPlace.description}</div>
              <div style={{ marginTop: '4px', fontSize: '0.74rem', color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Compass size={12} /> Coordinates: {selectedPlace.lat.toFixed(4)}° N, {selectedPlace.lng.toFixed(4)}° E
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
