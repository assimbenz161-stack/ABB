import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three/webgpu';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Bone,
  Box,
  ChevronDown,
  ChevronUp,
  Eye,
  Grid as GridIcon,
  Image as ImageIcon,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Swords,
  Trash2,
  X,
} from 'lucide-react';
import type {
  CardData,
  CardRigProfile,
  RigAnimationTrackId,
  RigBonePose,
  RigEasingMode,
  RigKeyframe,
} from '../types/game';
import { DEFAULT_ADVANCED_GRAPHICS } from '../game/cardLogic';
import {
  createBattlePipeline,
  type BattlePipelineController,
} from '../graphics/rendererFactory';
import {
  createCreatureRig3D,
  createDefaultRigTracks,
  evaluateRigTrack,
  getCardRigProfile,
  getElementPalette3D,
  RIG_TRACK_IDS,
  saveCardRigProfile,
  type CreatureRigInstance,
} from '../graphics/creatureRig3D';
import { soundEngine } from '../audio/soundEngine';

interface Studio3DRigWorkspaceProps {
  cards: CardData[];
  initialCardId?: string;
  onTestInArena?: (cardId: string) => void;
}

const FEATURED_RIG_IDS = [
  'card-terrabane-lvl1',
  'card-malakor-lvl1',
  'card-malachar-lvl1',
  'card-prismal-lvl1',
  'card-crimsonhorn-lvl5',
  'card-abyssal-titan',
];

const POSE_SLIDER_DEFS: {
  key: keyof RigBonePose;
  label: string;
  min: number;
  max: number;
  step: number;
}[] = [
  { key: 'pelvisY', label: 'Pelvis Lift', min: -0.35, max: 0.45, step: 0.01 },
  { key: 'spinePitch', label: 'Spine Lean', min: -0.65, max: 0.65, step: 0.02 },
  { key: 'spineYaw', label: 'Spine Turn', min: -0.8, max: 0.8, step: 0.02 },
  { key: 'chestTwist', label: 'Chest Twist', min: -0.9, max: 0.9, step: 0.02 },
  { key: 'headPitch', label: 'Head Pitch', min: -0.6, max: 0.6, step: 0.02 },
  { key: 'headYaw', label: 'Head Yaw', min: -0.75, max: 0.75, step: 0.02 },
  { key: 'rightShoulderX', label: 'Weapon Arm Swing', min: -1.6, max: 1.6, step: 0.02 },
  { key: 'rightShoulderZ', label: 'Weapon Arm Flare', min: -1.3, max: 0.3, step: 0.02 },
  { key: 'rightElbowX', label: 'Weapon Elbow', min: -1.5, max: 0.2, step: 0.02 },
  { key: 'leftShoulderX', label: 'Off-Hand Swing', min: -1.4, max: 1.4, step: 0.02 },
  { key: 'leftShoulderZ', label: 'Off-Hand Flare', min: -0.3, max: 1.3, step: 0.02 },
  { key: 'leftElbowX', label: 'Off-Hand Elbow', min: -1.5, max: 0.2, step: 0.02 },
  { key: 'wingSpread', label: 'Wing / Mantle Spread', min: 0, max: 1.2, step: 0.02 },
  { key: 'weaponThrust', label: 'Weapon Thrust', min: -0.35, max: 0.75, step: 0.02 },
  { key: 'auraPulse', label: 'Core & Aura Pulse', min: 0.3, max: 2.6, step: 0.05 },
];

const EASING_OPTIONS: { id: RigEasingMode; label: string }[] = [
  { id: 'smooth', label: 'Smooth' },
  { id: 'linear', label: 'Linear' },
  { id: 'ease-in', label: 'Ease In' },
  { id: 'ease-out', label: 'Ease Out' },
  { id: 'snap', label: 'Snap Impact' },
];

export const Studio3DRigWorkspace: React.FC<Studio3DRigWorkspaceProps> = ({
  cards,
  initialCardId,
  onTestInArena,
}) => {
  const defaultCardId = useMemo(() => {
    if (initialCardId && cards.some((c) => c.id === initialCardId)) return initialCardId;
    for (const id of FEATURED_RIG_IDS) {
      if (cards.some((c) => c.id === id)) return id;
    }
    return cards[0]?.id ?? 'card-terrabane-lvl1';
  }, [cards, initialCardId]);

  const [selectedCardId, setSelectedCardId] = useState<string>(defaultCardId);
  const [cardSearch, setCardSearch] = useState('');
  const [profile, setProfile] = useState<CardRigProfile>(() => getCardRigProfile(defaultCardId));
  const [activeTrackId, setActiveTrackId] = useState<RigAnimationTrackId>('Idle');
  const [isPlaying, setIsPlaying] = useState(true);
  const [playheadSec, setPlayheadSec] = useState(0);
  const [selectedKeyframeId, setSelectedKeyframeId] = useState<string | null>(null);
  const [timelineOpen, setTimelineOpen] = useState(true);
  const [artifactsModalOpen, setArtifactsModalOpen] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [viewportStatus, setViewportStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');

  const selectedCard = useMemo(
    () => cards.find((c) => c.id === selectedCardId) ?? cards[0],
    [cards, selectedCardId]
  );

  const filteredCards = useMemo(() => {
    const q = cardSearch.trim().toLowerCase();
    if (!q) return cards.slice(0, 60);
    return cards
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.element.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q)
      )
      .slice(0, 60);
  }, [cards, cardSearch]);

  const featuredCards = useMemo(
    () =>
      FEATURED_RIG_IDS.map((id) => cards.find((c) => c.id === id)).filter(
        (c): c is CardData => Boolean(c)
      ),
    [cards]
  );

  // Sync profile when switching selected card
  useEffect(() => {
    if (!selectedCard) return;
    const loaded = getCardRigProfile(selectedCard.id);
    setProfile(loaded);
    setPlayheadSec(0);
    setSelectedKeyframeId(loaded.tracks[activeTrackId]?.keyframes[0]?.id ?? null);
    setSaveNotice(null);
  }, [selectedCard?.id]);

  useEffect(() => {
    const kfs = profile.tracks[activeTrackId]?.keyframes ?? [];
    if (!selectedKeyframeId || !kfs.some((k) => k.id === selectedKeyframeId)) {
      setSelectedKeyframeId(kfs[0]?.id ?? null);
    }
  }, [activeTrackId, profile, selectedKeyframeId]);

  const activeTrack = profile.tracks[activeTrackId];
  const sortedKeyframes = useMemo(
    () => [...(activeTrack?.keyframes ?? [])].sort((a, b) => a.timeSec - b.timeSec),
    [activeTrack]
  );

  const selectedKeyframe = useMemo(
    () => sortedKeyframes.find((k) => k.id === selectedKeyframeId) ?? sortedKeyframes[0] ?? null,
    [sortedKeyframes, selectedKeyframeId]
  );

  // Refs read by Three.js rAF loop
  const profileRef = useRef(profile);
  profileRef.current = profile;
  const activeTrackIdRef = useRef(activeTrackId);
  activeTrackIdRef.current = activeTrackId;
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;
  const playheadRef = useRef(playheadSec);
  playheadRef.current = playheadSec;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pipelineRef = useRef<BattlePipelineController | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const rigRef = useRef<CreatureRigInstance | null>(null);
  const emberGroupRef = useRef<THREE.Group | null>(null);

  // Initialize WebGPU / WebGL2 3D Rig Viewport
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let cancelled = false;
    let rafId = 0;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0e14);
    scene.fog = new THREE.FogExp2(0x0b0e14, 0.045);
    sceneRef.current = scene;

    const rect = container.getBoundingClientRect();
    const w = Math.max(320, rect.width || 960);
    const h = Math.max(320, rect.height || 540);

    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0.35, 1.95, 4.4);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.target.set(0, 1.15, 0);
    controls.minDistance = 2.0;
    controls.maxDistance = 9.0;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.update();
    controlsRef.current = controls;

    // 3-Point + Hemisphere Dark Fantasy Studio Lighting
    const hemi = new THREE.HemisphereLight(0x8aa2c8, 0x1a1410, 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffe7c4, 2.15);
    keyLight.position.set(3.8, 5.6, 4.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -3.5;
    keyLight.shadow.camera.right = 3.5;
    keyLight.shadow.camera.top = 3.8;
    keyLight.shadow.camera.bottom = -1.5;
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 4.5, 14, 1.4);
    rimLight.position.set(-2.6, 2.8, -2.5);
    scene.add(rimLight);

    const forgeGlow = new THREE.PointLight(0xf97316, 4.2, 12, 1.4);
    forgeGlow.position.set(2.4, 0.9, 1.8);
    scene.add(forgeGlow);

    // Sculpted Obsidian Turntable Pedestal + Studio Floor Grid
    const pedestalGeo = new THREE.CylinderGeometry(1.18, 1.38, 0.16, 36);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x181c24,
      roughness: 0.45,
      metalness: 0.72,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.set(0, -0.08, 0);
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const ringGeo = new THREE.RingGeometry(1.1, 1.18, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd97706,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const pedestalRing = new THREE.Mesh(ringGeo, ringMat);
    pedestalRing.rotation.x = -Math.PI / 2;
    pedestalRing.position.set(0, 0.005, 0);
    scene.add(pedestalRing);

    const gridHelper = new THREE.GridHelper(16, 24, 0x3b4252, 0x1e2430);
    gridHelper.position.y = -0.16;
    scene.add(gridHelper);

    // Floating orbital arcane motes around the character
    const emberGroup = new THREE.Group();
    scene.add(emberGroup);
    emberGroupRef.current = emberGroup;
    const moteGeo = new THREE.OctahedronGeometry(0.032, 0);
    const moteMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.85,
      toneMapped: false,
    });
    const motes: { mesh: THREE.Mesh; angle: number; radius: number; speed: number; yBase: number }[] = [];
    for (let i = 0; i < 24; i++) {
      const mesh = new THREE.Mesh(moteGeo, moteMat);
      const angle = (i / 24) * Math.PI * 2;
      const radius = 0.85 + (i % 5) * 0.22;
      const yBase = 0.35 + ((i * 0.37) % 1.85);
      emberGroup.add(mesh);
      motes.push({ mesh, angle, radius, speed: 0.35 + (i % 4) * 0.14, yBase });
    }

    const onResize = () => {
      if (!containerRef.current || !pipelineRef.current) return;
      const r = containerRef.current.getBoundingClientRect();
      const nw = Math.max(320, r.width);
      const nh = Math.max(320, r.height);
      pipelineRef.current.resize(nw, nh, {
        ...DEFAULT_ADVANCED_GRAPHICS,
        hdrBloom: false,
        shadowQuality: 'high',
      });
    };
    window.addEventListener('resize', onResize);

    const boot = async () => {
      const pipeline = await createBattlePipeline({
        canvas,
        scene,
        camera,
        graphics: {
          ...DEFAULT_ADVANCED_GRAPHICS,
          hdrBloom: false,
          shadowQuality: 'high',
        },
        width: w,
        height: h,
      });

      if (cancelled) {
        pipeline?.dispose();
        return;
      }

      if (!pipeline) {
        setViewportStatus('fallback');
        return;
      }

      pipelineRef.current = pipeline;
      setViewportStatus('ready');

      let lastTs = performance.now();
      let lastUiSyncTs = 0;

      const tick = (now: number) => {
        if (cancelled) return;
        rafId = requestAnimationFrame(tick);

        const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
        lastTs = now;
        const timeSec = now * 0.001;

        const prof = profileRef.current;
        const track = prof.tracks[activeTrackIdRef.current];
        let cursor = playheadRef.current;

        if (isPlayingRef.current && track) {
          cursor += dt;
          const dur = Math.max(0.1, track.durationSec);
          if (track.loop) {
            cursor = cursor % dur;
          } else if (cursor >= dur) {
            cursor = cursor % dur;
          }
          playheadRef.current = cursor;
          if (now - lastUiSyncTs > 42) {
            lastUiSyncTs = now;
            setPlayheadSec(cursor);
          }
        }

        if (rigRef.current && track) {
          const pose = evaluateRigTrack(track, cursor);
          rigRef.current.applyPose(pose);
          rigRef.current.rootGroup.scale.setScalar(prof.modelScale || 1);
          rigRef.current.setWireframe(Boolean(prof.wireframe));
          rigRef.current.setSkeletonVisible(Boolean(prof.showSkeleton));
          rigRef.current.setRimAndMetalness(prof.rimIntensity ?? 1.1, prof.metalnessBias ?? 0);
        }

        emberGroup.visible = Boolean(prof.showParticles);
        if (prof.showParticles) {
          for (let i = 0; i < motes.length; i++) {
            const m = motes[i];
            const a = m.angle + timeSec * m.speed;
            m.mesh.position.set(
              Math.cos(a) * m.radius,
              m.yBase + Math.sin(timeSec * 1.8 + i) * 0.14,
              Math.sin(a) * m.radius
            );
            m.mesh.rotation.y = a;
            m.mesh.rotation.x = timeSec * 1.2;
          }
        }

        pedestalRing.rotation.z = timeSec * 0.25;
        controls.update();
        pipeline.renderFrame(scene, camera);
      };

      rafId = requestAnimationFrame(tick);
    };

    void boot();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      if (rigRef.current) {
        scene.remove(rigRef.current.rootGroup);
        rigRef.current.dispose();
        rigRef.current = null;
      }
      pedestalGeo.dispose();
      pedestalMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      pipelineRef.current?.dispose();
      pipelineRef.current = null;
    };
  }, []);

  // Swap 3D rigged creature when selectedCard changes
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !selectedCard) return;

    if (rigRef.current) {
      scene.remove(rigRef.current.rootGroup);
      rigRef.current.dispose();
      rigRef.current = null;
    }

    const nextRig = createCreatureRig3D(selectedCard);
    nextRig.setWireframe(Boolean(profileRef.current.wireframe));
    nextRig.setSkeletonVisible(Boolean(profileRef.current.showSkeleton));
    nextRig.setRimAndMetalness(profileRef.current.rimIntensity ?? 1.1, profileRef.current.metalnessBias ?? 0);
    nextRig.rootGroup.scale.setScalar(profileRef.current.modelScale || 1);
    scene.add(nextRig.rootGroup);
    rigRef.current = nextRig;
  }, [selectedCard]);

  const resetCamera = () => {
    const cam = cameraRef.current;
    const ctrls = controlsRef.current;
    if (!cam || !ctrls) return;
    cam.position.set(0.35, 1.95, 4.4);
    ctrls.target.set(0, 1.15, 0);
    ctrls.update();
  };

  const handleSaveProfile = () => {
    saveCardRigProfile(profile);
    soundEngine.playCardOverlay();
    setSaveNotice(`Saved 3D rig & ${activeTrackId} keyframes for ${selectedCard?.name ?? 'card'}.`);
  };

  const handleSaveAndTest = () => {
    saveCardRigProfile(profile);
    soundEngine.playModalOpen();
    if (selectedCard && onTestInArena) {
      onTestInArena(selectedCard.id);
    }
  };

  const patchProfile = (patch: Partial<CardRigProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
    setSaveNotice(null);
  };

  const updateSelectedKeyframePose = (key: keyof RigBonePose, value: number) => {
    if (!selectedKeyframe) return;
    setIsPlaying(false);
    setPlayheadSec(selectedKeyframe.timeSec);
    setProfile((prev) => {
      const track = prev.tracks[activeTrackId];
      const nextKfs = track.keyframes.map((kf) =>
        kf.id === selectedKeyframe.id
          ? { ...kf, pose: { ...kf.pose, [key]: value } }
          : kf
      );
      return {
        ...prev,
        tracks: {
          ...prev.tracks,
          [activeTrackId]: { ...track, keyframes: nextKfs },
        },
      };
    });
    setSaveNotice(null);
  };

  const updateSelectedKeyframeMeta = (patch: Partial<Pick<RigKeyframe, 'easing' | 'eventLabel' | 'timeSec'>>) => {
    if (!selectedKeyframe) return;
    setProfile((prev) => {
      const track = prev.tracks[activeTrackId];
      const nextKfs = track.keyframes.map((kf) =>
        kf.id === selectedKeyframe.id ? { ...kf, ...patch } : kf
      );
      return {
        ...prev,
        tracks: {
          ...prev.tracks,
          [activeTrackId]: { ...track, keyframes: nextKfs },
        },
      };
    });
    setSaveNotice(null);
  };

  const handleAddKeyframeAtPlayhead = () => {
    if (!activeTrack) return;
    const pose = evaluateRigTrack(activeTrack, playheadSec);
    const newKf: RigKeyframe = {
      id: `kf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timeSec: Number(playheadSec.toFixed(2)),
      easing: 'smooth',
      eventLabel: 'Custom Pose',
      pose,
    };
    setProfile((prev) => ({
      ...prev,
      tracks: {
        ...prev.tracks,
        [activeTrackId]: {
          ...prev.tracks[activeTrackId],
          keyframes: [...prev.tracks[activeTrackId].keyframes, newKf],
        },
      },
    }));
    setSelectedKeyframeId(newKf.id);
    setIsPlaying(false);
    soundEngine.playClick();
  };

  const handleDeleteSelectedKeyframe = () => {
    if (!selectedKeyframe || sortedKeyframes.length <= 2) return;
    setProfile((prev) => {
      const track = prev.tracks[activeTrackId];
      const nextKfs = track.keyframes.filter((k) => k.id !== selectedKeyframe.id);
      return {
        ...prev,
        tracks: {
          ...prev.tracks,
          [activeTrackId]: { ...track, keyframes: nextKfs },
        },
      };
    });
    soundEngine.playClick();
  };

  const handleResetActiveTrack = () => {
    const defaults = createDefaultRigTracks()[activeTrackId];
    setProfile((prev) => ({
      ...prev,
      tracks: {
        ...prev.tracks,
        [activeTrackId]: defaults,
      },
    }));
    setPlayheadSec(0);
    setSelectedKeyframeId(defaults.keyframes[0]?.id ?? null);
    soundEngine.playToggle(false);
  };

  const elementAccent = selectedCard ? getElementPalette3D(selectedCard.element).cssAccent : '#f59e0b';
  const livePose = activeTrack ? evaluateRigTrack(activeTrack, playheadSec) : {};
  const inspectedPose = !isPlaying && selectedKeyframe ? selectedKeyframe.pose : livePose;

  return (
    <div className="space-y-4" data-testid="studio-3d-rig-workspace">
      {/* Top Compact Studio Control Bar */}
      <div className="fantasy-panel rounded-xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 border border-[#6e5536]">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
          <div className="flex items-center gap-2">
            <Box className="w-5 h-5 text-cyan-300 shrink-0" />
            <div>
              <h2 className="font-display text-sm sm:text-base font-bold tracking-wider text-[#f5cf87]">
                3D RIG &amp; KEYFRAME WORKSPACE
              </h2>
              <p className="text-[11px] text-[#b8aa93]">
                {selectedCard ? `${selectedCard.name} · ${selectedCard.element} · 18-Bone Skeleton` : 'Select a creature'}
              </p>
            </div>
          </div>

          {/* Search & Card Selector */}
          <div className="flex items-center gap-1.5 bg-[#10141c] border border-[#4c3d29] rounded-lg px-2 py-1">
            <Search className="w-3.5 h-3.5 text-[#a99a82]" />
            <input
              type="search"
              value={cardSearch}
              onChange={(e) => setCardSearch(e.target.value)}
              placeholder="Filter creatures..."
              aria-label="Filter 3D creatures"
              className="w-28 sm:w-36 bg-transparent text-xs text-[#f3ead8] placeholder:text-[#786b57] focus:outline-none"
            />
            <select
              aria-label="Select 3D creature card"
              value={selectedCard?.id ?? ''}
              onChange={(e) => {
                soundEngine.playClick();
                setSelectedCardId(e.target.value);
              }}
              className="bg-[#181d27] border border-[#5d472c] rounded px-2 py-1 text-xs font-semibold text-amber-100 focus:outline-none max-w-[190px]"
            >
              {filteredCards.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.element})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Save + Arena Jump + Blueprint Viewer */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setArtifactsModalOpen(true);
            }}
            className="btn-bronze-stone px-3 py-1.5 rounded-md text-xs font-display font-bold tracking-wider flex items-center gap-1.5 cursor-pointer"
          >
            <ImageIcon className="w-3.5 h-3.5 text-cyan-300" />
            3D Architecture Blueprints
          </button>

          <button
            type="button"
            onClick={handleSaveProfile}
            className="btn-bronze-gold px-3.5 py-1.5 rounded-md text-xs font-display font-bold tracking-wider flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            Save Rig
          </button>

          {onTestInArena && (
            <button
              type="button"
              onClick={handleSaveAndTest}
              className="btn-bronze-orange px-3.5 py-1.5 rounded-md text-xs font-display font-bold tracking-wider flex items-center gap-1.5 cursor-pointer"
            >
              <Swords className="w-3.5 h-3.5" />
              Save &amp; Test in 3D Arena
            </button>
          )}
        </div>
      </div>

      {/* Featured Creature Quick Chips */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-display font-bold tracking-wider text-[#9b8c74] mr-1">
          QUICK RIGS:
        </span>
        {featuredCards.map((c) => {
          const active = c.id === selectedCard?.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSelectedCardId(c.id);
              }}
              className={`px-2.5 py-1 rounded border text-[11px] font-display font-bold tracking-wider cursor-pointer transition-colors ${
                active
                  ? 'border-cyan-400 bg-cyan-950/70 text-cyan-100'
                  : 'border-[#4a3a26] bg-[#151820] text-[#cbb89a] hover:border-amber-400/70'
              }`}
            >
              {c.name}
            </button>
          );
        })}
        {saveNotice && (
          <span className="ml-auto text-xs font-semibold text-emerald-300">{saveNotice}</span>
        )}
      </div>

      {/* Main Spatial 3D Modeling & Animation Viewport (Clean & Unobstructed) */}
      <div
        ref={containerRef}
        className="relative w-full h-[54dvh] min-h-[400px] max-h-[620px] rounded-xl overflow-hidden border border-[#5f4a2e] bg-[#090c12] shadow-[0_18px_48px_rgba(0,0,0,0.85)]"
      >
        <canvas
          ref={canvasRef}
          data-testid="studio-3d-canvas"
          className="block w-full h-full cursor-grab active:cursor-grabbing"
        />

        {viewportStatus === 'fallback' && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0b0e14]/90 p-6 text-center">
            <p className="text-sm text-amber-200">
              WebGL2 / WebGPU context is unavailable in this browser session. Keyframe edits still save for 3D Battle mode.
            </p>
          </div>
        )}

        {/* Slim Left Viewport Tool Strip */}
        <div className="absolute left-3 top-3 z-10 flex flex-col gap-1.5 bg-[#12161f]/90 border border-[#53432d] rounded-lg p-1.5 shadow-xl">
          <button
            type="button"
            onClick={() => {
              const next = !profile.showSkeleton;
              soundEngine.playToggle(next);
              patchProfile({ showSkeleton: next });
            }}
            aria-pressed={profile.showSkeleton}
            title="Toggle 3D Skeleton Bones"
            className={`w-9 h-9 rounded flex items-center justify-center cursor-pointer border transition-colors ${
              profile.showSkeleton
                ? 'bg-cyan-900/70 border-cyan-400 text-cyan-100'
                : 'bg-[#1a1f2b] border-[#3d362d] text-[#c8b99f] hover:border-amber-400'
            }`}
          >
            <Bone className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              const next = !profile.wireframe;
              soundEngine.playToggle(next);
              patchProfile({ wireframe: next });
            }}
            aria-pressed={profile.wireframe}
            title="Toggle Mesh Wireframe"
            className={`w-9 h-9 rounded flex items-center justify-center cursor-pointer border transition-colors ${
              profile.wireframe
                ? 'bg-amber-900/70 border-amber-400 text-amber-100'
                : 'bg-[#1a1f2b] border-[#3d362d] text-[#c8b99f] hover:border-amber-400'
            }`}
          >
            <GridIcon className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              const next = !profile.showParticles;
              soundEngine.playToggle(next);
              patchProfile({ showParticles: next });
            }}
            aria-pressed={profile.showParticles}
            title="Toggle Orbital Embers & Aura"
            className={`w-9 h-9 rounded flex items-center justify-center cursor-pointer border transition-colors ${
              profile.showParticles
                ? 'bg-emerald-900/70 border-emerald-400 text-emerald-100'
                : 'bg-[#1a1f2b] border-[#3d362d] text-[#c8b99f] hover:border-amber-400'
            }`}
          >
            <Sparkles className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              resetCamera();
            }}
            title="Reset Orbit Camera"
            className="w-9 h-9 rounded flex items-center justify-center cursor-pointer border bg-[#1a1f2b] border-[#3d362d] text-[#c8b99f] hover:border-amber-400"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Top-Right Compact Rig Info Card (No backdrop-blur, concise) */}
        {selectedCard && (
          <div className="absolute right-3 top-3 z-10 bg-[#12161f]/90 border border-[#53432d] rounded-lg px-3 py-2 text-right pointer-events-none">
            <div className="font-display text-xs font-bold tracking-wider" style={{ color: elementAccent }}>
              {selectedCard.name}
            </div>
            <div className="text-[10.5px] text-[#c8b99f]">
              ATK {selectedCard.attack} · HP {selectedCard.health} · {activeTrackId}
            </div>
          </div>
        )}

        {/* Bottom-Right Collapsible Timeline Toggle */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setTimelineOpen((v) => !v);
          }}
          className="absolute right-3 bottom-3 z-10 px-3 py-1.5 rounded-md border border-[#6e5536] bg-[#141821]/95 text-[11px] font-display font-bold tracking-wider text-amber-100 hover:border-amber-400 flex items-center gap-1.5 cursor-pointer shadow-lg"
        >
          {timelineOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          {timelineOpen ? 'Hide Timeline Dock' : 'Show Timeline Dock'}
        </button>
      </div>

      {/* Collapsible Bottom Keyframe Timeline & Pose Inspector Dock */}
      {timelineOpen && activeTrack && (
        <div className="fantasy-panel rounded-xl p-4 space-y-4 border border-[#5f4a2e]">
          {/* Transport + Track Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3a2f22] pb-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setIsPlaying((p) => !p);
                }}
                className="btn-bronze-gold px-3 py-1.5 rounded text-xs font-display font-bold tracking-wider flex items-center gap-1.5 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>

              {RIG_TRACK_IDS.map((trackId) => {
                const active = trackId === activeTrackId;
                return (
                  <button
                    key={trackId}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveTrackId(trackId);
                      setPlayheadSec(0);
                    }}
                    className={`px-3 py-1.5 rounded border text-xs font-display font-bold tracking-wider cursor-pointer transition-colors ${
                      active
                        ? 'border-cyan-400 bg-cyan-950/70 text-cyan-100'
                        : 'border-[#4c3b28] bg-[#171b24] text-[#cbb89a] hover:border-amber-400'
                    }`}
                  >
                    {trackId}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-nums text-xs text-amber-200">
                {playheadSec.toFixed(2)}s / {activeTrack.durationSec.toFixed(2)}s
              </span>
              <button
                type="button"
                onClick={handleAddKeyframeAtPlayhead}
                className="px-2.5 py-1.5 rounded border border-emerald-500/60 bg-emerald-950/60 text-emerald-100 text-xs font-display font-bold tracking-wider flex items-center gap-1 cursor-pointer hover:brightness-110"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Keyframe
              </button>
              <button
                type="button"
                disabled={sortedKeyframes.length <= 2}
                onClick={handleDeleteSelectedKeyframe}
                className="px-2.5 py-1.5 rounded border border-rose-500/50 bg-rose-950/50 text-rose-200 text-xs font-display font-bold tracking-wider flex items-center gap-1 cursor-pointer disabled:opacity-40"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
              <button
                type="button"
                onClick={handleResetActiveTrack}
                className="px-2.5 py-1.5 rounded border border-[#5f4a2e] bg-[#1a1d26] text-[#cbb89a] text-xs font-display font-bold tracking-wider cursor-pointer hover:border-amber-400"
              >
                Reset Track
              </button>
            </div>
          </div>

          {/* Multi-Track Scrub Timeline */}
          <div className="space-y-2 bg-[#0d1017] border border-[#3a3126] rounded-lg p-3">
            {/* Playhead Scrub Range */}
            <div className="flex items-center gap-3">
              <span className="w-28 text-[11px] font-display font-bold tracking-wider text-[#d9ccb4] shrink-0">
                PLAYHEAD
              </span>
              <input
                type="range"
                min={0}
                max={activeTrack.durationSec}
                step={0.01}
                value={Math.min(activeTrack.durationSec, playheadSec)}
                onChange={(e) => {
                  setIsPlaying(false);
                  setPlayheadSec(Number(e.target.value));
                }}
                aria-label="Animation Playhead Scrub"
                className="fantasy-slider flex-1 cursor-pointer"
              />
            </div>

            {/* Keyframe Marker Rows for All 4 Tracks */}
            {RIG_TRACK_IDS.map((trackId) => {
              const t = profile.tracks[trackId];
              const isRowActive = trackId === activeTrackId;
              return (
                <div
                  key={trackId}
                  className={`flex items-center gap-3 py-1.5 px-2 rounded transition-colors ${
                    isRowActive ? 'bg-[#1a2230] border border-cyan-500/40' : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveTrackId(trackId);
                    }}
                    className="w-28 text-left text-[11px] font-display font-bold tracking-wider text-[#f3cf88] truncate cursor-pointer shrink-0"
                  >
                    {trackId}
                  </button>

                  <div className="relative flex-1 h-6 bg-[#0a0c11] border border-[#2c3342] rounded">
                    {/* Playhead Needle on active track */}
                    {isRowActive && (
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-amber-400 pointer-events-none z-10"
                        style={{
                          left: `${Math.min(100, (playheadSec / Math.max(0.1, t.durationSec)) * 100)}%`,
                        }}
                      />
                    )}
                    {t.keyframes.map((kf) => {
                      const pct = Math.max(
                        1,
                        Math.min(99, (kf.timeSec / Math.max(0.1, t.durationSec)) * 100)
                      );
                      const isSelected = isRowActive && selectedKeyframe?.id === kf.id;
                      return (
                        <button
                          key={kf.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setActiveTrackId(trackId);
                            setSelectedKeyframeId(kf.id);
                            setIsPlaying(false);
                            setPlayheadSec(kf.timeSec);
                          }}
                          title={`${kf.eventLabel ?? 'Keyframe'} @ ${kf.timeSec.toFixed(2)}s (${kf.easing})`}
                          style={{ left: `${pct}%` }}
                          className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rotate-45 border cursor-pointer transition-transform ${
                            isSelected
                              ? 'bg-cyan-400 border-white scale-125 z-20'
                              : 'bg-amber-500 border-amber-200 hover:scale-110 z-10'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Selected Keyframe Properties & Bone Pose Sliders */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Keyframe & Model/Material Controls */}
            <div className="fantasy-inset rounded-lg p-3 space-y-3">
              <div className="text-xs font-display font-bold tracking-wider text-cyan-200 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" />
                KEYFRAME &amp; RIG SETTINGS
              </div>

              {selectedKeyframe && (
                <div className="space-y-2 border-b border-[#3a2f22] pb-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#c8b99f]">Time (sec)</span>
                    <input
                      type="number"
                      min={0}
                      max={activeTrack.durationSec}
                      step={0.05}
                      value={selectedKeyframe.timeSec}
                      onChange={(e) => {
                        const v = Math.max(0, Math.min(activeTrack.durationSec, Number(e.target.value) || 0));
                        updateSelectedKeyframeMeta({ timeSec: v });
                        setPlayheadSec(v);
                      }}
                      className="w-20 bg-[#0d1016] border border-[#5d472c] rounded px-2 py-1 text-right font-mono-nums text-amber-200"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#c8b99f]">Easing Curve</span>
                    <select
                      value={selectedKeyframe.easing}
                      onChange={(e) => updateSelectedKeyframeMeta({ easing: e.target.value as RigEasingMode })}
                      className="bg-[#0d1016] border border-[#5d472c] rounded px-2 py-1 text-amber-100"
                    >
                      {EASING_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#c8b99f]">Cue Label</span>
                    <input
                      type="text"
                      value={selectedKeyframe.eventLabel ?? ''}
                      onChange={(e) => updateSelectedKeyframeMeta({ eventLabel: e.target.value })}
                      placeholder="e.g. Strike Impact"
                      className="w-36 bg-[#0d1016] border border-[#5d472c] rounded px-2 py-1 text-[#f3ead8]"
                    />
                  </div>
                </div>
              )}

              {/* Global Model Scale / Rim / Metalness */}
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#d9ccb4]">Creature Scale</span>
                    <span className="font-mono-nums text-amber-200">{(profile.modelScale ?? 1).toFixed(2)}x</span>
                  </div>
                  <input
                    type="range"
                    min={0.7}
                    max={1.45}
                    step={0.05}
                    value={profile.modelScale ?? 1}
                    onChange={(e) => patchProfile({ modelScale: Number(e.target.value) })}
                    className="fantasy-slider w-full cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#d9ccb4]">Core &amp; Rim Emissive</span>
                    <span className="font-mono-nums text-amber-200">{(profile.rimIntensity ?? 1.1).toFixed(2)}x</span>
                  </div>
                  <input
                    type="range"
                    min={0.4}
                    max={2.4}
                    step={0.05}
                    value={profile.rimIntensity ?? 1.1}
                    onChange={(e) => patchProfile({ rimIntensity: Number(e.target.value) })}
                    className="fantasy-slider w-full cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#d9ccb4]">Armor Metalness Bias</span>
                    <span className="font-mono-nums text-amber-200">{(profile.metalnessBias ?? 0).toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min={-0.3}
                    max={0.35}
                    step={0.05}
                    value={profile.metalnessBias ?? 0}
                    onChange={(e) => patchProfile({ metalnessBias: Number(e.target.value) })}
                    className="fantasy-slider w-full cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* 15 Bone Joint Pose Sliders */}
            <div className="lg:col-span-2 fantasy-inset rounded-lg p-3">
              <div className="text-xs font-display font-bold tracking-wider text-[#f3cf88] mb-2">
                BONE POSE CHANNELS ({selectedKeyframe?.eventLabel || selectedKeyframe?.id || 'Active'})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2">
                {POSE_SLIDER_DEFS.map((slider) => {
                  const val = inspectedPose[slider.key] ?? 0;
                  return (
                    <div key={slider.key}>
                      <div className="flex justify-between text-[10.5px]">
                        <span className="text-[#d9ccb4] truncate">{slider.label}</span>
                        <span className="font-mono-nums text-amber-200">{val.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min={slider.min}
                        max={slider.max}
                        step={slider.step}
                        value={val}
                        onChange={(e) => updateSelectedKeyframePose(slider.key, Number(e.target.value))}
                        aria-label={slider.label}
                        className="fantasy-slider w-full cursor-pointer"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Architecture Blueprints Modal showcasing attached design artifacts */}
      {artifactsModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85"
          role="dialog"
          aria-modal="true"
          aria-label="Web-Native 3D Architecture Blueprints"
        >
          <div className="w-full max-w-5xl max-h-[90dvh] overflow-y-auto fantasy-panel rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#4c3b28] pb-3">
              <h3 className="font-display text-base sm:text-lg font-bold tracking-wider text-[#f5cf87]">
                ABYSSAL LEGENDS — WEB-NATIVE 3D &amp; VFX ARCHITECTURE ARTIFACTS
              </h3>
              <button
                type="button"
                onClick={() => setArtifactsModalOpen(false)}
                className="w-8 h-8 rounded bg-[#99382f] text-white flex items-center justify-center cursor-pointer"
                aria-label="Close Architecture Blueprints"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5">
              <div className="space-y-2">
                <div className="text-xs font-display font-bold tracking-wider text-cyan-200">
                  1. RIGGING WORKSPACE, FULL-ANGLE 3D BATTLEPLAY &amp; SHADER PIPELINE
                </div>
                <img
                  src="/assets/aistudio/image_91cfa1a6.png"
                  alt="Abyssal Legends 3D Modeling, Dynamic 3D Gameplay, and VFX Shader Pipeline"
                  className="w-full rounded-lg border border-[#5d472c]"
                />
              </div>

              <div className="space-y-2">
                <div className="text-xs font-display font-bold tracking-wider text-amber-200">
                  2. WEB-NATIVE GRAPHICS, GAMEPLAY &amp; KTX2 ASSET STACK
                </div>
                <img
                  src="/assets/aistudio/image_be6420ed.png"
                  alt="Abyssal Legends Web-Native Library Stack"
                  className="w-full rounded-lg border border-[#5d472c]"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
