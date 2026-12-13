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

const SCENE_PHOTO_MAP: Record<Scene3DKey, ScenePhotoConfig> = {
  'home-pack': {
    imageUrl: '/images/places/ihram-gear.jpg',
    skyTop: '#cbe0ee',
    skyBottom: '#f0ece1',
    motion: 'serene-hold',
  },
  'plane-cabin': {
    imageUrl: '/images/places/plane-clouds.jpg',
    skyTop: '#5b9cc7',
    skyBottom: '#d8ebf7',
    motion: 'glide-window',
  },
  'plane-miqat-jeddah': {
    imageUrl: '/images/places/plane-clouds.jpg',
    skyTop: '#4c8fb8',
    skyBottom: '#e9d3a3',
    dustMotes: true,
    motion: 'glide-window',
  },
  'madinah-nabawi': {
    imageUrl: '/images/places/masjid-nabawi.jpg',
    skyTop: '#6aa4cc',
    skyBottom: '#dcebf5',
    dustMotes: true,
    motion: 'ascend',
  },
  'dhul-hulayfah': {
    imageUrl: '/images/places/dhul-hulayfah.jpg',
    skyTop: '#7eb2d6',
    skyBottom: '#e8e2d4',
    dustMotes: true,
    motion: 'dolly-in',
  },
  'haram-entry': {
    imageUrl: '/images/places/haram-gate.jpg',
    skyTop: '#77add2',
    skyBottom: '#e5e0d5',
    dustMotes: true,
    motion: 'dolly-in',
  },
  'kaaba-first-sight': {
    imageUrl: '/images/places/kaaba-close.jpg',
    skyTop: '#d7e6f0',
    skyBottom: '#efe7d6',
    dustMotes: true,
    motion: 'dolly-in',
  },
  'tawaf-active': {
    imageUrl: '/images/kaaba-hero.jpg',
    skyTop: '#e8e1d1',
    skyBottom: '#f2ede0',
    dustMotes: true,
    motion: 'pan-left',
  },
  'maqam-zamzam': {
    imageUrl: '/images/places/maqam-ibrahim.jpg',
    skyTop: '#e3dac7',
    skyBottom: '#f0e9db',
    dustMotes: true,
    motion: 'dolly-in',
  },
  'sai-corridor': {
    imageUrl: '/images/places/sai-green-lights.jpg',
    skyTop: '#cde8da',
    skyBottom: '#eef4ef',
    dustMotes: true,
    motion: 'dolly-in',
  },
  'mina-valley': {
    imageUrl: '/images/places/mina-tents.jpg',
    skyTop: '#9fc0d6',
    skyBottom: '#e4d8c3',
    motion: 'pan-right',
  },
  'mina-tent-qasr': {
    imageUrl: '/images/places/mina-tents.jpg',
    skyTop: '#90afc4',
    skyBottom: '#dfd2bc',
    motion: 'dolly-in',
  },
  'arafah-arrival': {
    imageUrl: '/images/places/arafah.jpg',
    skyTop: '#81b6db',
    skyBottom: '#e8d7bd',
    dustMotes: true,
    motion: 'dolly-in',
  },
  'arafah-wuquf-sunset': {
    imageUrl: '/images/places/arafah.jpg',
    skyTop: '#cf7d4a',
    skyBottom: '#f0b878',
    sunsetShift: true,
    dustMotes: true,
    motion: 'ascend',
  },
  'muzdalifah-night': {
    imageUrl: '/images/places/muzdalifah.jpg',
    skyTop: '#182442',
    skyBottom: '#434b73',
    nightStars: true,
    motion: 'serene-hold',
  },
  'muzdalifah-dawn-pebbles': {
    imageUrl: '/images/places/muzdalifah.jpg',
    skyTop: '#515e91',
    skyBottom: '#c99482',
    nightStars: true,
    motion: 'ascend',
  },
  'jamarat-aqabah': {
    imageUrl: '/images/places/jamarat-basin.jpg',
    skyTop: '#bfd1db',
    skyBottom: '#e5e0d5',
    pebbleThrow: true,
    motion: 'dolly-in',
  },
  'halq-tahallul': {
    imageUrl: '/images/places/madinah-umbrellas.jpg',
    skyTop: '#dae7f0',
    skyBottom: '#ece5d6',
    dustMotes: true,
    motion: 'pan-right',
  },
  'tawaf-ifadah': {
    imageUrl: '/images/places/kaaba-close.jpg',
    skyTop: '#d7e6f0',
    skyBottom: '#efe7d6',
    dustMotes: true,
    motion: 'pan-left',
  },
  'jamarat-sughra': {
    imageUrl: '/images/places/jamarat.jpg',
    skyTop: '#b7cedb',
    skyBottom: '#e3dfd5',
    pebbleThrow: true,
    motion: 'dolly-in',
  },
  'jamarat-wusta': {
    imageUrl: '/images/places/jamarat-basin.jpg',
    skyTop: '#b7cedb',
    skyBottom: '#e3dfd5',
    pebbleThrow: true,
    motion: 'pan-right',
  },
  'jamarat-kubra': {
    imageUrl: '/images/places/jamarat.jpg',
    skyTop: '#b7cedb',
    skyBottom: '#e3dfd5',
    pebbleThrow: true,
    motion: 'pan-left',
  },
  'tawaf-wada': {
    imageUrl: '/images/places/haram-night.jpg',
    skyTop: '#1b2c40',
    skyBottom: '#3e5975',
    nightStars: true,
    dustMotes: true,
    motion: 'pan-left',
  },
  'haram-exit': {
    imageUrl: '/images/places/haram-gate.jpg',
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
  if (existing) {
    onReady?.(existing);
    return existing;
  }
  const tex = textureLoader.load(url, (loaded) => {
    loaded.colorSpace = THREE.SRGBColorSpace;
    loaded.anisotropy = Math.min(8, maxAniso);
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
  grad.addColorStop(0.6, bottomHex);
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

  // Atmospheric gradient background
  const skyTex = track(createSkyBackdropTexture(cfg.skyTop, cfg.skyBottom));
  scene.background = skyTex;

  const hemi = new THREE.HemisphereLight(0xffffff, 0xd9cbb3, 1.0);
  root.add(hemi);

  // Curved 3D Panoramic Backdrop displaying the real-life high-res photograph
  const radius = 26;
  const arcTheta = Math.PI * 0.92; // Wide curved wraparound cinema screen
  const cylGeo = track(
    new THREE.CylinderGeometry(
      radius,
      radius,
      25,
      64,
      1,
      true,
      Math.PI - arcTheta / 2,
      arcTheta
    )
  );
  // Flip X inside cylinder so texture reads naturally left-to-right from center POV
  cylGeo.scale(-1, 1, 1);

  const photoMat = track(
    new THREE.MeshBasicMaterial({
      color: cfg.sunsetShift ? new THREE.Color('#ffd3a6') : new THREE.Color('#ffffff'),
      side: THREE.FrontSide,
      transparent: true,
      opacity: 0.98,
    })
  );

  const panoramaMesh = new THREE.Mesh(cylGeo, photoMat);
  panoramaMesh.position.set(0, 0.4, 0);
  root.add(panoramaMesh);

  const updateAspectRatio = (tex: THREE.Texture) => {
    const img = tex.image as { width?: number; height?: number } | undefined;
    if (img?.width && img?.height) {
      const aspect = img.width / img.height;
      const arcLen = radius * arcTheta;
      const idealHeight = THREE.MathUtils.clamp(arcLen / aspect, 18, 38);
      panoramaMesh.scale.y = idealHeight / 25;
    }
  };

  const photoTex = loadCachedTexture(cfg.imageUrl, maxAnisotropy, updateAspectRatio);
  photoMat.map = photoTex;
  photoMat.needsUpdate = true;

  // Subtle top/bottom soft horizon mist planes to feather top/bottom borders into sky
  const mistMat = track(
    new THREE.MeshBasicMaterial({
      color: cfg.skyTop,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    })
  );
  const topGlow = new THREE.Mesh(track(new THREE.PlaneGeometry(70, 10)), mistMat);
  topGlow.position.set(0, 14, -18);
  root.add(topGlow);

  // Optional atmospheric floating golden light motes (Haram, Madinah, Arafah)
  let motes: THREE.Points | null = null;
  if (cfg.dustMotes) {
    const count = 90;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = -4 - Math.random() * 14;
    }
    const mGeo = track(new THREE.BufferGeometry());
    mGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mMat = track(
      new THREE.PointsMaterial({
        map: track(createSoftParticleTexture()),
        size: 0.36,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    motes = new THREE.Points(mGeo, mMat);
    root.add(motes);
  }

  // Optional twinkling starfield (Muzdalifah night / Tawaf al-Wada dusk)
  let stars: THREE.Points | null = null;
  if (cfg.nightStars) {
    const count = 240;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 46;
      pos[i * 3 + 1] = 4 + Math.random() * 14;
      pos[i * 3 + 2] = -12 - Math.random() * 16;
    }
    const sGeo = track(new THREE.BufferGeometry());
    sGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const sMat = track(
      new THREE.PointsMaterial({
        color: 0xfff8e6,
        size: 0.18,
        transparent: true,
        opacity: 0.85,
      })
    );
    stars = new THREE.Points(sGeo, sMat);
    root.add(stars);
  }

  // Realistic stone pebble trajectory for Jamarat throwing sub-steps
  let pebbleMesh: THREE.Mesh | null = null;
  if (cfg.pebbleThrow) {
    pebbleMesh = new THREE.Mesh(
      track(new THREE.DodecahedronGeometry(0.11, 1)),
      track(new THREE.MeshStandardMaterial({ color: 0xc2b295, roughness: 0.9 }))
    );
    root.add(pebbleMesh);
  }

  // Reset camera FOV for crisp photographic perspective without distortion
  camera.fov = 52;
  camera.updateProjectionMatrix();

  return {
    update: (progress, elapsed, yawOffset, pitchOffset) => {
      // Smooth sunset warm tint progression for Arafah Wuquf
      if (cfg.sunsetShift) {
        const sunColor = new THREE.Color('#fff1dc').lerp(new THREE.Color('#ffad69'), progress * 0.78);
        photoMat.color.copy(sunColor);
      }

      if (motes) {
        motes.position.y = Math.sin(elapsed * 0.45) * 0.35;
        motes.position.x = Math.cos(elapsed * 0.3) * 0.25;
      }
      if (stars) {
        (stars.material as THREE.PointsMaterial).opacity = 0.65 + Math.sin(elapsed * 2.2) * 0.25;
      }

      // Compute smooth eye-level 3D dolly/pan motion
      const ease = progress * progress * (3 - 2 * progress);
      const pos = new THREE.Vector3(0, 0, 0);
      let baseYaw = 0;
      let basePitch = 0;

      if (cfg.motion === 'dolly-in') {
        pos.z = -ease * 4.8;
        pos.y = Math.sin(elapsed * 2.4) * 0.03;
      } else if (cfg.motion === 'pan-left') {
        pos.z = -1.2 - ease * 1.8;
        baseYaw = 0.22 - ease * 0.44;
      } else if (cfg.motion === 'pan-right') {
        pos.z = -1.2 - ease * 1.8;
        baseYaw = -0.22 + ease * 0.44;
      } else if (cfg.motion === 'ascend') {
        pos.z = -1.0 - ease * 2.2;
        basePitch = -0.06 + ease * 0.16;
      } else if (cfg.motion === 'glide-window') {
        pos.z = -1.4 - ease * 1.4;
        pos.y = Math.sin(elapsed * 1.1) * 0.08;
        baseYaw = Math.sin(progress * Math.PI) * 0.08;
      } else {
        pos.z = -0.6 - ease * 1.5;
      }

      if (pebbleMesh) {
        const throwCycle = (progress * 7) % 1;
        pebbleMesh.visible = progress < 0.92;
        pebbleMesh.position.set(
          THREE.MathUtils.lerp(0.65, 0.05, throwCycle),
          THREE.MathUtils.lerp(-0.4, 0.85, throwCycle) + Math.sin(throwCycle * Math.PI) * 1.4,
          pos.z - THREE.MathUtils.lerp(1.5, 16.0, throwCycle)
        );
        pebbleMesh.rotation.x += 0.14;
        pebbleMesh.rotation.y += 0.1;
      }

      const finalYaw = THREE.MathUtils.clamp(baseYaw + yawOffset, -0.78, 0.78);
      const finalPitch = THREE.MathUtils.clamp(basePitch + pitchOffset, -0.32, 0.32);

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
