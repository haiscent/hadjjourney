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

function createKiswahTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Woven obsidian silk
  ctx.fillStyle = '#14171a';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(255,255,255,0.03)';
  for (let y = 0; y < 512; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Golden Hizam calligraphy belt
  const grad = ctx.createLinearGradient(0, 128, 512, 186);
  grad.addColorStop(0, '#c79739');
  grad.addColorStop(0.5, '#f2d382');
  grad.addColorStop(1, '#b6852a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 130, 512, 54);

  // Subtle dark calligraphic filigree inside belt
  ctx.strokeStyle = '#3b2909';
  ctx.lineWidth = 2;
  for (let x = 14; x < 500; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 142);
    ctx.bezierCurveTo(x + 8, 136, x + 16, 174, x + 22, 152);
    ctx.stroke();
  }

  // Lower medallions
  ctx.fillStyle = '#d8aa4c';
  for (let x = 52; x < 480; x += 128) {
    ctx.fillRect(x, 224, 52, 24);
    ctx.strokeStyle = '#5a4010';
    ctx.strokeRect(x + 4, 228, 44, 16);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMarbleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#f3efe6';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#dcd4c3';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(18, 18);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStarField(count = 650): THREE.Points {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.45;
    const r = 140;
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.cos(phi) + 10;
    pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color: 0xfff8e7, size: 1.15, transparent: true, opacity: 0.9 });
  return new THREE.Points(geo, mat);
}

function addPilgrimCrowd(
  parent: THREE.Group,
  count: number,
  placement: 'ring' | 'line' | 'scatter',
  inIhram: boolean
): { mesh: THREE.InstancedMesh; data: { angle: number; radius: number; speed: number; offset: number; x: number; z: number }[] } {
  const geo = new THREE.CylinderGeometry(0.28, 0.34, 1.55, 8);
  const mat = new THREE.MeshStandardMaterial({
    color: inIhram ? 0xfbfaf6 : 0x5c7a89,
    roughness: 0.85,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const data: { angle: number; radius: number; speed: number; offset: number; x: number; z: number }[] = [];

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 11 + Math.random() * 19;
    const speed = 0.14 + Math.random() * 0.08;
    const x = placement === 'line' ? (Math.random() - 0.5) * 9 : (Math.random() - 0.5) * 60;
    const z = placement === 'line' ? (Math.random() - 0.5) * 65 : (Math.random() - 0.5) * 60;
    data.push({ angle, radius, speed, offset: Math.random() * 6, x, z });

    dummy.position.set(
      placement === 'ring' ? Math.cos(angle) * radius : x,
      0.78,
      placement === 'ring' ? Math.sin(angle) * radius : z
    );
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);

    if (!inIhram) {
      const palette = [0x3b6078, 0x736c63, 0xe8e4dc, 0x2c4a5e, 0x8b7355];
      color.setHex(palette[i % palette.length]);
      mesh.setColorAt(i, color);
    }
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  parent.add(mesh);
  return { mesh, data };
}

function applyCameraWithLook(
  camera: THREE.PerspectiveCamera,
  pos: THREE.Vector3,
  target: THREE.Vector3,
  yawOffset: number,
  pitchOffset: number
) {
  camera.position.copy(pos);
  const dir = target.clone().sub(pos).normalize();
  const baseYaw = Math.atan2(dir.x, dir.z);
  const basePitch = Math.asin(THREE.MathUtils.clamp(dir.y, -0.95, 0.95));
  const yaw = baseYaw + yawOffset;
  const pitch = THREE.MathUtils.clamp(basePitch + pitchOffset, -1.15, 1.15);

  const lookVec = new THREE.Vector3(
    Math.cos(pitch) * Math.sin(yaw),
    Math.sin(pitch),
    Math.cos(pitch) * Math.cos(yaw)
  );
  camera.lookAt(pos.clone().add(lookVec));
}

export function buildHajjScene(
  sceneKey: Scene3DKey,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
): SceneController {
  // Clear existing objects cleanly
  while (scene.children.length > 0) {
    scene.remove(scene.children[0]);
  }

  const root = new THREE.Group();
  scene.add(root);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Default ambient + directional light
  const hemi = new THREE.HemisphereLight(0xf6fbff, 0xc7bba4, 0.95);
  root.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff3d8, 1.35);
  sun.position.set(28, 42, 22);
  root.add(sun);

  const dummy = new THREE.Object3D();

  // =========================================================================
  // 1. HOME PACKING SCENE
  // =========================================================================
  if (sceneKey === 'home-pack') {
    scene.background = new THREE.Color('#dfeaf2');
    scene.fog = new THREE.Fog('#dfeaf2', 18, 45);

    const floor = new THREE.Mesh(
      track(new THREE.PlaneGeometry(30, 30)),
      track(new THREE.MeshStandardMaterial({ color: 0xe6dfd1, roughness: 0.9 }))
    );
    floor.rotation.x = -Math.PI / 2;
    root.add(floor);

    // Table
    const table = new THREE.Mesh(
      track(new THREE.BoxGeometry(4.6, 0.14, 2.6)),
      track(new THREE.MeshStandardMaterial({ color: 0x9b7653, roughness: 0.7 }))
    );
    table.position.set(0, 0.85, -1.6);
    root.add(table);

    // Folded white Ihram sheets
    const ihram1 = new THREE.Mesh(
      track(new THREE.BoxGeometry(1.15, 0.18, 0.85)),
      track(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 }))
    );
    ihram1.position.set(-0.9, 1.02, -1.55);
    root.add(ihram1);

    const ihram2 = new THREE.Mesh(
      track(new THREE.BoxGeometry(1.1, 0.16, 0.8)),
      track(new THREE.MeshStandardMaterial({ color: 0xfbfaf5, roughness: 0.85 }))
    );
    ihram2.position.set(-0.85, 1.18, -1.55);
    root.add(ihram2);

    // Carry-on / Suitcase
    const bag = new THREE.Mesh(
      track(new THREE.BoxGeometry(1.4, 0.42, 0.95)),
      track(new THREE.MeshStandardMaterial({ color: 0x256b94, roughness: 0.5 }))
    );
    bag.position.set(0.95, 1.13, -1.5);
    root.add(bag);

    // Sandals & Pebble pouch
    const sandalMat = track(new THREE.MeshStandardMaterial({ color: 0x5c4028, roughness: 0.8 }));
    const s1 = new THREE.Mesh(track(new THREE.BoxGeometry(0.24, 0.06, 0.55)), sandalMat);
    s1.position.set(0.05, 0.96, -1.25);
    const s2 = new THREE.Mesh(track(new THREE.BoxGeometry(0.24, 0.06, 0.55)), sandalMat);
    s2.position.set(0.35, 0.96, -1.25);
    root.add(s1, s2);

    const pouch = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.16, 12, 12)),
      track(new THREE.MeshStandardMaterial({ color: 0xb68936, roughness: 0.7 }))
    );
    pouch.position.set(0.18, 1.05, -1.9);
    root.add(pouch);

    return {
      update: (progress, _elapsed, yaw, pitch) => {
        const pos = new THREE.Vector3(Math.sin(progress * Math.PI) * 0.45, 1.95, 0.35 - progress * 0.4);
        const tgt = new THREE.Vector3(0, 1.05, -1.55);
        applyCameraWithLook(camera, pos, tgt, yaw, pitch);
      },
      dispose: () => disposables.forEach((d) => d.dispose()),
    };
  }

  // =========================================================================
  // 2. AIRPLANE CABIN & IN-FLIGHT MIQAT
  // =========================================================================
  if (sceneKey === 'plane-cabin' || sceneKey === 'plane-miqat-jeddah') {
    const isMiqat = sceneKey === 'plane-miqat-jeddah';
    scene.background = new THREE.Color(isMiqat ? '#68a6cc' : '#89bee0');
    scene.fog = new THREE.Fog(isMiqat ? '#68a6cc' : '#89bee0', 40, 160);

    // Aircraft interior side wall & window frame
    const wallMat = track(new THREE.MeshStandardMaterial({ color: 0xf0f4f8, roughness: 0.6 }));
    const leftWallTop = new THREE.Mesh(track(new THREE.BoxGeometry(0.3, 1.2, 12)), wallMat);
    leftWallTop.position.set(-1.6, 2.35, 0);
    const leftWallBot = new THREE.Mesh(track(new THREE.BoxGeometry(0.3, 1.1, 12)), wallMat);
    leftWallBot.position.set(-1.6, 0.35, 0);
    const pillarFront = new THREE.Mesh(track(new THREE.BoxGeometry(0.32, 1.6, 4)), wallMat);
    pillarFront.position.set(-1.6, 1.35, -3.2);
    const pillarBack = new THREE.Mesh(track(new THREE.BoxGeometry(0.32, 1.6, 4)), wallMat);
    pillarBack.position.set(-1.6, 1.35, 2.4);
    root.add(leftWallTop, leftWallBot, pillarFront, pillarBack);

    // Seat in front
    const seat = new THREE.Mesh(
      track(new THREE.BoxGeometry(1.15, 1.25, 0.25)),
      track(new THREE.MeshStandardMaterial({ color: 0x256b94, roughness: 0.7 }))
    );
    seat.position.set(-0.6, 0.9, -1.6);
    root.add(seat);

    // Exterior clouds & Sea / Mountains below
    const sea = new THREE.Mesh(
      track(new THREE.PlaneGeometry(240, 240)),
      track(new THREE.MeshStandardMaterial({ color: isMiqat ? 0x2a7ea6 : 0x5aa0c8, roughness: 0.4 }))
    );
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(-45, -18, 0);
    root.add(sea);

    // Hijaz coastal strip
    const coast = new THREE.Mesh(
      track(new THREE.BoxGeometry(110, 4, 240)),
      track(new THREE.MeshStandardMaterial({ color: 0xd9c39b, roughness: 0.9 }))
    );
    coast.position.set(-85, -17.5, 0);
    root.add(coast);

    // Miqat glowing gold line across coast if plane-miqat-jeddah
    let miqatLine: THREE.Mesh | null = null;
    if (isMiqat) {
      miqatLine = new THREE.Mesh(
        track(new THREE.BoxGeometry(120, 0.8, 1.8)),
        track(new THREE.MeshBasicMaterial({ color: 0xe2b862 }))
      );
      miqatLine.position.set(-50, -14.5, -10);
      root.add(miqatLine);
    }

    // Fluffy cloud clusters
    const cloudGroup = new THREE.Group();
    const cloudGeo = track(new THREE.SphereGeometry(2.6, 10, 10));
    const cloudMat = track(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }));
    for (let i = 0; i < 24; i++) {
      const c = new THREE.Mesh(cloudGeo, cloudMat);
      c.scale.set(1.8, 0.6, 1.2);
      c.position.set(-14 - Math.random() * 42, -5 + Math.random() * 4, (Math.random() - 0.5) * 90);
      cloudGroup.add(c);
    }
    root.add(cloudGroup);

    return {
      update: (progress, elapsed, yaw, pitch) => {
        cloudGroup.position.z = ((elapsed * 4.5) % 45) - 10;
        if (miqatLine) {
          miqatLine.position.z = -32 + progress * 48;
        }
        const pos = new THREE.Vector3(-0.65, 1.52, -0.35);
        const tgt = new THREE.Vector3(-8, 0.7 - progress * 0.45, -1.6);
        applyCameraWithLook(camera, pos, tgt, yaw, pitch);
      },
      dispose: () => disposables.forEach((d) => d.dispose()),
    };
  }

  // =========================================================================
  // 3. MADINAH (MASJID AN-NABAWI) & DHUL HULAYFAH MIQAT
  // =========================================================================
  if (sceneKey === 'madinah-nabawi' || sceneKey === 'dhul-hulayfah') {
    const isNabawi = sceneKey === 'madinah-nabawi';
    scene.background = new THREE.Color('#cce6f7');
    scene.fog = new THREE.Fog('#cce6f7', 35, 130);

    const marbleTex = track(createMarbleTexture());
    const floor = new THREE.Mesh(
      track(new THREE.PlaneGeometry(140, 140)),
      track(new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.55 }))
    );
    floor.rotation.x = -Math.PI / 2;
    root.add(floor);

    // Mosque facade
    const wallMat = track(new THREE.MeshStandardMaterial({ color: 0xf4eee0, roughness: 0.75 }));
    const mosque = new THREE.Mesh(track(new THREE.BoxGeometry(46, 11, 20)), wallMat);
    mosque.position.set(0, 5.5, -24);
    root.add(mosque);

    // Green Dome (Masjid Nabawi) or White Miqat Dome
    const dome = new THREE.Mesh(
      track(new THREE.SphereGeometry(5.2, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2)),
      track(new THREE.MeshStandardMaterial({ color: isNabawi ? 0x1e6b43 : 0xfbf8f1, roughness: 0.4 }))
    );
    dome.position.set(0, 11, -22);
    root.add(dome);

    // Minarets
    const minaretMat = track(new THREE.MeshStandardMaterial({ color: 0xf2e9d6, roughness: 0.6 }));
    [-20, 20].forEach((mx) => {
      const m = new THREE.Mesh(track(new THREE.CylinderGeometry(1.1, 1.4, 24, 12)), minaretMat);
      m.position.set(mx, 12, -18);
      root.add(m);
    });

    // Shading Umbrellas (Nabawi) or Palm Trees (Dhul Hulayfah)
    for (let x = -16; x <= 16; x += 8) {
      for (let z = -8; z <= 6; z += 7) {
        if (isNabawi) {
          const pole = new THREE.Mesh(
            track(new THREE.CylinderGeometry(0.18, 0.22, 6.5, 8)),
            track(new THREE.MeshStandardMaterial({ color: 0xd8c39b }))
          );
          pole.position.set(x, 3.25, z);
          const canopy = new THREE.Mesh(
            track(new THREE.ConeGeometry(3.4, 0.8, 4)),
            track(new THREE.MeshStandardMaterial({ color: 0xfcfaf2, side: THREE.DoubleSide }))
          );
          canopy.position.set(x, 6.4, z);
          canopy.rotation.y = Math.PI / 4;
          root.add(pole, canopy);
        } else if (Math.abs(x) >= 8) {
          const trunk = new THREE.Mesh(
            track(new THREE.CylinderGeometry(0.2, 0.3, 6, 6)),
            track(new THREE.MeshStandardMaterial({ color: 0x7c5c3e }))
          );
          trunk.position.set(x, 3, z);
          const leaves = new THREE.Mesh(
            track(new THREE.ConeGeometry(2.4, 2.2, 7)),
            track(new THREE.MeshStandardMaterial({ color: 0x3b7a57 }))
          );
          leaves.position.set(x, 6.5, z);
          root.add(trunk, leaves);
        }
      }
    }

    const crowd = addPilgrimCrowd(root, 40, 'scatter', !isNabawi);

    return {
      update: (progress, elapsed, yaw, pitch) => {
        const bob = Math.sin(elapsed * 4.5) * 0.04;
        const pos = new THREE.Vector3(0, 1.7 + bob, 16 - progress * 14);
        const tgt = new THREE.Vector3(0, 4.5, -22);
        applyCameraWithLook(camera, pos, tgt, yaw, pitch);
        crowd.mesh.position.z = Math.sin(elapsed * 0.4) * 0.5;
      },
      dispose: () => disposables.forEach((d) => d.dispose()),
    };
  }

  // =========================================================================
  // 4. MASJID AL-HARAM & KAABA SCENES (Entry, Sight, Tawaf, Maqam, Ifadah, Wada, Exit)
  // =========================================================================
  if (
    sceneKey === 'haram-entry' ||
    sceneKey === 'kaaba-first-sight' ||
    sceneKey === 'tawaf-active' ||
    sceneKey === 'maqam-zamzam' ||
    sceneKey === 'tawaf-ifadah' ||
    sceneKey === 'tawaf-wada' ||
    sceneKey === 'haram-exit'
  ) {
    const isDusk = sceneKey === 'tawaf-wada' || sceneKey === 'haram-exit';
    scene.background = new THREE.Color(isDusk ? '#3c688c' : '#bfe0f5');
    scene.fog = new THREE.Fog(isDusk ? '#3c688c' : '#bfe0f5', 45, 145);
    if (isDusk) {
      sun.color.setHex(0xffcb80);
      sun.intensity = 1.0;
    }

    const marbleTex = track(createMarbleTexture());
    const mataf = new THREE.Mesh(
      track(new THREE.CircleGeometry(65, 64)),
      track(new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.45 }))
    );
    mataf.rotation.x = -Math.PI / 2;
    root.add(mataf);

    // KAABA
    const kiswahTex = track(createKiswahTexture());
    const kaaba = new THREE.Mesh(
      track(new THREE.BoxGeometry(10, 13, 10)),
      track(new THREE.MeshStandardMaterial({ map: kiswahTex, roughness: 0.72 }))
    );
    kaaba.position.set(0, 6.5, 0);
    root.add(kaaba);

    // Kaaba roof cap
    const roof = new THREE.Mesh(
      track(new THREE.BoxGeometry(10.1, 0.25, 10.1)),
      track(new THREE.MeshStandardMaterial({ color: 0xe6dcc5, roughness: 0.8 }))
    );
    roof.position.set(0, 13.05, 0);
    root.add(roof);

    // Golden Kaaba Door (Bab al-Ka'bah on +X wall)
    const door = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.15, 3.6, 2.0)),
      track(new THREE.MeshStandardMaterial({ color: 0xe2b862, metalness: 0.55, roughness: 0.3 }))
    );
    door.position.set(5.05, 3.6, 1.2);
    root.add(door);

    // Hajar al-Aswad (Corner +X, +Z) + Green Start Line
    const blackStone = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.45, 14, 14)),
      track(new THREE.MeshStandardMaterial({ color: 0x202226, metalness: 0.4, roughness: 0.3 }))
    );
    blackStone.position.set(5.1, 1.8, 5.1);
    const stoneFrame = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.55, 0.12, 8, 20)),
      track(new THREE.MeshStandardMaterial({ color: 0xdbe3e8, metalness: 0.7, roughness: 0.2 }))
    );
    stoneFrame.position.set(5.1, 1.8, 5.1);
    stoneFrame.rotation.y = Math.PI / 4;
    root.add(blackStone, stoneFrame);

    const greenLine = new THREE.Mesh(
      track(new THREE.BoxGeometry(28, 0.05, 0.45)),
      track(new THREE.MeshBasicMaterial({ color: 0x16a36a }))
    );
    greenLine.position.set(16, 0.04, 16);
    greenLine.rotation.y = -Math.PI / 4;
    root.add(greenLine);

    // Hatim (Hijr Ismail) semicircular marble wall on -Z side
    const hatim = new THREE.Mesh(
      track(new THREE.TorusGeometry(5.6, 0.45, 10, 32, Math.PI)),
      track(new THREE.MeshStandardMaterial({ color: 0xede6d5, roughness: 0.5 }))
    );
    hatim.rotation.x = Math.PI / 2;
    hatim.rotation.z = Math.PI;
    hatim.position.set(0, 0.65, -5.2);
    root.add(hatim);

    // Maqam Ibrahim golden shrine (+X side)
    const maqamBase = new THREE.Mesh(
      track(new THREE.CylinderGeometry(1.1, 1.25, 2.2, 16)),
      track(new THREE.MeshStandardMaterial({ color: 0xd9b05b, metalness: 0.6, roughness: 0.3 }))
    );
    maqamBase.position.set(11.5, 1.1, 1.2);
    const maqamDome = new THREE.Mesh(
      track(new THREE.SphereGeometry(1.1, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2)),
      track(new THREE.MeshStandardMaterial({ color: 0xf2d382, metalness: 0.7, roughness: 0.25 }))
    );
    maqamDome.position.set(11.5, 2.2, 1.2);
    root.add(maqamBase, maqamDome);

    // Haram Colonnade Ring + Gate Arches
    const archMat = track(new THREE.MeshStandardMaterial({ color: 0xf0e8d6, roughness: 0.65 }));
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const col = new THREE.Mesh(track(new THREE.CylinderGeometry(0.65, 0.75, 14, 10)), archMat);
      col.position.set(Math.cos(a) * 44, 7, Math.sin(a) * 44);
      root.add(col);
    }

    // Ring of circling pilgrims
    const inIhram = sceneKey !== 'tawaf-ifadah' && sceneKey !== 'tawaf-wada' && sceneKey !== 'haram-exit';
    const crowd = addPilgrimCrowd(root, 140, 'ring', inIhram);

    return {
      update: (progress, elapsed, yaw, pitch) => {
        // Animate circling crowd counter-clockwise
        crowd.data.forEach((p, idx) => {
          const ang = p.angle - elapsed * p.speed;
          dummy.position.set(Math.cos(ang) * p.radius, 0.78 + Math.sin(elapsed * 5 + p.offset) * 0.03, Math.sin(ang) * p.radius);
          dummy.updateMatrix();
          crowd.mesh.setMatrixAt(idx, dummy.matrix);
        });
        crowd.mesh.instanceMatrix.needsUpdate = true;

        const bob = Math.sin(elapsed * 5.2) * 0.045;
        let pos = new THREE.Vector3();
        let tgt = new THREE.Vector3(0, 5.5, 0);

        if (sceneKey === 'haram-entry') {
          pos.set(49 - progress * 15, 1.75 + bob, 0);
          tgt.set(0, 5.8, 0);
        } else if (sceneKey === 'kaaba-first-sight') {
          pos.set(30 - progress * 6, 1.75, 12 - progress * 2);
          tgt.set(0, 6.2, 0);
        } else if (sceneKey === 'maqam-zamzam') {
          pos.set(16.5 - progress * 1.2, 1.65, 1.2);
          tgt.set(0, 4.8, 0);
        } else if (sceneKey === 'haram-exit') {
          pos.set(34 + progress * 16, 1.75 + bob, 0);
          tgt.set(58, 2.5, 0); // Facing forward walking out!
        } else {
          // Counter-clockwise Tawaf starting near Hajar al-Aswad (angle = PI/4 -> decreases)
          const startAng = Math.PI / 4;
          const totalSweep = Math.PI * 2; // 1 full showcase circuit per sub-step
          const ang = startAng - progress * totalSweep;
          const r = 16.5;
          pos.set(Math.cos(ang) * r, 1.75 + bob, Math.sin(ang) * r);
          // Look slightly ahead along counter-clockwise path while keeping Kaaba on left!
          const aheadAng = ang - 0.55;
          tgt.set(Math.cos(aheadAng) * (r * 0.65), 3.6, Math.sin(aheadAng) * (r * 0.65));
        }

        applyCameraWithLook(camera, pos, tgt, yaw, pitch);
      },
      dispose: () => disposables.forEach((d) => d.dispose()),
    };
  }

  // =========================================================================
  // 5. SA'I CORRIDOR (SAFA <-> MARWAH WITH GREEN LIGHTS ZONE)
  // =========================================================================
  if (sceneKey === 'sai-corridor') {
    scene.background = new THREE.Color('#dcecf6');
    scene.fog = new THREE.Fog('#dcecf6', 35, 120);

    const marbleTex = track(createMarbleTexture());
    const floor = new THREE.Mesh(
      track(new THREE.PlaneGeometry(24, 110)),
      track(new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.4 }))
    );
    floor.rotation.x = -Math.PI / 2;
    root.add(floor);

    // Side walls & high roof
    const wallMat = track(new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.7 }));
    const leftW = new THREE.Mesh(track(new THREE.BoxGeometry(1, 11, 110)), wallMat);
    leftW.position.set(-10, 5.5, 0);
    const rightW = new THREE.Mesh(track(new THREE.BoxGeometry(1, 11, 110)), wallMat);
    rightW.position.set(10, 5.5, 0);
    root.add(leftW, rightW);

    // Mount Safa (+Z = 42) and Mount Marwah (-Z = -42) rock platforms
    const rockMat = track(new THREE.MeshStandardMaterial({ color: 0xbda888, roughness: 0.9 }));
    const safa = new THREE.Mesh(track(new THREE.BoxGeometry(18, 2.2, 10)), rockMat);
    safa.position.set(0, 1.1, 44);
    const marwah = new THREE.Mesh(track(new THREE.BoxGeometry(18, 2.2, 10)), rockMat);
    marwah.position.set(0, 1.1, -44);
    root.add(safa, marwah);

    // Glowing Green Lights Zone overhead (-8 to +8 in Z)
    const greenMat = track(new THREE.MeshBasicMaterial({ color: 0x17c964 }));
    [-8, 0, 8].forEach((gz) => {
      const bar = new THREE.Mesh(track(new THREE.BoxGeometry(18, 0.45, 0.5)), greenMat);
      bar.position.set(0, 9.2, gz);
      const sideL = new THREE.Mesh(track(new THREE.BoxGeometry(0.45, 9.2, 0.5)), greenMat);
      sideL.position.set(-9.2, 4.6, gz);
      const sideR = new THREE.Mesh(track(new THREE.BoxGeometry(0.45, 9.2, 0.5)), greenMat);
      sideR.position.set(9.2, 4.6, gz);
      root.add(bar, sideL, sideR);
    });

    const crowd = addPilgrimCrowd(root, 65, 'line', true);

    return {
      update: (progress, elapsed, yaw, pitch) => {
        const z = 36 - progress * 72; // Safa (+36) -> Marwah (-36)
        const inGreen = z <= 10 && z >= -10;
        const bob = Math.sin(elapsed * (inGreen ? 8.5 : 5.0)) * (inGreen ? 0.08 : 0.04);
        const pos = new THREE.Vector3(1.8, 1.75 + bob, z);
        const tgt = new THREE.Vector3(0, 2.2, -44);
        applyCameraWithLook(camera, pos, tgt, yaw, pitch);
        crowd.data.forEach((p, idx) => {
          const pz = ((p.z - elapsed * 2.2 + 45) % 90) - 45;
          dummy.position.set(p.x, 0.78, pz);
          dummy.updateMatrix();
          crowd.mesh.setMatrixAt(idx, dummy.matrix);
        });
        crowd.mesh.instanceMatrix.needsUpdate = true;
      },
      dispose: () => disposables.forEach((d) => d.dispose()),
    };
  }

  // =========================================================================
  // 6. MINA VALLEY & MINA TENT (8th Dhul Hijjah + Halq)
  // =========================================================================
  if (sceneKey === 'mina-valley' || sceneKey === 'mina-tent-qasr' || sceneKey === 'halq-tahallul') {
    const inside = sceneKey === 'mina-tent-qasr' || sceneKey === 'halq-tahallul';
    scene.background = new THREE.Color(inside ? '#e9eef2' : '#c6e2f5');
    scene.fog = new THREE.Fog(inside ? '#e9eef2' : '#c6e2f5', 30, 120);

    const floor = new THREE.Mesh(
      track(new THREE.PlaneGeometry(160, 160)),
      track(new THREE.MeshStandardMaterial({ color: inside ? 0xc23b3b : 0xdccaa8, roughness: 0.9 }))
    );
    floor.rotation.x = -Math.PI / 2;
    root.add(floor);

    if (inside) {
      // Interior tent walls & peaked canopy + prayer mats
      const tentMat = track(new THREE.MeshStandardMaterial({ color: 0xfbfaf6, side: THREE.DoubleSide, roughness: 0.85 }));
      const roof = new THREE.Mesh(track(new THREE.ConeGeometry(12, 4.5, 4)), tentMat);
      roof.position.set(0, 6.2, 0);
      roof.rotation.y = Math.PI / 4;
      root.add(roof);

      const rugMat = track(new THREE.MeshStandardMaterial({ color: 0x256b94, roughness: 0.9 }));
      for (let x = -4; x <= 4; x += 2) {
        const rug = new THREE.Mesh(track(new THREE.BoxGeometry(1.4, 0.04, 2.4)), rugMat);
        rug.position.set(x, 0.04, -2);
        root.add(rug);
      }
      return {
        update: (progress, _elapsed, yaw, pitch) => {
          const pos = new THREE.Vector3(Math.sin(progress * 2) * 0.4, 1.35, 3.2 - progress * 1.5);
          const tgt = new THREE.Vector3(0, 1.1, -5);
          applyCameraWithLook(camera, pos, tgt, yaw, pitch);
        },
        dispose: () => disposables.forEach((d) => d.dispose()),
      };
    }

    // Vast sea of white peaked Mina tents
    const tentGeo = track(new THREE.ConeGeometry(3.2, 2.4, 4));
    const tentBaseGeo = track(new THREE.BoxGeometry(4.4, 1.8, 4.4));
    const tentMat = track(new THREE.MeshStandardMaterial({ color: 0xfdfcf8, roughness: 0.75 }));
    for (let x = -36; x <= 36; x += 7) {
      for (let z = -36; z <= 36; z += 7) {
        if (Math.abs(x) < 4) continue; // Main walkway down the middle
        const base = new THREE.Mesh(tentBaseGeo, tentMat);
        base.position.set(x, 0.9, z);
        const top = new THREE.Mesh(tentGeo, tentMat);
        top.position.set(x, 3.0, z);
        top.rotation.y = Math.PI / 4;
        root.add(base, top);
      }
    }

    // Rocky mountains flanking valley
    const mtnMat = track(new THREE.MeshStandardMaterial({ color: 0x8f7c66, roughness: 1 }));
    [-55, 55].forEach((mx) => {
      for (let z = -50; z <= 50; z += 22) {
        const hill = new THREE.Mesh(track(new THREE.ConeGeometry(20, 26, 7)), mtnMat);
        hill.position.set(mx, 12, z);
        root.add(hill);
      }
    });

    return {
      update: (progress, elapsed, yaw, pitch) => {
        const bob = Math.sin(elapsed * 4.5) * 0.04;
        const pos = new THREE.Vector3(0, 1.85 + bob, 26 - progress * 34);
        const tgt = new THREE.Vector3(0, 2.2, -30);
        applyCameraWithLook(camera, pos, tgt, yaw, pitch);
      },
      dispose: () => disposables.forEach((d) => d.dispose()),
    };
  }

  // =========================================================================
  // 7. ARAFAH PLAIN & GOLDEN SUNSET WUQUF
  // =========================================================================
  if (sceneKey === 'arafah-arrival' || sceneKey === 'arafah-wuquf-sunset') {
    const isSunset = sceneKey === 'arafah-wuquf-sunset';
    scene.background = new THREE.Color(isSunset ? '#e59f67' : '#cce7f8');
    scene.fog = new THREE.Fog(isSunset ? '#e59f67' : '#cce7f8', 35, 140);
    if (isSunset) {
      sun.color.setHex(0xffa74f);
      sun.position.set(0, 9, -65);
    }

    const plain = new THREE.Mesh(
      track(new THREE.PlaneGeometry(200, 200)),
      track(new THREE.MeshStandardMaterial({ color: 0xdecca9, roughness: 0.95 }))
    );
    plain.rotation.x = -Math.PI / 2;
    root.add(plain);

    // Jabal al-Rahmah (Mount of Mercy) + white pillar
    const hill = new THREE.Mesh(
      track(new THREE.ConeGeometry(16, 12, 10)),
      track(new THREE.MeshStandardMaterial({ color: 0x99856d, roughness: 1 }))
    );
    hill.position.set(16, 6, -24);
    const pillar = new THREE.Mesh(
      track(new THREE.BoxGeometry(1.1, 4.5, 1.1)),
      track(new THREE.MeshStandardMaterial({ color: 0xffffff }))
    );
    pillar.position.set(16, 13.5, -24);
    root.add(hill, pillar);

    // Sun orb for Wuquf sunset
    let sunOrb: THREE.Mesh | null = null;
    if (isSunset) {
      sunOrb = new THREE.Mesh(
        track(new THREE.SphereGeometry(5.5, 20, 20)),
        track(new THREE.MeshBasicMaterial({ color: 0xffd57e }))
      );
      sunOrb.position.set(0, 18, -95);
      root.add(sunOrb);
    }

    // Trees & Arafah shaded tents
    const crowd = addPilgrimCrowd(root, 80, 'scatter', true);

    return {
      update: (progress, _elapsed, yaw, pitch) => {
        if (sunOrb) {
          sunOrb.position.y = 20 - progress * 19; // Setting slowly down to horizon!
        }
        const pos = isSunset
          ? new THREE.Vector3(0, 1.72, 10)
          : new THREE.Vector3(-4 + progress * 4, 1.85, 24 - progress * 16);
        const tgt = isSunset
          ? new THREE.Vector3(0, 4.8 - progress * 1.5, -45) // Facing Qiblah toward horizon
          : new THREE.Vector3(8, 5, -24);
        applyCameraWithLook(camera, pos, tgt, yaw, pitch);
        crowd.mesh.visible = true;
      },
      dispose: () => disposables.forEach((d) => d.dispose()),
    };
  }

  // =========================================================================
  // 8. MUZDALIFAH NIGHT & DAWN PEBBLE COLLECTION
  // =========================================================================
  if (sceneKey === 'muzdalifah-night' || sceneKey === 'muzdalifah-dawn-pebbles') {
    const isNight = sceneKey === 'muzdalifah-night';
    scene.background = new THREE.Color(isNight ? '#0e1d36' : '#4b5582');
    scene.fog = new THREE.Fog(isNight ? '#0e1d36' : '#6b5e85', 30, 120);
    hemi.intensity = isNight ? 0.32 : 0.6;
    sun.intensity = isNight ? 0.25 : 0.85;
    sun.color.setHex(isNight ? 0xa3c4f3 : 0xffb38a);

    const stars = createStarField(700);
    root.add(stars);

    const ground = new THREE.Mesh(
      track(new THREE.PlaneGeometry(180, 180)),
      track(new THREE.MeshStandardMaterial({ color: isNight ? 0x3b3d42 : 0x7c7469, roughness: 0.95 }))
    );
    ground.rotation.x = -Math.PI / 2;
    root.add(ground);

    // Sleeping mat & warm lantern light
    const matObj = new THREE.Mesh(
      track(new THREE.BoxGeometry(1.2, 0.04, 2.2)),
      track(new THREE.MeshStandardMaterial({ color: 0x256b94 }))
    );
    matObj.position.set(0, 0.03, 0);
    root.add(matObj);

    const lantern = new THREE.PointLight(0xffbe6b, 2.5, 16);
    lantern.position.set(-1.3, 0.7, -1.2);
    root.add(lantern);

    // Chickpea-sized pebbles on ground
    const pebbleGeo = track(new THREE.DodecahedronGeometry(0.08, 0));
    const pebbleMat = track(new THREE.MeshStandardMaterial({ color: 0xb7aa92, roughness: 0.9 }));
    for (let i = 0; i < 18; i++) {
      const p = new THREE.Mesh(pebbleGeo, pebbleMat);
      p.position.set((Math.random() - 0.5) * 3.5, 0.07, -1.5 - Math.random() * 2.5);
      root.add(p);
    }

    return {
      update: (progress, _elapsed, yaw, pitch) => {
        if (isNight) {
          const pos = new THREE.Vector3(0, 1.1, 1.4);
          const tgt = new THREE.Vector3(0, 7 + progress * 4, -20);
          applyCameraWithLook(camera, pos, tgt, yaw, pitch);
        } else {
          // First look down at pebbles, then rise to gaze at brightening Qiblah dawn sky
          const lookUp = THREE.MathUtils.smoothstep(progress, 0.35, 0.85);
          const pos = new THREE.Vector3(0, 1.15 + lookUp * 0.6, 0.5);
          const tgt = new THREE.Vector3(0, THREE.MathUtils.lerp(0.1, 4.5, lookUp), THREE.MathUtils.lerp(-2.5, -30, lookUp));
          applyCameraWithLook(camera, pos, tgt, yaw, pitch);
        }
      },
      dispose: () => disposables.forEach((d) => d.dispose()),
    };
  }

  // =========================================================================
  // 9. JAMARAT BRIDGE & PEBBLE THROWING (10th Aqabah + 11th-13th 3 Pillars)
  // =========================================================================
  scene.background = new THREE.Color('#cce6f7');
  scene.fog = new THREE.Fog('#cce6f7', 40, 130);

  const deck = new THREE.Mesh(
    track(new THREE.BoxGeometry(34, 0.5, 140)),
    track(new THREE.MeshStandardMaterial({ color: 0xe6e1d4, roughness: 0.75 }))
  );
  deck.position.y = -0.25;
  root.add(deck);

  // Jamarat Bridge Overhead Shade Canopy
  const canopy = new THREE.Mesh(
    track(new THREE.BoxGeometry(34, 0.4, 140)),
    track(new THREE.MeshStandardMaterial({ color: 0xf4f7fa, roughness: 0.7 }))
  );
  canopy.position.y = 11.5;
  root.add(canopy);

  // Build 3 Jamarat Basins along Z (Sughra at z=24, Wusta at z=0, Kubra/Aqabah at z=-24)
  const buildBasin = (zPos: number, active: boolean) => {
    const g = new THREE.Group();
    const basin = new THREE.Mesh(
      track(new THREE.CylinderGeometry(4.4, 4.8, 1.3, 28)),
      track(new THREE.MeshStandardMaterial({ color: active ? 0xd9e9f2 : 0xdad5c8, roughness: 0.5 }))
    );
    basin.scale.set(1.4, 1, 0.85);
    basin.position.y = 0.65;

    const wall = new THREE.Mesh(
      track(new THREE.BoxGeometry(4.2, 6.2, 0.9)),
      track(new THREE.MeshStandardMaterial({ color: active ? 0x256b94 : 0x767a7d, roughness: 0.7 }))
    );
    wall.position.y = 3.1;
    g.add(basin, wall);
    g.position.set(0, 0, zPos);
    root.add(g);
  };

  const isAqabahOnly = sceneKey === 'jamarat-aqabah';
  const targetZ =
    sceneKey === 'jamarat-sughra'
      ? 24
      : sceneKey === 'jamarat-wusta'
        ? 0
        : -24;

  if (!isAqabahOnly) {
    buildBasin(24, sceneKey === 'jamarat-sughra');
    buildBasin(0, sceneKey === 'jamarat-wusta');
  }
  buildBasin(-24, sceneKey === 'jamarat-aqabah' || sceneKey === 'jamarat-kubra');

  // Animated thrown pebbles
  const pebbleMesh = new THREE.Mesh(
    track(new THREE.DodecahedronGeometry(0.14, 0)),
    track(new THREE.MeshStandardMaterial({ color: 0xb68936, roughness: 0.6 }))
  );
  root.add(pebbleMesh);

  return {
    update: (progress, _elapsed, yaw, pitch) => {
      // Throw 7 pebbles during first 70% of sub-step; for Sughra & Wusta, turn aside toward Qiblah (-Z) during last 30%!
      const isThrowPhase = progress < 0.72 || sceneKey === 'jamarat-aqabah' || sceneKey === 'jamarat-kubra';
      const camPos = new THREE.Vector3(isThrowPhase ? 2.6 : 7.5, 1.78, targetZ + 8.5);
      const tgt = isThrowPhase
        ? new THREE.Vector3(0, 2.2, targetZ)
        : new THREE.Vector3(7.5, 3.0, targetZ - 15); // Step aside & face Qiblah for Du'a!

      applyCameraWithLook(camera, camPos, tgt, yaw, pitch);

      if (progress < 0.72) {
        const throwIdx = (progress / 0.72) * 7;
        const frac = throwIdx - Math.floor(throwIdx);
        pebbleMesh.visible = true;
        pebbleMesh.position.set(
          THREE.MathUtils.lerp(camPos.x + 0.35, 0, frac),
          1.5 + Math.sin(frac * Math.PI) * 2.4,
          THREE.MathUtils.lerp(camPos.z - 0.6, targetZ, frac)
        );
      } else {
        pebbleMesh.visible = false;
      }
    },
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}
