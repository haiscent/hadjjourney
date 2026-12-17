import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  RotateCcw,
  Eye,
  Compass,
  Move,
} from 'lucide-react';
import { DUAS, EntryCity, GenderView, HajjType } from '../data/hajjData';
import { getPovCuesForStep } from '../data/hajj3dScript';
import { buildHajjScene, SceneController } from '../three/hajjScenes';

interface Hajj3DViewerProps {
  stepId: string;
  stepTitle: string;
  hijriDate: string;
  entryCity: EntryCity;
  hajjType: HajjType;
  genderView: GenderView;
  hasNextStage: boolean;
  onNextStage: () => void;
  startPlaying?: boolean;
}

export const Hajj3DViewer: React.FC<Hajj3DViewerProps> = ({
  stepId,
  stepTitle,
  hijriDate,
  entryCity,
  hajjType,
  genderView,
  hasNextStage,
  onNextStage,
  startPlaying = true,
}) => {
  const cues = useMemo(
    () => getPovCuesForStep(stepId, entryCity, hajjType, genderView),
    [stepId, entryCity, hajjType, genderView]
  );

  const [cueIndex, setCueIndex] = useState(0);
  const [playing, setPlaying] = useState(startPlaying);
  const [progress, setProgress] = useState(0); // 0..1 within current sub-step
  const [isCinema, setIsCinema] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false);
  const [webglError, setWebglError] = useState<string | null>(null);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<SceneController | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  // Refs for smooth 60fps render loop without re-initializing WebGL
  const playingRef = useRef(playing);
  const progressRef = useRef(progress);
  const cueIndexRef = useRef(cueIndex);
  const cuesRef = useRef(cues);
  const yawOffsetRef = useRef(0);
  const pitchOffsetRef = useRef(0);
  const draggingRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 });
  const elapsedRef = useRef(0);

  playingRef.current = playing;
  cueIndexRef.current = cueIndex;
  cuesRef.current = cues;

  // Reset sub-step when stage or route changes
  useEffect(() => {
    setCueIndex(0);
    setProgress(0);
    progressRef.current = 0;
    yawOffsetRef.current = 0;
    pitchOffsetRef.current = 0;
  }, [stepId, entryCity, hajjType]);

  const currentCue = cues[Math.min(cueIndex, cues.length - 1)] || cues[0];
  const currentDua = currentCue?.duaId ? DUAS[currentCue.duaId] : undefined;

  // Natural Neural Audio Player (replaces robotic browser TTS)
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
  };

  const playAudioFile = (src: string, onEnd?: () => void) => {
    stopAudio();
    const audio = new Audio(src);
    audioRef.current = audio;
    if (onEnd) {
      audio.onended = onEnd;
    }
    audio.play().catch(() => {
      // Browser autoplay restriction until user interacts
    });
  };

  const playCueNarration = (cueId: string, duaId?: string) => {
    playAudioFile(`/audio/pov/${cueId}.mp3`, () => {
      if (duaId && voiceOn) {
        playAudioFile(`/audio/duas/${duaId}.mp3`);
      }
    });
  };

  useEffect(() => {
    if (!voiceOn) {
      stopAudio();
      return;
    }
    if (currentCue) {
      playCueNarration(currentCue.id, currentCue.duaId);
    }
    return () => {
      stopAudio();
    };
  }, [voiceOn, currentCue?.id]);

  // Initialize Three.js Renderer once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch (err) {
      setWebglError(err instanceof Error ? err.message : 'WebGL is unavailable in this browser.');
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(container.clientWidth || 720, container.clientHeight || 430);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      64,
      (container.clientWidth || 720) / (container.clientHeight || 430),
      0.1,
      320
    );

    sceneRef.current = scene;
    cameraRef.current = camera;
    rendererRef.current = renderer;

    const resizeObserver = new ResizeObserver(() => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      if (w > 0 && h > 0) {
        cameraRef.current.aspect = w / h;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      elapsedRef.current += dt;

      const activeCues = cuesRef.current;
      const idx = Math.min(cueIndexRef.current, activeCues.length - 1);
      const activeCue = activeCues[idx];

      if (playingRef.current && activeCue) {
        const audioStillPlaying = !!(
          audioRef.current &&
          !audioRef.current.paused &&
          !audioRef.current.ended
        );
        const nextProg = progressRef.current + dt / activeCue.durationSec;
        if (nextProg >= 1) {
          if (audioStillPlaying) {
            progressRef.current = 0.99;
            setProgress(0.99);
          } else if (idx < activeCues.length - 1) {
            progressRef.current = 0;
            setProgress(0);
            setCueIndex(idx + 1);
          } else {
            progressRef.current = 1;
            setProgress(1);
            setPlaying(false);
          }
        } else {
          progressRef.current = nextProg;
          setProgress(nextProg);
        }
      }

      controllerRef.current?.update(
        progressRef.current,
        elapsedRef.current,
        yawOffsetRef.current,
        pitchOffsetRef.current
      );

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controllerRef.current?.dispose();
      renderer.dispose();
      sceneRef.current = null;
      cameraRef.current = null;
      rendererRef.current = null;
    };
  }, []);

  // Rebuild 3D Scene whenever sceneKey changes
  useEffect(() => {
    if (!sceneRef.current || !cameraRef.current || !currentCue) return;
    controllerRef.current?.dispose();
    const maxAniso = rendererRef.current?.capabilities.getMaxAnisotropy() || 4;
    controllerRef.current = buildHajjScene(currentCue.sceneKey, sceneRef.current, cameraRef.current, maxAniso);
    controllerRef.current.update(progressRef.current, elapsedRef.current, yawOffsetRef.current, pitchOffsetRef.current);
  }, [currentCue?.sceneKey]);

  // Pointer Drag Look-Around Handlers
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = { active: true, x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.x;
    const dy = e.clientY - draggingRef.current.y;
    draggingRef.current.x = e.clientX;
    draggingRef.current.y = e.clientY;
    yawOffsetRef.current -= dx * 0.0045;
    pitchOffsetRef.current = THREE.MathUtils.clamp(pitchOffsetRef.current - dy * 0.0035, -0.75, 0.75);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current.active = false;
    try {
      (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if not captured
    }
  };

  const handleSelectCue = (idx: number) => {
    setCueIndex(idx);
    progressRef.current = 0;
    setProgress(0);
    yawOffsetRef.current = 0;
    pitchOffsetRef.current = 0;
    setPlaying(true);
  };

  const handleResetGaze = () => {
    yawOffsetRef.current = 0;
    pitchOffsetRef.current = 0;
  };

  const wrapperStyle: React.CSSProperties = isCinema
    ? {
        position: 'fixed',
        inset: 0,
        zIndex: 9500,
        background: '#132a3a',
        display: 'flex',
        flexDirection: 'column',
      }
    : {
        borderRadius: '20px',
        overflow: 'hidden',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-md)',
        background: '#18374d',
        display: 'flex',
        flexDirection: 'column',
      };

  return (
    <div style={wrapperStyle}>
      {/* Top 3D POV Header Bar */}
      <div
        style={{
          padding: '10px 16px',
          background: 'rgba(26, 75, 107, 0.88)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.16)',
          color: '#fff',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span
            style={{
              background: 'var(--gold)',
              color: '#fff',
              fontSize: '0.72rem',
              fontWeight: 800,
              padding: '3px 9px',
              borderRadius: '999px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <Eye size={13} /> 3D HAJJI POV
          </span>
          <div>
            <div style={{ fontSize: '0.72rem', color: 'var(--gold-bright)', fontWeight: 700 }}>{hijriDate}</div>
            <div style={{ fontSize: '0.92rem', fontWeight: 700 }}>{stepTitle}</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '0.74rem', color: 'rgba(255,255,255,0.78)', display: 'inline-flex', alignItems: 'center', gap: '4px', marginRight: '4px' }}>
            <Move size={13} /> Drag scene to look around
          </span>

          <button
            type="button"
            className="pill-btn"
            style={{ padding: '4px 10px', fontSize: '0.75rem' }}
            onClick={handleResetGaze}
            title="Re-center camera view"
          >
            <Compass size={13} /> Re-Center
          </button>

          <button
            type="button"
            className={`pill-btn ${voiceOn ? 'active-gold' : ''}`}
            style={{ padding: '4px 10px', fontSize: '0.75rem' }}
            onClick={() => setVoiceOn((v) => !v)}
          >
            {voiceOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
            Voice: {voiceOn ? 'ON' : 'OFF'}
          </button>

          <button
            type="button"
            className="pill-btn"
            style={{ padding: '4px 10px', fontSize: '0.75rem' }}
            onClick={() => setIsCinema((c) => !c)}
          >
            {isCinema ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            {isCinema ? 'Exit Cinema' : 'Fullscreen'}
          </button>
        </div>
      </div>

      {/* 3D WebGL Viewport (Unobstructed Panoramic View) */}
      <div
        className={`pov-canvas-frame ${isCinema ? 'cinema' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {webglError ? (
          <div style={{ color: '#fff', padding: '28px', textAlign: 'center' }}>
            3D WebGL context unavailable ({webglError}). You can still use the 2D simulators and step-by-step guide below.
          </div>
        ) : (
          <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
        )}

        {/* Top-Left Subtle Sub-Step Pill (only minimal overlay so nothing is cut off!) */}
        {currentCue && (
          <div
            style={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              pointerEvents: 'none',
              background: 'rgba(18, 42, 60, 0.65)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              borderRadius: '10px',
              padding: '6px 12px',
              color: '#fff',
              maxWidth: 'calc(100% - 24px)',
            }}
          >
            <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--gold-bright)', textTransform: 'uppercase' }}>
              Vantage Point {cueIndex + 1} of {cues.length}
            </div>
            <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>{currentCue.title}</div>
          </div>
        )}
      </div>

      {/* Dedicated Below-Canvas Narration & Recitation Deck (Zero Scene Obstruction!) */}
      {currentCue && (
        <div
          style={{
            background: 'rgba(20, 48, 70, 0.94)',
            borderTop: '1px solid rgba(255, 255, 255, 0.16)',
            padding: '13px 16px',
            color: '#fff',
            display: 'grid',
            gridTemplateColumns: currentDua ? 'repeat(auto-fit, minmax(275px, 1fr))' : '1fr',
            gap: '12px',
            alignItems: 'start',
          }}
        >
          <div style={{ fontSize: '0.83rem', display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <div>
              <span style={{ color: 'var(--gold-bright)', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase' }}>
                What You See:{' '}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.95)' }}>{currentCue.vantageText}</span>
            </div>
            <div>
              <span style={{ color: '#9ed9f7', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase' }}>
                What You Do:{' '}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.92)' }}>{currentCue.actionText}</span>
            </div>
          </div>

          {currentDua && (
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.09)',
                borderLeft: '3px solid var(--gold-bright)',
                borderRadius: '10px',
                padding: '9px 12px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                <span style={{ fontSize: '0.73rem', fontWeight: 800, color: 'var(--gold-bright)' }}>
                  RECITE: {currentDua.title}
                </span>
                <button
                  type="button"
                  onClick={() => playAudioFile(`/audio/duas/${currentDua.id}.mp3`)}
                  style={{
                    background: 'rgba(255,255,255,0.16)',
                    border: '1px solid rgba(255,255,255,0.28)',
                    color: '#fff',
                    borderRadius: '999px',
                    padding: '4px 10px',
                    fontSize: '0.72rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  <Volume2 size={11} /> Recite Arabic
                </button>
              </div>
              <div className="font-arabic" style={{ fontSize: '1.2rem', lineHeight: 1.8, color: '#fff' }}>
                {currentDua.arabic}
              </div>
              <div style={{ fontSize: '0.77rem', color: '#cfeafc', fontStyle: 'italic' }}>
                {currentDua.transliteration}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.84)', marginTop: '2px' }}>
                “{currentDua.translation}”
              </div>
            </div>
          )}
        </div>
      )}

      {/* Playback Controls & Sub-Step Scrubber Bar */}
      <div
        style={{
          padding: '10px 16px',
          background: 'rgba(232, 244, 252, 0.92)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        {/* Accessible Scrubbing Progress Bar */}
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(progress * 100)}
          aria-label="3D POV scene playback progress"
          className="pov-scrubber"
          style={{
            background: `linear-gradient(90deg, #256b94 0%, #b68936 ${Math.round(progress * 100)}%, rgba(37, 107, 148, 0.16) ${Math.round(progress * 100)}%)`,
          }}
          onChange={(e) => {
            const ratio = Math.min(1, Math.max(0, Number(e.target.value) / 100));
            progressRef.current = ratio;
            setProgress(ratio);
          }}
        />

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          {/* Grouped Transport Buttons + Scrollable Sub-Step Strip */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', flex: '1 1 280px', minWidth: 0 }}>
            <div className="pov-transport-row">
              <button
                type="button"
                className="pill-btn active"
                style={{ padding: '5px 12px', fontSize: '0.78rem' }}
                onClick={() => {
                  if (!playing && progress >= 0.99) {
                    progressRef.current = 0;
                    setProgress(0);
                  }
                  setPlaying((p) => !p);
                }}
              >
                {playing ? <Pause size={14} /> : <Play size={14} />}
                {playing ? 'Pause' : progress >= 0.99 ? 'Replay' : 'Play POV'}
              </button>

              <button
                type="button"
                className="pill-btn"
                aria-label="Previous sub-step"
                style={{ padding: '5px 9px', fontSize: '0.78rem' }}
                onClick={() => handleSelectCue(Math.max(0, cueIndex - 1))}
                disabled={cueIndex === 0}
              >
                <ChevronLeft size={14} />
              </button>

              <button
                type="button"
                className="pill-btn"
                aria-label="Next sub-step"
                style={{ padding: '5px 9px', fontSize: '0.78rem' }}
                onClick={() => handleSelectCue(Math.min(cues.length - 1, cueIndex + 1))}
                disabled={cueIndex === cues.length - 1}
              >
                <ChevronRight size={14} />
              </button>

              <button
                type="button"
                className="pill-btn"
                aria-label="Restart stage from sub-step 1"
                style={{ padding: '5px 9px', fontSize: '0.75rem' }}
                onClick={() => handleSelectCue(0)}
                title="Restart this stage from sub-step 1"
              >
                <RotateCcw size={13} />
              </button>
            </div>

            <div className="pov-substep-strip timeline-scroll">
              {cues.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  className={`pill-btn ${idx === cueIndex ? 'active-gold' : ''}`}
                  style={{ padding: '4px 10px', fontSize: '0.75rem', flexShrink: 0 }}
                  onClick={() => handleSelectCue(idx)}
                >
                  {c.title.split(':')[0]}
                </button>
              ))}
            </div>
          </div>

          {hasNextStage && (
            <button
              type="button"
              className="pill-btn active-gold"
              style={{ padding: '5px 13px', fontSize: '0.78rem' }}
              onClick={onNextStage}
            >
              Continue to Next Hajj Stage <ChevronRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
