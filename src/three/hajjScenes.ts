import * as THREE from 'three';
import { Scene3DKey } from '../data/hajj3dScript';

export interface SceneController {
  update: (
    progress: number,
    elapsed: number,
    yawOffset: number,
    pitchOffset: number
  ) => void;
  dispose: () => void;
}

interface ScenePhotoConfig {
  imageUrl: string;
  skyTop: string;
  skyBottom: string;
  sunsetShift?: boolean;
  nightStars?: boolean;
  dustMotes?: boolean;
  pebbleThrow?: boolean;
  motion: 'dolly-in' | 'pan-right' | 'pan-left' | 'ascend' | 'glide-window' | 'serene-hold';
}

// Every scene mapped to verified high-resolution (1800px-3840px) clean real-life photography
const SCENE_PHOTO_MAP: Record<Scene3DKey, ScenePhotoConfig> = {
  'home-pack': {
    imageUrl: '/images/places/zamzam.webp',
    skyTop: '#d7e7f2',
    skyBottom: '#f2ede1',
    motion: 'serene-hold',
  },
  'plane-cabin': {
    imageUrl: '/images/places/plane-clouds.webp',
    skyTop: '#5b9cc7',
    skyBottom: '#d8ebf7',
    motion: 'glide-window',
  },
  'plane-miqat-jeddah': {
    imageUrl: '/images/places/red-sea-aerial.webp',
    skyTop: '#3e7da6',
    skyBottom: '#d6ba8e',
    dustMotes: true,
    motion: 'glide-window',
  },
  'madinah-nabawi': {
    imageUrl: '/images/places/nabawi-wide.webp',
    skyTop: '#c4dcee',
    skyBottom: '#e9e4d8',
    dustMotes: true,
    motion: 'pan-right',
  },
  'dhul-hulayfah': {
    imageUrl: '/images/places/abiar-ali.webp',
    skyTop: '#9fc3dc',
    skyBottom: '#e5dfd3',
    dustMotes: true,
    motion: 'dolly-in',
  },
  'haram-entry': {
    imageUrl: '/images/places/haram-gate.webp',
    skyTop: '#7eb2d6',
    skyBottom: '#e6e1d7',
    dustMotes: true,
    motion: 'dolly-in',
  },
  'kaaba-first-sight': {
    imageUrl: '/images/places/haram-wide.webp',
    skyTop: '#c9d7e2',
    skyBottom: '#eae4d7',
    dustMotes: true,
    motion: 'dolly-in',
  },
  'tawaf-active': {
    imageUrl: '/images/places/kaaba-mataf.webp',
    skyTop: '#dde5ec',
    skyBottom: '#efe9dc',
    dustMotes: true,
    motion: 'pan-left',
  },
  'maqam-zamzam': {
    imageUrl: '/images/places/kaaba-close.webp',
    skyTop: '#dde6ed',
    skyBottom: '#efe9dc',
    dustMotes: true,
    motion: 'dolly-in',
  },
  'sai-corridor': {
    imageUrl: '/images/places/safa-marwah.webp',
    skyTop: '#dbe7ee',
    skyBottom: '#efece3',
    dustMotes: true,
    motion: 'pan-left',
  },
  'mina-valley': {
    imageUrl: '/images/places/mina-tents.webp',
    skyTop: '#a9c6d9',
    skyBottom: '#e6dcc9',
    motion: 'pan-right',
  },
  'mina-tent-qasr': {
    imageUrl: '/images/places/mina-tents.webp',
    skyTop: '#97b5c9',
    skyBottom: '#dfd4bf',
    motion: 'dolly-in',
  },
  'arafah-arrival': {
    imageUrl: '/images/places/arafah.webp',
    skyTop: '#89bce0',
    skyBottom: '#e8d7bd',
    dustMotes: true,
    motion: 'dolly-in',
  },
  'arafah-wuquf-sunset': {
    imageUrl: '/images/places/arafah.webp',
    skyTop: '#cc7a48',
    skyBottom: '#f0b878',
    sunsetShift: true,
    dustMotes: true,
    motion: 'ascend',
  },
  'muzdalifah-night': {
    imageUrl: '/images/places/muzdalifah.webp',
    skyTop: '#242f52',
    skyBottom: '#4e5680',
    nightStars: true,
    motion: 'serene-hold',
  },
  'muzdalifah-dawn-pebbles': {
    imageUrl: '/images/places/muzdalifah.webp',
    skyTop: '#4e5d91',
    skyBottom: '#c99482',
    nightStars: true,
    motion: 'ascend',
  },
  'jamarat-aqabah': {
    imageUrl: '/images/places/jamarat-basin.webp',
    skyTop: '#bfd1db',
    skyBottom: '#e5e0d5',
    pebbleThrow: true,
    motion: 'dolly-in',
  },
  'halq-tahallul': {
    imageUrl: '/images/places/mina-tents.webp',
    skyTop: '#c9ddeb',
    skyBottom: '#ebe3d3',
    dustMotes: true,
    motion: 'pan-left',
  },
  'tawaf-ifadah': {
    imageUrl: '/images/places/kaaba-mataf.webp',
    skyTop: '#dce5ec',
    skyBottom: '#efe9dc',
    dustMotes: true,
    motion: 'pan-left',
  },
  'jamarat-sughra': {
    imageUrl: '/images/places/jamarat-bridge.webp',
    skyTop: '#90b4cc',
    skyBottom: '#dfd9cc',
    pebbleThrow: true,
    motion: 'dolly-in',
  },
  'jamarat-wusta': {
    imageUrl: '/images/places/jamarat-basin.webp',
    skyTop: '#b7cedb',
    skyBottom: '#e3dfd5',
    pebbleThrow: true,
    motion: 'pan-right',
  },
  'jamarat-kubra': {
    imageUrl: '/images/places/jamarat-basin.webp',
    skyTop: '#b7cedb',
    skyBottom: '#e3dfd5',
    pebbleThrow: true,
    motion: 'pan-left',
  },
  'tawaf-wada': {
    imageUrl: '/images/places/haram-wide.webp',
    skyTop: '#46617d',
    skyBottom: '#8295a8',
    dustMotes: true,
    motion: 'pan-left',
  },
  'haram-exit': {
    imageUrl: '/images/places/haram-gate.webp',
    skyTop: '#8db9d6',
    skyBottom: '#e8e2d3',
    dustMotes: true,
    motion: 'pan-right',
  },
};

const textureLoader = new THREE.TextureLoader();
const textureCache = new Map<string, THREE.Texture>();

function loadCachedTexture(url: string, maxAniso: number, onReady?: (tex: THREE.Texture) => void): THREE.Texture {
  const existing = textureCache.get(url);
  if (existing && (existing.image as { width?: number } | undefined)?.width) {
    onReady?.(existing);
    return existing;
  }
  const tex = textureLoader.load(url, (loaded) => {
    loaded.colorSpace = THREE.SRGBColorSpace;
    loaded.anisotropy = Math.min(8, maxAniso);
    loaded.minFilter = THREE.LinearMipmapLinearFilter;
    loaded.magFilter = THREE.LinearFilter;
    loaded.needsUpdate = true;
    onReady?.(loaded);
  });
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(url, tex);
  return tex;
}

function createSkyBackdropTexture(topHex: string, bottomHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, topHex);
  grad.addColorStop(0.55, bottomHex);
  grad.addColorStop(1, bottomHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 256);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255, 245, 214, 0.95)');
  grad.addColorStop(0.5, 'rgba(255, 232, 178, 0.45)');
  grad.addColorStop(1, 'rgba(255, 232, 178, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildHajjScene(
  sceneKey: Scene3DKey,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  maxAnisotropy = 4
): SceneController {
  while (scene.children.length > 0) {
    scene.remove(scene.children[0]);
  }

  const cfg = SCENE_PHOTO_MAP[sceneKey] || SCENE_PHOTO_MAP['kaaba-first-sight'];
  const root = new THREE.Group();
  scene.add(root);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const skyTex = track(createSkyBackdropTexture(cfg.skyTop, cfg.skyBottom));
  scene.background = skyTex;

  const hemi = new THREE.HemisphereLight(0xffffff, 0xd9cbb3, 1.0);
  root.add(hemi);

  // Curved 3D Panoramic Backdrop sized smoothly to prevent image cutoff or edge gaps
  const radius = 32;
  const arcTheta = Math.PI * 0.78;
  const baseHeight = 22;
  const cylGeo = track(
    new THREE.CylinderGeometry(
      radius,
      radius,
      baseHeight,
      64,
      1,
      true,
      Math.PI - arcTheta / 2,
      arcTheta
    )
  );
  cylGeo.scale(-1, 1, 1);

  const photoMat = track(
    new THREE.MeshBasicMaterial({
      color: cfg.sunsetShift ? new THREE.Color('#ffdbb5') : new THREE.Color('#ffffff'),
      side: THREE.FrontSide,
      transparent: true,
      opacity: 0.0, // Smooth fade-in upon mount
    })
  );

  const panoramaMesh = new THREE.Mesh(cylGeo, photoMat);
  panoramaMesh.position.set(0, 0, 0);
  root.add(panoramaMesh);

  let safeMaxYaw = 0.24;
  let safeMaxPitch = 0.08;

  const updateAspectRatio = (tex: THREE.Texture) => {
    const img = tex.image as { width?: number; height?: number } | undefined;
    if (img?.width && img?.height) {
      const aspect = img.width / img.height;
      const arcLen = radius * arcTheta;
      const idealHeight = THREE.MathUtils.clamp(arcLen / aspect, 18, 42);
      panoramaMesh.scale.y = idealHeight / baseHeight;
      // Keep camera look bounds inside the photo edges
      safeMaxYaw = 0.26;
      safeMaxPitch = aspect < 1.25 ? 0.16 : 0.09;
    }
  };

  const photoTex = loadCachedTexture(cfg.imageUrl, maxAnisotropy, updateAspectRatio);
  photoMat.map = photoTex;
  photoMat.needsUpdate = true;

  // Atmospheric golden light motes
  let motes: THREE.Points | null = null;
  if (cfg.dustMotes) {
    const count = 75;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = -6 - Math.random() * 14;
    }
    const mGeo = track(new THREE.BufferGeometry());
    mGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mMat = track(
      new THREE.PointsMaterial({
        map: track(createSoftParticleTexture()),
        size: 0.34,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    motes = new THREE.Points(mGeo, mMat);
    root.add(motes);
  }

  // Twinkling stars
  let stars: THREE.Points | null = null;
  if (cfg.nightStars) {
    const count = 200;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 44;
      pos[i * 3 + 1] = 4 + Math.random() * 12;
      pos[i * 3 + 2] = -14 - Math.random() * 14;
    }
    const sGeo = track(new THREE.BufferGeometry());
    sGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const sMat = track(
      new THREE.PointsMaterial({
        color: 0xfff8e6,
        size: 0.17,
        transparent: true,
        opacity: 0.85,
      })
    );
    stars = new THREE.Points(sGeo, sMat);
    root.add(stars);
  }

  // Pebble arc for Jamarat throwing sub-steps
  let pebbleMesh: THREE.Mesh | null = null;
  if (cfg.pebbleThrow) {
    pebbleMesh = new THREE.Mesh(
      track(new THREE.DodecahedronGeometry(0.11, 1)),
      track(new THREE.MeshStandardMaterial({ color: 0xc2b295, roughness: 0.9 }))
    );
    root.add(pebbleMesh);
  }

  // Calibrated FOV so full photo architecture fits cleanly with zero vertical cutoff
  camera.fov = 44;
  camera.updateProjectionMatrix();

  const mountTime = performance.now();

  return {
    update: (progress, elapsed, yawOffset, pitchOffset) => {
      // Smooth 400ms crossfade reveal on scene load
      const ageSec = (performance.now() - mountTime) / 1000;
      photoMat.opacity = Math.min(1, ageSec / 0.42);

      if (cfg.sunsetShift) {
        const sunColor = new THREE.Color('#fff2df').lerp(new THREE.Color('#ffad69'), progress * 0.72);
        photoMat.color.copy(sunColor);
      }

      if (motes) {
        motes.position.y = Math.sin(elapsed * 0.45) * 0.3;
        motes.position.x = Math.cos(elapsed * 0.3) * 0.22;
      }
      if (stars) {
        (stars.material as THREE.PointsMaterial).opacity = 0.65 + Math.sin(elapsed * 2.2) * 0.25;
      }

      // Gentle cinematic motion strictly inside safe bounds (no cutoff!)
      const ease = progress * progress * (3 - 2 * progress);
      const pos = new THREE.Vector3(0, 0, 2.5);
      let baseYaw = 0;
      let basePitch = 0;

      if (cfg.motion === 'dolly-in') {
        pos.z = 3.0 - ease * 3.8;
      } else if (cfg.motion === 'pan-left') {
        pos.z = 1.6 - ease * 1.4;
        baseYaw = 0.14 - ease * 0.28;
      } else if (cfg.motion === 'pan-right') {
        pos.z = 1.6 - ease * 1.4;
        baseYaw = -0.14 + ease * 0.28;
      } else if (cfg.motion === 'ascend') {
        pos.z = 1.8 - ease * 1.6;
        basePitch = -0.05 + ease * 0.1;
      } else if (cfg.motion === 'glide-window') {
        pos.z = 1.8 - ease * 1.4;
        pos.y = Math.sin(elapsed * 0.9) * 0.06;
        baseYaw = Math.sin(progress * Math.PI) * 0.06;
      } else {
        pos.z = 2.4 - ease * 1.2;
      }

      if (pebbleMesh) {
        const throwCycle = (progress * 7) % 1;
        pebbleMesh.visible = progress < 0.92;
        pebbleMesh.position.set(
          THREE.MathUtils.lerp(0.55, 0.05, throwCycle),
          THREE.MathUtils.lerp(-0.35, 0.75, throwCycle) + Math.sin(throwCycle * Math.PI) * 1.25,
          pos.z - THREE.MathUtils.lerp(1.8, 17.5, throwCycle)
        );
        pebbleMesh.rotation.x += 0.14;
        pebbleMesh.rotation.y += 0.1;
      }

      const finalYaw = THREE.MathUtils.clamp(baseYaw + yawOffset, -safeMaxYaw, safeMaxYaw);
      const finalPitch = THREE.MathUtils.clamp(basePitch + pitchOffset, -safeMaxPitch, safeMaxPitch);

      camera.position.copy(pos);
      const lookDir = new THREE.Vector3(
        Math.cos(finalPitch) * Math.sin(finalYaw),
        Math.sin(finalPitch),
        -Math.cos(finalPitch) * Math.cos(finalYaw)
      );
      camera.lookAt(pos.clone().add(lookDir));
    },
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
