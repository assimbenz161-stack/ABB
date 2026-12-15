import * as THREE from 'three/webgpu';
import type {
  CardData,
  CardRigProfile,
  ElementType,
  RigAnimationTrackId,
  RigBonePose,
  RigClipTrack,
  RigEasingMode,
  RigKeyframe,
} from '../types/game';

export const RIG_PROFILES_STORAGE_KEY = 'abyssal_rig_profiles_v1';

export const RIG_TRACK_IDS: RigAnimationTrackId[] = [
  'Idle',
  'Attack_Spell',
  'Inspect',
  'Impact',
];

export interface ElementPalette3D {
  skinColor: number;
  armorColor: number;
  trimColor: number;
  emissiveColor: number;
  cssAccent: string;
}

export function getElementPalette3D(element: ElementType): ElementPalette3D {
  switch (element) {
    case 'FIRE':
      return {
        skinColor: 0x3b1d22,
        armorColor: 0x261c20,
        trimColor: 0xc27834,
        emissiveColor: 0xf97316,
        cssAccent: '#f97316',
      };
    case 'EARTH':
      return {
        skinColor: 0x2d2a26,
        armorColor: 0x3c362f,
        trimColor: 0xd4a44a,
        emissiveColor: 0xf59e0b,
        cssAccent: '#f59e0b',
      };
    case 'FROST':
      return {
        skinColor: 0x1c2c3d,
        armorColor: 0x26384a,
        trimColor: 0x94a3b8,
        emissiveColor: 0x38bdf8,
        cssAccent: '#38bdf8',
      };
    case 'LIGHTNING':
      return {
        skinColor: 0x1f2238,
        armorColor: 0x2a2f4a,
        trimColor: 0x93c5fd,
        emissiveColor: 0x60a5fa,
        cssAccent: '#60a5fa',
      };
    case 'LIGHT':
      return {
        skinColor: 0x3a3228,
        armorColor: 0x4b4236,
        trimColor: 0xf6d365,
        emissiveColor: 0xfde047,
        cssAccent: '#fde047',
      };
    case 'POISON / DARK':
      return {
        skinColor: 0x202b24,
        armorColor: 0x1d2624,
        trimColor: 0x6ee7b7,
        emissiveColor: 0x34d399,
        cssAccent: '#34d399',
      };
    case 'DARK':
    default:
      return {
        skinColor: 0x2d2138,
        armorColor: 0x201d28,
        trimColor: 0xb78c4f,
        emissiveColor: 0xa855f7,
        cssAccent: '#a855f7',
      };
  }
}

export function createDefaultRigTracks(): Record<RigAnimationTrackId, RigClipTrack> {
  return {
    Idle: {
      trackId: 'Idle',
      durationSec: 2.4,
      loop: true,
      keyframes: [
        {
          id: 'idle-0',
          timeSec: 0,
          easing: 'smooth',
          pose: {
            pelvisY: 0,
            spinePitch: 0.04,
            chestTwist: -0.05,
            headPitch: 0.02,
            headYaw: 0,
            leftShoulderZ: 0.28,
            leftShoulderX: 0.08,
            leftElbowX: -0.45,
            rightShoulderZ: -0.28,
            rightShoulderX: -0.08,
            rightElbowX: -0.55,
            wingSpread: 0.15,
            weaponThrust: 0,
            auraPulse: 0.85,
          },
        },
        {
          id: 'idle-1',
          timeSec: 1.2,
          easing: 'smooth',
          pose: {
            pelvisY: 0.06,
            spinePitch: -0.03,
            chestTwist: 0.06,
            headPitch: -0.04,
            headYaw: 0.07,
            leftShoulderZ: 0.36,
            leftShoulderX: 0.14,
            leftElbowX: -0.58,
            rightShoulderZ: -0.34,
            rightShoulderX: -0.02,
            rightElbowX: -0.46,
            wingSpread: 0.32,
            weaponThrust: 0.04,
            auraPulse: 1.2,
          },
        },
        {
          id: 'idle-2',
          timeSec: 2.4,
          easing: 'smooth',
          pose: {
            pelvisY: 0,
            spinePitch: 0.04,
            chestTwist: -0.05,
            headPitch: 0.02,
            headYaw: 0,
            leftShoulderZ: 0.28,
            leftShoulderX: 0.08,
            leftElbowX: -0.45,
            rightShoulderZ: -0.28,
            rightShoulderX: -0.08,
            rightElbowX: -0.55,
            wingSpread: 0.15,
            weaponThrust: 0,
            auraPulse: 0.85,
          },
        },
      ],
    },
    Attack_Spell: {
      trackId: 'Attack_Spell',
      durationSec: 1.4,
      loop: false,
      keyframes: [
        {
          id: 'atk-0',
          timeSec: 0,
          easing: 'ease-out',
          pose: {
            pelvisY: 0,
            spinePitch: 0.04,
            chestTwist: 0,
            headPitch: 0,
            rightShoulderZ: -0.28,
            rightShoulderX: -0.1,
            rightElbowX: -0.55,
            leftShoulderZ: 0.28,
            leftShoulderX: 0.1,
            leftElbowX: -0.45,
            wingSpread: 0.18,
            weaponThrust: 0,
            auraPulse: 0.9,
          },
        },
        {
          id: 'atk-1',
          timeSec: 0.42,
          easing: 'ease-in',
          eventLabel: 'Charge Core',
          pose: {
            pelvisY: -0.08,
            spinePitch: -0.26,
            chestTwist: -0.45,
            headPitch: -0.14,
            rightShoulderZ: -0.85,
            rightShoulderX: -1.15,
            rightElbowX: -0.85,
            leftShoulderZ: 0.72,
            leftShoulderX: 0.35,
            leftElbowX: -0.7,
            wingSpread: 0.72,
            weaponThrust: -0.18,
            auraPulse: 1.9,
          },
        },
        {
          id: 'atk-2',
          timeSec: 0.76,
          easing: 'snap',
          eventLabel: 'Release Spell / Strike',
          pose: {
            pelvisY: 0.16,
            spinePitch: 0.34,
            chestTwist: 0.52,
            headPitch: 0.12,
            rightShoulderZ: -0.16,
            rightShoulderX: 1.25,
            rightElbowX: -0.12,
            leftShoulderZ: 0.65,
            leftShoulderX: -0.45,
            leftElbowX: -0.25,
            wingSpread: 0.95,
            weaponThrust: 0.48,
            auraPulse: 2.4,
          },
        },
        {
          id: 'atk-3',
          timeSec: 1.4,
          easing: 'smooth',
          pose: {
            pelvisY: 0,
            spinePitch: 0.04,
            chestTwist: 0,
            headPitch: 0,
            rightShoulderZ: -0.28,
            rightShoulderX: -0.08,
            rightElbowX: -0.55,
            leftShoulderZ: 0.28,
            leftShoulderX: 0.08,
            leftElbowX: -0.45,
            wingSpread: 0.16,
            weaponThrust: 0,
            auraPulse: 0.9,
          },
        },
      ],
    },
    Inspect: {
      trackId: 'Inspect',
      durationSec: 2.2,
      loop: true,
      keyframes: [
        {
          id: 'insp-0',
          timeSec: 0,
          easing: 'smooth',
          pose: {
            pelvisY: 0.02,
            spinePitch: 0.02,
            spineYaw: -0.35,
            chestTwist: -0.15,
            headYaw: 0.3,
            leftShoulderZ: 0.45,
            leftShoulderX: 0.2,
            leftElbowX: -0.65,
            rightShoulderZ: -0.5,
            rightShoulderX: 0.25,
            rightElbowX: -0.75,
            wingSpread: 0.55,
            weaponThrust: 0.06,
            auraPulse: 1.25,
          },
        },
        {
          id: 'insp-1',
          timeSec: 1.1,
          easing: 'smooth',
          pose: {
            pelvisY: 0.08,
            spinePitch: -0.05,
            spineYaw: 0.35,
            chestTwist: 0.18,
            headYaw: -0.28,
            leftShoulderZ: 0.62,
            leftShoulderX: -0.18,
            leftElbowX: -0.42,
            rightShoulderZ: -0.42,
            rightShoulderX: -0.22,
            rightElbowX: -0.52,
            wingSpread: 0.85,
            weaponThrust: 0.12,
            auraPulse: 1.55,
          },
        },
        {
          id: 'insp-2',
          timeSec: 2.2,
          easing: 'smooth',
          pose: {
            pelvisY: 0.02,
            spinePitch: 0.02,
            spineYaw: -0.35,
            chestTwist: -0.15,
            headYaw: 0.3,
            leftShoulderZ: 0.45,
            leftShoulderX: 0.2,
            leftElbowX: -0.65,
            rightShoulderZ: -0.5,
            rightShoulderX: 0.25,
            rightElbowX: -0.75,
            wingSpread: 0.55,
            weaponThrust: 0.06,
            auraPulse: 1.25,
          },
        },
      ],
    },
    Impact: {
      trackId: 'Impact',
      durationSec: 0.9,
      loop: false,
      keyframes: [
        {
          id: 'imp-0',
          timeSec: 0,
          easing: 'snap',
          pose: {
            pelvisY: 0,
            spinePitch: 0,
            chestTwist: 0,
            headPitch: 0,
            wingSpread: 0.2,
            auraPulse: 1,
          },
        },
        {
          id: 'imp-1',
          timeSec: 0.22,
          easing: 'ease-out',
          eventLabel: 'Shock Recoil',
          pose: {
            pelvisY: -0.14,
            spinePitch: -0.34,
            chestTwist: 0.28,
            headPitch: -0.32,
            leftShoulderZ: 0.85,
            leftShoulderX: -0.35,
            leftElbowX: -0.8,
            rightShoulderZ: -0.85,
            rightShoulderX: -0.35,
            rightElbowX: -0.8,
            wingSpread: 0.9,
            weaponThrust: -0.15,
            auraPulse: 2.1,
          },
        },
        {
          id: 'imp-2',
          timeSec: 0.9,
          easing: 'smooth',
          pose: {
            pelvisY: 0,
            spinePitch: 0.04,
            chestTwist: 0,
            headPitch: 0,
            leftShoulderZ: 0.28,
            leftShoulderX: 0.08,
            leftElbowX: -0.45,
            rightShoulderZ: -0.28,
            rightShoulderX: -0.08,
            rightElbowX: -0.55,
            wingSpread: 0.16,
            weaponThrust: 0,
            auraPulse: 0.9,
          },
        },
      ],
    },
  };
}

export function createDefaultCardRigProfile(cardId: string): CardRigProfile {
  return {
    cardId,
    wireframe: false,
    showSkeleton: false,
    showParticles: true,
    modelScale: 1.0,
    rimIntensity: 1.25,
    metalnessBias: 0,
    tracks: createDefaultRigTracks(),
    updatedAt: 0,
  };
}

export function loadAllCardRigProfiles(): Record<string, CardRigProfile> {
  try {
    if (typeof localStorage === 'undefined') return {};
    const raw = localStorage.getItem(RIG_PROFILES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, CardRigProfile>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function getCardRigProfile(cardId: string): CardRigProfile {
  const all = loadAllCardRigProfiles();
  const saved = all[cardId];
  if (!saved || !saved.tracks) {
    return createDefaultCardRigProfile(cardId);
  }
  const defaults = createDefaultCardRigProfile(cardId);
  return {
    ...defaults,
    ...saved,
    tracks: {
      Idle: saved.tracks.Idle ?? defaults.tracks.Idle,
      Attack_Spell: saved.tracks.Attack_Spell ?? defaults.tracks.Attack_Spell,
      Inspect: saved.tracks.Inspect ?? defaults.tracks.Inspect,
      Impact: saved.tracks.Impact ?? defaults.tracks.Impact,
    },
  };
}

export function saveCardRigProfile(profile: CardRigProfile): void {
  try {
    if (typeof localStorage === 'undefined') return;
    const all = loadAllCardRigProfiles();
    all[profile.cardId] = { ...profile, updatedAt: Date.now() };
    localStorage.setItem(RIG_PROFILES_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota errors
  }
}

function applyEasing(t: number, mode: RigEasingMode): number {
  const c = Math.max(0, Math.min(1, t));
  switch (mode) {
    case 'linear':
      return c;
    case 'ease-in':
      return c * c * c;
    case 'ease-out':
      return 1 - (1 - c) ** 3;
    case 'snap':
      return c < 0.25 ? c * 3.4 : 0.85 + (c - 0.25) * 0.2;
    case 'smooth':
    default:
      return c * c * (3 - 2 * c);
  }
}

const POSE_KEYS: (keyof RigBonePose)[] = [
  'pelvisY',
  'spinePitch',
  'spineYaw',
  'chestTwist',
  'headPitch',
  'headYaw',
  'leftShoulderZ',
  'leftShoulderX',
  'leftElbowX',
  'rightShoulderZ',
  'rightShoulderX',
  'rightElbowX',
  'wingSpread',
  'weaponThrust',
  'auraPulse',
];

export function evaluateRigTrack(track: RigClipTrack, timeSec: number): RigBonePose {
  const kfs = track.keyframes;
  if (!kfs || kfs.length === 0) return {};
  const sorted = [...kfs].sort((a, b) => a.timeSec - b.timeSec);
  const dur = Math.max(0.1, track.durationSec);
  const t = track.loop ? ((timeSec % dur) + dur) % dur : Math.max(0, Math.min(dur, timeSec));

  if (t <= sorted[0].timeSec) return { ...sorted[0].pose };
  if (t >= sorted[sorted.length - 1].timeSec) return { ...sorted[sorted.length - 1].pose };

  let prev: RigKeyframe = sorted[0];
  let next: RigKeyframe = sorted[sorted.length - 1];
  for (let i = 0; i < sorted.length - 1; i++) {
    if (t >= sorted[i].timeSec && t <= sorted[i + 1].timeSec) {
      prev = sorted[i];
      next = sorted[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, next.timeSec - prev.timeSec);
  const alpha = applyEasing((t - prev.timeSec) / span, next.easing);
  const out: RigBonePose = {};
  for (const key of POSE_KEYS) {
    const a = prev.pose[key] ?? 0;
    const b = next.pose[key] ?? 0;
    out[key] = a + (b - a) * alpha;
  }
  return out;
}

export interface CreatureRigBones {
  root: THREE.Bone;
  pelvis: THREE.Bone;
  spine: THREE.Bone;
  chest: THREE.Bone;
  neck: THREE.Bone;
  head: THREE.Bone;
  leftShoulder: THREE.Bone;
  leftElbow: THREE.Bone;
  leftHand: THREE.Bone;
  rightShoulder: THREE.Bone;
  rightElbow: THREE.Bone;
  rightHand: THREE.Bone;
  leftHip: THREE.Bone;
  leftKnee: THREE.Bone;
  rightHip: THREE.Bone;
  rightKnee: THREE.Bone;
  leftWing: THREE.Bone;
  rightWing: THREE.Bone;
}

export interface CreatureRigInstance {
  rootGroup: THREE.Group;
  skeletonRoot: THREE.Group;
  skeletonHelper: THREE.SkeletonHelper;
  skeleton: THREE.Skeleton;
  bones: CreatureRigBones;
  coreCrystal: THREE.Mesh;
  coreMat: THREE.MeshStandardMaterial;
  auraRing: THREE.Mesh;
  materials: THREE.MeshStandardMaterial[];
  applyPose: (pose: RigBonePose) => void;
  setWireframe: (wireframe: boolean) => void;
  setSkeletonVisible: (visible: boolean) => void;
  setRimAndMetalness: (rimIntensity: number, metalnessBias: number) => void;
  dispose: () => void;
}

type CreatureArchetype = 'juggernaut' | 'monolith' | 'warlock' | 'vanguard';

function resolveArchetype(card: CardData): CreatureArchetype {
  const id = card.id.toLowerCase();
  const cls = (card.classification || '').toLowerCase();
  if (id.includes('terrabane') || id.includes('basalt') || id.includes('iron') || card.element === 'EARTH') {
    return 'monolith';
  }
  if (
    id.includes('malachar') ||
    id.includes('shadow') ||
    id.includes('prismal') ||
    id.includes('void') ||
    cls.includes('warlock') ||
    card.element === 'DARK' ||
    card.element === 'POISON / DARK'
  ) {
    return 'warlock';
  }
  if (card.element === 'LIGHT' || card.element === 'FROST' || card.element === 'LIGHTNING') {
    return 'vanguard';
  }
  return 'juggernaut';
}

export function createCreatureRig3D(card: CardData): CreatureRigInstance {
  const palette = getElementPalette3D(card.element);
  const archetype = resolveArchetype(card);

  const rootGroup = new THREE.Group();
  rootGroup.name = `creature-rig-${card.id}`;
  const skeletonRoot = new THREE.Group();
  rootGroup.add(skeletonRoot);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.MeshStandardMaterial[] = [];
  const baseMetalness = new Map<THREE.MeshStandardMaterial, number>();
  const baseEmissive = new Map<THREE.MeshStandardMaterial, number>();

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = (params: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial => {
    const m = new THREE.MeshStandardMaterial(params);
    materials.push(m);
    baseMetalness.set(m, params.metalness ?? 0.5);
    baseEmissive.set(m, params.emissiveIntensity ?? 0);
    return m;
  };

  const skinMat = trackMat({
    color: palette.skinColor,
    roughness: 0.64,
    metalness: 0.14,
  });
  const armorMat = trackMat({
    color: palette.armorColor,
    roughness: 0.3,
    metalness: 0.84,
  });
  const trimMat = trackMat({
    color: palette.trimColor,
    roughness: 0.22,
    metalness: 0.92,
  });
  const coreMat = trackMat({
    color: palette.emissiveColor,
    emissive: palette.emissiveColor,
    emissiveIntensity: 1.65,
    roughness: 0.18,
    metalness: 0.25,
    toneMapped: false,
  });
  const wingMat = trackMat({
    color: archetype === 'vanguard' ? palette.trimColor : palette.armorColor,
    emissive: palette.emissiveColor,
    emissiveIntensity: 0.35,
    roughness: 0.42,
    metalness: 0.5,
    side: THREE.DoubleSide,
  });

  // 1. Construct real THREE.Bone hierarchy with bottom-center ground pivot (y = 0)
  const root = new THREE.Bone();
  root.position.set(0, 0, 0);
  skeletonRoot.add(root);

  const pelvis = new THREE.Bone();
  pelvis.position.set(0, 0.96, 0);
  root.add(pelvis);

  const spine = new THREE.Bone();
  spine.position.set(0, 0.26, 0);
  pelvis.add(spine);

  const chest = new THREE.Bone();
  chest.position.set(0, 0.36, 0);
  spine.add(chest);

  const neck = new THREE.Bone();
  neck.position.set(0, 0.34, 0.02);
  chest.add(neck);

  const head = new THREE.Bone();
  head.position.set(0, 0.16, 0.04);
  neck.add(head);

  const leftShoulder = new THREE.Bone();
  leftShoulder.position.set(-0.48, 0.24, 0);
  chest.add(leftShoulder);

  const leftElbow = new THREE.Bone();
  leftElbow.position.set(-0.16, -0.34, 0.04);
  leftShoulder.add(leftElbow);

  const leftHand = new THREE.Bone();
  leftHand.position.set(-0.08, -0.32, 0.08);
  leftElbow.add(leftHand);

  const rightShoulder = new THREE.Bone();
  rightShoulder.position.set(0.48, 0.24, 0);
  chest.add(rightShoulder);

  const rightElbow = new THREE.Bone();
  rightElbow.position.set(0.16, -0.34, 0.04);
  rightShoulder.add(rightElbow);

  const rightHand = new THREE.Bone();
  rightHand.position.set(0.08, -0.32, 0.08);
  rightElbow.add(rightHand);

  const leftHip = new THREE.Bone();
  leftHip.position.set(-0.22, -0.06, 0);
  pelvis.add(leftHip);

  const leftKnee = new THREE.Bone();
  leftKnee.position.set(-0.04, -0.44, 0.03);
  leftHip.add(leftKnee);

  const rightHip = new THREE.Bone();
  rightHip.position.set(0.22, -0.06, 0);
  pelvis.add(rightHip);

  const rightKnee = new THREE.Bone();
  rightKnee.position.set(0.04, -0.44, 0.03);
  rightHip.add(rightKnee);

  const leftWing = new THREE.Bone();
  leftWing.position.set(-0.18, 0.22, -0.2);
  chest.add(leftWing);

  const rightWing = new THREE.Bone();
  rightWing.position.set(0.18, 0.22, -0.2);
  chest.add(rightWing);

  const allBones: THREE.Bone[] = [
    root,
    pelvis,
    spine,
    chest,
    neck,
    head,
    leftShoulder,
    leftElbow,
    leftHand,
    rightShoulder,
    rightElbow,
    rightHand,
    leftHip,
    leftKnee,
    rightHip,
    rightKnee,
    leftWing,
    rightWing,
  ];
  const skeleton = new THREE.Skeleton(allBones);

  // 2. Sculpt articulated multi-part dark-fantasy meshes attached cleanly to bones
  const addPart = (
    bone: THREE.Object3D,
    geo: THREE.BufferGeometry,
    mat: THREE.MeshStandardMaterial,
    pos: [number, number, number],
    rot: [number, number, number] = [0, 0, 0],
    scale: [number, number, number] = [1, 1, 1]
  ): THREE.Mesh => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    mesh.scale.set(...scale);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    bone.add(mesh);
    return mesh;
  };

  // Pelvis waist & armored tasset belt
  addPart(pelvis, trackGeo(new THREE.CylinderGeometry(0.26, 0.22, 0.26, 8)), armorMat, [0, 0.04, 0]);
  addPart(pelvis, trackGeo(new THREE.BoxGeometry(0.16, 0.34, 0.08)), trimMat, [0, -0.1, 0.2], [0.12, 0, 0]);

  // Torso & Spine
  addPart(spine, trackGeo(new THREE.CylinderGeometry(0.32, 0.24, 0.42, 8)), skinMat, [0, 0.14, 0]);
  const chestScaleX = archetype === 'monolith' ? 1.25 : archetype === 'juggernaut' ? 1.16 : 1.0;
  addPart(
    chest,
    trackGeo(new THREE.CylinderGeometry(0.42 * chestScaleX, 0.3, 0.44, 8)),
    armorMat,
    [0, 0.14, 0.02],
    [0, Math.PI / 8, 0]
  );
  // Breastplate ridges
  addPart(chest, trackGeo(new THREE.BoxGeometry(0.62 * chestScaleX, 0.14, 0.34)), trimMat, [0, 0.24, 0.05]);

  // Glowing chest power core crystal
  const coreCrystal = addPart(
    chest,
    trackGeo(new THREE.OctahedronGeometry(0.12, 0)),
    coreMat,
    [0, 0.14, 0.25],
    [0, 0, Math.PI / 4],
    [1, 1.3, 0.65]
  );

  // Head, Visor, and Archetype Horns / Crown
  addPart(head, trackGeo(new THREE.DodecahedronGeometry(0.19, 1)), armorMat, [0, 0.04, 0]);
  // Glowing eye visor
  addPart(head, trackGeo(new THREE.BoxGeometry(0.22, 0.05, 0.12)), coreMat, [0, 0.06, 0.14]);
  const hornGeo = trackGeo(new THREE.ConeGeometry(0.055, 0.38, 6));
  if (archetype === 'juggernaut' || archetype === 'warlock') {
    addPart(head, hornGeo, trimMat, [-0.15, 0.24, -0.02], [-0.25, 0, 0.48]);
    addPart(head, hornGeo, trimMat, [0.15, 0.24, -0.02], [-0.25, 0, -0.48]);
  } else if (archetype === 'monolith') {
    addPart(head, trackGeo(new THREE.BoxGeometry(0.32, 0.12, 0.24)), trimMat, [0, 0.2, 0]);
  } else {
    // Vanguard crest halo spikes
    addPart(head, hornGeo, trimMat, [0, 0.28, -0.04], [-0.2, 0, 0]);
    addPart(head, hornGeo, coreMat, [-0.13, 0.22, -0.04], [-0.2, 0, 0.45], [0.75, 0.75, 0.75]);
    addPart(head, hornGeo, coreMat, [0.13, 0.22, -0.04], [-0.2, 0, -0.45], [0.75, 0.75, 0.75]);
  }

  // Sculpted Pauldrons & Spikes
  const pauldronGeo = trackGeo(new THREE.DodecahedronGeometry(0.22, 0));
  const spikeGeo = trackGeo(new THREE.ConeGeometry(0.04, 0.26, 5));
  for (const [shoulderBone, sideSign] of [
    [leftShoulder, -1],
    [rightShoulder, 1],
  ] as const) {
    addPart(shoulderBone, pauldronGeo, armorMat, [sideSign * 0.06, 0.04, 0], [0, 0, -sideSign * 0.25], [1.15, 0.9, 1.05]);
    addPart(shoulderBone, spikeGeo, trimMat, [sideSign * 0.14, 0.22, 0], [0, 0, -sideSign * 0.42]);
    // Upper arm
    addPart(shoulderBone, trackGeo(new THREE.CylinderGeometry(0.1, 0.085, 0.34, 7)), skinMat, [sideSign * 0.08, -0.17, 0.02]);
  }

  // Forearms & Gauntlets
  const forearmGeo = trackGeo(new THREE.CylinderGeometry(0.09, 0.075, 0.32, 7));
  const fistGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.15, 0.15));
  addPart(leftElbow, forearmGeo, armorMat, [-0.04, -0.16, 0.04]);
  addPart(leftHand, fistGeo, trimMat, [0, -0.04, 0.02]);
  addPart(rightElbow, forearmGeo, armorMat, [0.04, -0.16, 0.04]);
  addPart(rightHand, fistGeo, trimMat, [0, -0.04, 0.02]);

  // Forged Signature Weapon in Right Hand (and off-hand sigil/orb or shield in Left Hand)
  if (archetype === 'monolith') {
    // Stone Runic Warhammer
    addPart(rightHand, trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 1.15, 6)), trimMat, [0, -0.02, 0.32], [Math.PI / 2, 0, 0]);
    addPart(rightHand, trackGeo(new THREE.BoxGeometry(0.24, 0.24, 0.42)), armorMat, [0, 0.02, 0.88]);
    addPart(rightHand, trackGeo(new THREE.BoxGeometry(0.26, 0.1, 0.12)), coreMat, [0, 0.02, 0.88]);
  } else if (archetype === 'warlock') {
    // Arcane Staff / Prism Scepter
    addPart(rightHand, trackGeo(new THREE.CylinderGeometry(0.026, 0.02, 1.35, 6)), armorMat, [0, 0.12, 0.22], [Math.PI / 2.4, 0, 0]);
    addPart(rightHand, trackGeo(new THREE.OctahedronGeometry(0.14, 0)), coreMat, [0, 0.35, 0.82]);
    // Off-hand floating spell orb
    addPart(leftHand, trackGeo(new THREE.IcosahedronGeometry(0.11, 0)), coreMat, [-0.06, 0.08, 0.18]);
  } else {
    // Hellfire Cleaver / Rune Greatsword
    addPart(rightHand, trackGeo(new THREE.CylinderGeometry(0.026, 0.026, 0.36, 6)), trimMat, [0, -0.02, 0.1], [Math.PI / 2, 0, 0]);
    addPart(rightHand, trackGeo(new THREE.BoxGeometry(0.05, 0.18, 0.95)), armorMat, [0, 0.02, 0.65]);
    addPart(rightHand, trackGeo(new THREE.BoxGeometry(0.065, 0.06, 0.86)), coreMat, [0, 0.04, 0.65]);
  }

  // Legs, Greaves & Sabatons grounded cleanly at y = 0
  const thighGeo = trackGeo(new THREE.CylinderGeometry(0.125, 0.1, 0.42, 7));
  const shinGeo = trackGeo(new THREE.CylinderGeometry(0.1, 0.085, 0.44, 7));
  const bootGeo = trackGeo(new THREE.BoxGeometry(0.18, 0.11, 0.32));
  addPart(leftHip, thighGeo, skinMat, [-0.02, -0.22, 0]);
  addPart(leftKnee, shinGeo, armorMat, [0, -0.23, 0]);
  addPart(leftKnee, bootGeo, trimMat, [0, -0.41, 0.06]);
  addPart(rightHip, thighGeo, skinMat, [0.02, -0.22, 0]);
  addPart(rightKnee, shinGeo, armorMat, [0, -0.23, 0]);
  addPart(rightKnee, bootGeo, trimMat, [0, -0.41, 0.06]);

  // Wings / Mantle Fins (visible & spreadable via wingSpread bone keyframe)
  const wingGeo = trackGeo(new THREE.BufferGeometry());
  const wingVerts = new Float32Array([
    0, 0, 0,
    0.72, 0.45, -0.18,
    0.58, -0.42, -0.12,
  ]);
  wingGeo.setAttribute('position', new THREE.BufferAttribute(wingVerts, 3));
  wingGeo.computeVertexNormals();

  addPart(leftWing, wingGeo, wingMat, [0, 0, 0], [0, Math.PI, 0]);
  addPart(rightWing, wingGeo, wingMat, [0, 0, 0], [0, 0, 0]);

  // Ground arcane aura rune ring at y = 0.02
  const auraGeo = trackGeo(new THREE.RingGeometry(0.58, 0.72, 48));
  const auraMat = new THREE.MeshBasicMaterial({
    color: palette.emissiveColor,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const auraRing = new THREE.Mesh(auraGeo, auraMat);
  auraRing.rotation.x = -Math.PI / 2;
  auraRing.position.set(0, 0.02, 0);
  rootGroup.add(auraRing);

  // SkeletonHelper for live bone & joint display in 3D Rig Workspace
  const skeletonHelper = new THREE.SkeletonHelper(skeletonRoot);
  skeletonHelper.visible = false;
  const helperMat = skeletonHelper.material as THREE.LineBasicMaterial;
  if (helperMat) {
    helperMat.depthTest = false;
    helperMat.transparent = true;
    helperMat.opacity = 0.92;
  }
  skeletonHelper.renderOrder = 999;
  rootGroup.add(skeletonHelper);

  const bones: CreatureRigBones = {
    root,
    pelvis,
    spine,
    chest,
    neck,
    head,
    leftShoulder,
    leftElbow,
    leftHand,
    rightShoulder,
    rightElbow,
    rightHand,
    leftHip,
    leftKnee,
    rightHip,
    rightKnee,
    leftWing,
    rightWing,
  };

  const applyPose = (pose: RigBonePose) => {
    pelvis.position.y = 0.96 + (pose.pelvisY ?? 0);
    spine.rotation.x = pose.spinePitch ?? 0;
    spine.rotation.y = pose.spineYaw ?? 0;
    chest.rotation.y = pose.chestTwist ?? 0;
    head.rotation.x = pose.headPitch ?? 0;
    head.rotation.y = pose.headYaw ?? 0;
    leftShoulder.rotation.z = pose.leftShoulderZ ?? 0.28;
    leftShoulder.rotation.x = pose.leftShoulderX ?? 0.08;
    leftElbow.rotation.x = pose.leftElbowX ?? -0.45;
    rightShoulder.rotation.z = pose.rightShoulderZ ?? -0.28;
    rightShoulder.rotation.x = pose.rightShoulderX ?? -0.08;
    rightElbow.rotation.x = pose.rightElbowX ?? -0.55;
    rightHand.position.z = 0.08 + (pose.weaponThrust ?? 0);

    const wing = pose.wingSpread ?? 0.16;
    leftWing.rotation.y = -0.25 - wing * 0.55;
    rightWing.rotation.y = 0.25 + wing * 0.55;

    const pulse = Math.max(0.4, pose.auraPulse ?? 1);
    coreMat.emissiveIntensity = 1.45 * pulse;
    auraMat.opacity = Math.min(0.85, 0.28 * pulse);
    auraRing.scale.setScalar(0.92 + 0.1 * pulse);
  };

  applyPose(evaluateRigTrack(createDefaultRigTracks().Idle, 0));

  return {
    rootGroup,
    skeletonRoot,
    skeletonHelper,
    skeleton,
    bones,
    coreCrystal,
    coreMat,
    auraRing,
    materials,
    applyPose,
    setWireframe: (wireframe: boolean) => {
      for (const m of materials) {
        m.wireframe = wireframe;
      }
    },
    setSkeletonVisible: (visible: boolean) => {
      skeletonHelper.visible = visible;
    },
    setRimAndMetalness: (rimIntensity: number, metalnessBias: number) => {
      for (const m of materials) {
        const baseM = baseMetalness.get(m) ?? 0.5;
        const baseE = baseEmissive.get(m) ?? 0;
        m.metalness = Math.max(0, Math.min(1, baseM + metalnessBias));
        if (baseE > 0) {
          m.emissiveIntensity = baseE * Math.max(0.2, rimIntensity);
        }
      }
    },
    dispose: () => {
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      auraMat.dispose();
      skeletonHelper.dispose();
    },
  };
}
