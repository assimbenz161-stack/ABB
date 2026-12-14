import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from 'react';
import * as THREE from 'three/webgpu';
import type {
  AdvancedGraphicsSettings,
  CardData,
  GameSettings,
} from '../types/game';
import { getCardSummonPowerCost, type BattleGridState } from '../game/battleGridLogic';
import { DEFAULT_ADVANCED_GRAPHICS, DEFAULT_ARENA_EXPLORE } from '../game/cardLogic';
import {
  createBattlePipeline,
  getShadowMapResolution,
  type BattlePipelineController,
} from './rendererFactory';
import { BattleTextureManager } from './textureManager';
import { CardMeshPool, type PooledCard3D } from './cardMeshPool';
import { GpuParticleSystem } from './gpuParticles';
import type {
  BattleVfxHandle,
  BeamTriggerPayload,
  ChargeUpPayload,
} from '../components/BattleVfxCanvas';

export interface BattleScene3DProps {
  grid: BattleGridState;
  allCards: CardData[];
  cachedArtMap: Record<string, string>;
  settings: GameSettings;
  phase: 'player' | 'enemy';
  introActive: boolean;
  selectedAttackerSlot: number | null;
  selectedHandIdx: number | null;
  hoveredHandIdx: number | null;
  hitSlot: { side: 'player' | 'enemy'; slot: number } | null;
  attackingSlot: { side: 'player' | 'enemy'; slot: number } | null;
  summoningKeys: Record<string, boolean>;
  handDrag: {
    index: number;
    card: CardData;
    x: number;
    y: number;
    tiltX: number;
    tiltY: number;
    hoverSlot: number | null;
  } | null;
  dragSource: { type: 'hand'; index: number } | { type: 'board'; slot: number } | null;
  playerSlotRefs: React.MutableRefObject<(HTMLElement | null)[]>;
  enemySlotRefs: React.MutableRefObject<(HTMLElement | null)[]>;
  handRef: React.RefObject<HTMLDivElement | null>;
  enemyHandRef: React.RefObject<HTMLDivElement | null>;
  playerDeckRef: React.RefObject<HTMLDivElement | null>;
  enemyDeckRef: React.RefObject<HTMLDivElement | null>;
  vfxOverlayRef?: React.RefObject<BattleVfxHandle | null>;
  on3dStateChange?: (cards3dActive: boolean, scene3dActive: boolean) => void;
}

interface ArenaDecor {
  group: THREE.Group;
  keyLight: THREE.DirectionalLight;
  leftTorch: THREE.PointLight;
  rightTorch: THREE.PointLight;
  rimLight: THREE.PointLight;
  medallionHalo: THREE.Mesh;
  dispose: () => void;
}

const CAMERA_Z = 24;
const CAMERA_FOV = 36;
const CARD_BASE_W = 1.0;
const CARD_BASE_H = 1.38;

export const BattleScene3D = forwardRef<BattleVfxHandle, BattleScene3DProps>((props, ref) => {
  const {
    grid,
    allCards,
    cachedArtMap,
    settings,
    phase,
    introActive,
    selectedAttackerSlot,
    selectedHandIdx,
    hoveredHandIdx,
    hitSlot,
    attackingSlot,
    summoningKeys,
    handDrag,
    dragSource,
    playerSlotRefs,
    enemySlotRefs,
    handRef,
    enemyHandRef,
    playerDeckRef,
    enemyDeckRef,
    on3dStateChange,
  } = props;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const latestPropsRef = useRef(props);
  latestPropsRef.current = props;

  const graphics: AdvancedGraphicsSettings =
    settings.advancedGraphics ?? DEFAULT_ADVANCED_GRAPHICS;

  const pipelineRef = useRef<BattlePipelineController | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const particlesRef = useRef<GpuParticleSystem | null>(null);
  const decorRef = useRef<ArenaDecor | null>(null);
  const poolRef = useRef<CardMeshPool | null>(null);
  const texManagerRef = useRef<BattleTextureManager | null>(null);
  const shakeImpulseRef = useRef(0);
  const prevHitKeyRef = useRef<string>('');
  const prevSummonKeysRef = useRef<Set<string>>(new Set());

  // Reusable math scratch objects & cached lookups (zero per-frame allocations)
  const libByIdMap = useMemo(() => {
    const map = new Map<string, CardData>();
    for (const c of allCards) map.set(c.id, c);
    return map;
  }, [allCards]);
  const libByIdRef = useRef(libByIdMap);
  libByIdRef.current = libByIdMap;

  const viewportRef = useRef({
    w: typeof window !== 'undefined' ? window.innerWidth || 1280 : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight || 720 : 720,
  });
  const scratchVecA = useRef(new THREE.Vector3());
  const scratchVecB = useRef(new THREE.Vector3());
  const scratchPointer = useRef({ nx: 0, ny: 0, sx: 0, sy: 0 });
  const activeKeySetRef = useRef(new Set<string>());

  const screenToWorld = (
    sx: number,
    sy: number,
    targetZ: number,
    out: THREE.Vector3
  ): THREE.Vector3 => {
    const cam = cameraRef.current;
    const { w, h } = viewportRef.current;
    if (!cam) return out.set(0, 0, targetZ);
    const dist = Math.max(1, cam.position.z - targetZ);
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov * 0.5)) * dist;
    const halfW = halfH * cam.aspect;
    const ndcX = (sx / w) * 2 - 1;
    const ndcY = -(sy / h) * 2 + 1;
    out.set(cam.position.x + ndcX * halfW, cam.position.y + ndcY * halfH, targetZ);
    return out;
  };

  const screenSizeToWorldScale = (
    pxW: number,
    pxH: number,
    targetZ: number
  ): { sx: number; sy: number } => {
    const cam = cameraRef.current;
    const h = viewportRef.current.h;
    if (!cam) return { sx: 1.8, sy: 1.8 };
    const dist = Math.max(1, cam.position.z - targetZ);
    const worldHeightAtZ = 2 * Math.tan(THREE.MathUtils.degToRad(cam.fov * 0.5)) * dist;
    const pxToWorld = worldHeightAtZ / h;
    return {
      sx: (pxW * pxToWorld) / CARD_BASE_W,
      sy: (pxH * pxToWorld) / CARD_BASE_H,
    };
  };

  useImperativeHandle(ref, () => ({
    triggerChargeUp: (payload: ChargeUpPayload) => {
      const ps = particlesRef.current;
      if (!ps) return;
      screenToWorld(payload.x, payload.y, 0.4, scratchVecA.current);
      ps.spawnChargeUp(
        scratchVecA.current.x,
        scratchVecA.current.y,
        scratchVecA.current.z,
        payload.color,
        payload.secondary
      );
    },
    triggerBeam: (payload: BeamTriggerPayload) => {
      const ps = particlesRef.current;
      if (!ps) return;
      screenToWorld(payload.fromX, payload.fromY, 0.5, scratchVecA.current);
      screenToWorld(payload.toX, payload.toY, 0.5, scratchVecB.current);
      ps.spawnSpellBeam(
        scratchVecA.current,
        scratchVecB.current,
        payload.beamColor,
        payload.beamSecondary,
        payload.vfxType
      );
      const shakeBase = payload.isCrit ? 0.36 : 0.2;
      shakeImpulseRef.current = Math.min(
        0.55,
        shakeImpulseRef.current + shakeBase * (latestPropsRef.current.settings.advancedGraphics?.cameraMicroShake ?? 1)
      );
    },
    spawnShockwave: (x: number, y: number, color = '#fbbf24') => {
      const ps = particlesRef.current;
      if (!ps) return;
      screenToWorld(x, y, 0.35, scratchVecA.current);
      ps.spawnShockwave(
        scratchVecA.current.x,
        scratchVecA.current.y,
        scratchVecA.current.z,
        color
      );
      shakeImpulseRef.current = Math.min(
        0.45,
        shakeImpulseRef.current + 0.12 * (latestPropsRef.current.settings.advancedGraphics?.cameraMicroShake ?? 1)
      );
    },
    spawnSummonPuff: (x: number, y: number, color = '#38bdf8', secondary = '#fde047') => {
      const ps = particlesRef.current;
      if (!ps) return;
      screenToWorld(x, y, 0.3, scratchVecA.current);
      ps.spawnSummonBurst(
        scratchVecA.current.x,
        scratchVecA.current.y,
        scratchVecA.current.z,
        color,
        secondary
      );
      shakeImpulseRef.current = Math.min(
        0.4,
        shakeImpulseRef.current + 0.16 * (latestPropsRef.current.settings.advancedGraphics?.cameraMicroShake ?? 1)
      );
    },
    spawnDrawTrail: (sx: number, sy: number, ex: number, ey: number, color = '#38bdf8', secondary = '#fde047') => {
      const ps = particlesRef.current;
      if (!ps) return;
      screenToWorld(sx, sy, 0.45, scratchVecA.current);
      screenToWorld(ex, ey, 0.85, scratchVecB.current);
      ps.spawnDrawTrail(scratchVecA.current, scratchVecB.current, color, secondary);
    },
    spawnFloatingText: () => {
      // Handled crisply by BattleVfxCanvas text overlay
    },
  }));

  // Trigger micro-shake on hitSlot transitions
  useEffect(() => {
    const key = hitSlot ? `${hitSlot.side}:${hitSlot.slot}` : '';
    if (key && key !== prevHitKeyRef.current) {
      shakeImpulseRef.current = Math.min(
        0.52,
        shakeImpulseRef.current + 0.24 * (graphics.cameraMicroShake ?? 1)
      );
    }
    prevHitKeyRef.current = key;
  }, [hitSlot, graphics.cameraMicroShake]);

  // Main WebGPU / WebGL2 initialization & render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    let rafId = 0;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x07080d, 0.017);
    sceneRef.current = scene;

    const w = typeof window !== 'undefined' ? window.innerWidth || 1280 : 1280;
    const h = typeof window !== 'undefined' ? window.innerHeight || 720 : 720;
    viewportRef.current.w = w;
    viewportRef.current.h = h;
    const initExplore = latestPropsRef.current.settings.arenaExplore ?? DEFAULT_ARENA_EXPLORE;
    const camera = new THREE.PerspectiveCamera(initExplore.cameraFov ?? CAMERA_FOV, w / h, 0.5, 140);
    camera.position.set(0, 0, initExplore.cameraDistance ?? CAMERA_Z);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const texManager = new BattleTextureManager(graphics.ktx2Compression);
    texManagerRef.current = texManager;

    const cardGroup = new THREE.Group();
    scene.add(cardGroup);
    let pool: CardMeshPool | null = null;
    const getOrCreatePool = (): CardMeshPool => {
      if (!pool) {
        pool = new CardMeshPool(cardGroup, texManager);
        poolRef.current = pool;
      }
      return pool;
    };
    if (graphics.card3dMeshes) {
      getOrCreatePool();
    }

    const particles = new GpuParticleSystem(scene, texManager);
    particles.configure(graphics.gpuParticles, graphics.particleDensity);
    particlesRef.current = particles;

    // Dark-fantasy lighting rig + delicate center aura ring (no opaque blocks over the painted cavern backdrop)
    const buildArenaDecor = (shadowRes: number): ArenaDecor => {
      const group = new THREE.Group();
      scene.add(group);

      // Subtle translucent rune halo aligned behind the battlefield center seal
      const medGeo = new THREE.RingGeometry(0.92, 1.0, 64);
      const medMat = new THREE.MeshBasicMaterial({
        color: 0xd97706,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      const medallionHalo = new THREE.Mesh(medGeo, medMat);
      medallionHalo.position.set(0, 0.1, -0.35);
      group.add(medallionHalo);

      // Moody 3-Point + Flickering Torch Lighting for sculpted metallic card bevels
      const hemi = new THREE.HemisphereLight(0x526488, 0x120c09, 0.48);
      group.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xffe0b5, 1.75);
      keyLight.position.set(4.5, 6.5, 16);
      keyLight.castShadow = shadowRes > 0;
      if (shadowRes > 0) {
        keyLight.shadow.mapSize.set(shadowRes, shadowRes);
        keyLight.shadow.camera.near = 2;
        keyLight.shadow.camera.far = 36;
        keyLight.shadow.camera.left = -15;
        keyLight.shadow.camera.right = 15;
        keyLight.shadow.camera.top = 10;
        keyLight.shadow.camera.bottom = -10;
        keyLight.shadow.bias = -0.0005;
      }
      group.add(keyLight);

      const leftTorch = new THREE.PointLight(0xf97316, 11, 24, 1.6);
      leftTorch.position.set(-10.5, 0.8, 3.8);
      group.add(leftTorch);

      const rightTorch = new THREE.PointLight(0xf97316, 11, 24, 1.6);
      rightTorch.position.set(10.5, 0.8, 3.8);
      group.add(rightTorch);

      const rimLight = new THREE.PointLight(0x7c3aed, 8, 26, 1.5);
      rimLight.position.set(0, 8.2, 4.5);
      group.add(rimLight);

      return {
        group,
        keyLight,
        leftTorch,
        rightTorch,
        rimLight,
        medallionHalo,
        dispose: () => {
          scene.remove(group);
          medGeo.dispose();
          medMat.dispose();
        },
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      const vw = viewportRef.current.w || 1;
      const vh = viewportRef.current.h || 1;
      scratchPointer.current.sx = e.clientX;
      scratchPointer.current.sy = e.clientY;
      scratchPointer.current.nx = (e.clientX / vw) * 2 - 1;
      scratchPointer.current.ny = (e.clientY / vh) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 720;
      viewportRef.current.w = vw;
      viewportRef.current.h = vh;
      const curG = latestPropsRef.current.settings.advancedGraphics ?? DEFAULT_ADVANCED_GRAPHICS;
      pipelineRef.current?.resize(vw, vh, curG);
    };
    window.addEventListener('resize', onResize);

    const start = async () => {
      const curProps = latestPropsRef.current;
      const curG = curProps.settings.advancedGraphics ?? DEFAULT_ADVANCED_GRAPHICS;
      const pipeline = await createBattlePipeline({
        canvas,
        scene,
        camera,
        graphics: curG,
        width: w,
        height: h,
      });

      if (cancelled) {
        pipeline?.dispose();
        return;
      }

      if (!pipeline) {
        on3dStateChange?.(false, false);
        return;
      }

      pipelineRef.current = pipeline;
      texManager.attachRenderer(pipeline.renderer, curG.ktx2Compression);

      const shadowRes = getShadowMapResolution(curG.shadowQuality, pipeline.isSoftwareGl);
      const decor = buildArenaDecor(shadowRes);
      decor.group.visible = curG.arena3dAtmosphere;
      decorRef.current = decor;

      on3dStateChange?.(curG.card3dMeshes, true);

      let lastTs = performance.now();
      let accumulatorMs = 0;

      const tick = (now: number) => {
        if (cancelled) return;
        rafId = requestAnimationFrame(tick);

        const p = latestPropsRef.current;
        const g = p.settings.advancedGraphics ?? DEFAULT_ADVANCED_GRAPHICS;
        const explore = p.settings.arenaExplore ?? DEFAULT_ARENA_EXPLORE;
        const targetFps = g.targetFps;

        const elapsedMs = Math.min(80, Math.max(0, now - lastTs));
        lastTs = now;

        if (targetFps > 0) {
          const minStepMs = 1000 / targetFps;
          accumulatorMs += elapsedMs;
          if (accumulatorMs < minStepMs * 0.92) {
            return;
          }
          accumulatorMs = accumulatorMs % minStepMs;
        }

        const dt = Math.max(0.001, elapsedMs / 1000);
        const timeSec = now * 0.001;

        // 1. Update atmospheric lighting, subtle center halo, ambient embers, Arena Explore camera & micro-shake
        if (decorRef.current) {
          decorRef.current.group.visible = g.arena3dAtmosphere;
          if (g.arena3dAtmosphere) {
            const torchActive = explore.showTorchGlows;
            const torchScale = torchActive ? explore.torchIntensity : 0;
            const flickerL = (10.5 + Math.sin(timeSec * 5.2) * 1.8 + Math.sin(timeSec * 11.7) * 0.8) * torchScale;
            const flickerR = (10.5 + Math.cos(timeSec * 4.8) * 1.8 + Math.sin(timeSec * 9.3) * 0.8) * torchScale;
            decorRef.current.leftTorch.visible = torchActive;
            decorRef.current.rightTorch.visible = torchActive;
            decorRef.current.leftTorch.intensity = flickerL;
            decorRef.current.rightTorch.intensity = flickerR;
            decorRef.current.medallionHalo.visible = explore.showMedallionHalo;
            decorRef.current.medallionHalo.rotation.z = timeSec * 0.22;
            const medMat = decorRef.current.medallionHalo.material as THREE.MeshBasicMaterial;
            medMat.opacity = p.selectedAttackerSlot !== null ? 0.28 : 0.1 + Math.sin(timeSec * 2.0) * 0.04;

            if (g.gpuParticles && explore.ambientEmberRate > 0.01 && Math.random() < dt * 7.5 * Math.min(2, g.particleDensity) * explore.ambientEmberRate) {
              particles.spawnAmbientEmber();
            }
          }
        }

        if (Math.abs(camera.fov - explore.cameraFov) > 0.05) {
          camera.fov = explore.cameraFov;
          camera.updateProjectionMatrix();
        }
        const pitchRad = THREE.MathUtils.degToRad(explore.cameraPitchDeg);
        const yawRad = THREE.MathUtils.degToRad(explore.cameraYawDeg);
        const camDist = explore.cameraDistance || CAMERA_Z;
        const baseOrbitX = Math.sin(yawRad) * camDist * 0.42;
        const baseOrbitY = Math.sin(pitchRad) * camDist * 0.42;
        const baseOrbitZ = Math.max(8, camDist * Math.cos(yawRad * 0.5) * Math.cos(pitchRad * 0.5));
        const pStrength = explore.parallaxStrength;

        if (shakeImpulseRef.current > 0.001) {
          const s = shakeImpulseRef.current;
          camera.position.x = baseOrbitX + (Math.random() - 0.5) * s * 0.85 + scratchPointer.current.nx * 0.14 * pStrength;
          camera.position.y = baseOrbitY + (Math.random() - 0.5) * s * 0.65 - scratchPointer.current.ny * 0.1 * pStrength;
          camera.position.z += (baseOrbitZ - camera.position.z) * Math.min(1, dt * 8);
          shakeImpulseRef.current = Math.max(0, s - dt * 2.4);
        } else {
          const targetCamX = baseOrbitX + scratchPointer.current.nx * 0.14 * pStrength;
          const targetCamY = baseOrbitY - scratchPointer.current.ny * 0.1 * pStrength;
          camera.position.x += (targetCamX - camera.position.x) * Math.min(1, dt * 8);
          camera.position.y += (targetCamY - camera.position.y) * Math.min(1, dt * 8);
          camera.position.z += (baseOrbitZ - camera.position.z) * Math.min(1, dt * 8);
        }
        camera.lookAt(0, 0, 0);

        // 2. Sync 3D Beveled Card Meshes (skipped completely when disabled so 2D cards stay ultra-fast)
        const activeKeys = activeKeySetRef.current;
        if (g.card3dMeshes) {
          const activePool = getOrCreatePool();
          activeKeys.clear();
          const libById = libByIdRef.current;
          const resolveCard = (c: CardData) => libById.get(c.id) ?? c;

          const lerpFactor = Math.min(1, dt * 14);
          const shadowsEnabled = g.shadowQuality !== 'off';

          const syncBoardSide = (side: 'player' | 'enemy') => {
            const board = side === 'player' ? p.grid.playerBoard : p.grid.enemyBoard;
            const refs = side === 'player' ? p.playerSlotRefs.current : p.enemySlotRefs.current;

            for (let idx = 0; idx < board.length; idx++) {
              const unit = board[idx];
              const el = refs[idx];
              if (!unit || !el || p.introActive) continue;
              const rect = el.getBoundingClientRect();
              if (rect.width <= 0 || rect.height <= 0) continue;

              const cardKey = `board-${unit.uid}`;
              activeKeys.add(cardKey);
              const entry = activePool.acquire(cardKey);
              const libCard = resolveCard(unit.card);

              const isSelected = side === 'player' && p.selectedAttackerSlot === idx;
              const isAttacking = p.attackingSlot?.side === side && p.attackingSlot.slot === idx;
              const isHit = p.hitSlot?.side === side && p.hitSlot.slot === idx;
              const isSummoning = Boolean(p.summoningKeys[unit.uid]);

              // Trigger 3D slam impulse when newly summoned
              if (isSummoning && !prevSummonKeysRef.current.has(unit.uid)) {
                entry.slamOffsetZ = 2.9;
                entry.slamVelocity = -14;
              }

              if (Math.abs(entry.slamOffsetZ) > 0.005 || Math.abs(entry.slamVelocity) > 0.05) {
                const springF = -entry.slamOffsetZ * 120 - entry.slamVelocity * 14;
                entry.slamVelocity += springF * dt;
                entry.slamOffsetZ += entry.slamVelocity * dt;
                if (Math.abs(entry.slamOffsetZ) < 0.01 && Math.abs(entry.slamVelocity) < 0.1) {
                  entry.slamOffsetZ = 0;
                  entry.slamVelocity = 0;
                }
              }

              const baseZ = isSelected ? 0.65 : isAttacking ? 1.1 : 0.18;
              const targetZ = baseZ + Math.max(0, entry.slamOffsetZ);
              screenToWorld(
                rect.left + rect.width * 0.5,
                rect.top + rect.height * 0.5,
                targetZ,
                entry.targetPos
              );
              if (isAttacking) {
                entry.targetPos.y += side === 'player' ? 0.85 : -0.85;
              }
              if (isHit) {
                entry.targetPos.z -= 0.25;
              }

              const wScale = screenSizeToWorldScale(rect.width, rect.height, targetZ);
              const hoverBump = isSelected ? 1.07 : isAttacking ? 1.08 : 1.0;
              entry.targetScale.set(wScale.sx * hoverBump, wScale.sy * hoverBump, 1);

              const tiltFromHit = isHit ? 0.18 : 0;
              const tiltX = isAttacking ? (side === 'player' ? -0.22 : 0.22) : tiltFromHit;
              const tiltY = isSelected ? scratchPointer.current.nx * 0.18 : 0;
              entry.targetRot.set(tiltX, tiltY, isHit ? (Math.random() - 0.5) * 0.12 : 0);

              if (entry.currentPos.lengthSq() < 0.0001) {
                entry.currentPos.copy(entry.targetPos);
                entry.currentScale.copy(entry.targetScale);
              } else {
                entry.currentPos.lerp(entry.targetPos, lerpFactor);
                entry.currentScale.lerp(entry.targetScale, lerpFactor);
              }
              entry.currentRot.x += (entry.targetRot.x - entry.currentRot.x) * lerpFactor;
              entry.currentRot.y += (entry.targetRot.y - entry.currentRot.y) * lerpFactor;
              entry.currentRot.z += (entry.targetRot.z - entry.currentRot.z) * lerpFactor;

              entry.root.position.copy(entry.currentPos);
              entry.root.rotation.copy(entry.currentRot);
              entry.root.scale.copy(entry.currentScale);
              entry.artMat.uniforms.uTilt.value.set(
                entry.currentRot.y * 2.2 + scratchPointer.current.nx * 0.35,
                entry.currentRot.x * 2.2 - scratchPointer.current.ny * 0.35
              );

              const isValidEnemyTarget =
                side === 'enemy' &&
                p.phase === 'player' &&
                (p.selectedAttackerSlot !== null || p.dragSource?.type === 'board');

              activePool.syncCardVisuals(entry, {
                card: libCard,
                cachedArtMap: p.cachedArtMap,
                attack: unit.attack,
                health: unit.currentHealth,
                maxHealth: unit.maxHealth,
                power: libCard.power,
                isCommander: unit.isCommander,
                isSpent: unit.hasAttacked,
                isSelected,
                isValidTarget: isValidEnemyTarget,
                targetColor: 'red',
                hasActiveBuff: (unit.activeImpacts?.length ?? 0) > 0,
                isHand: false,
                parallaxDepth: g.cardParallaxDepth,
                foilEnabled: g.foilIridescence,
                foilIntensity: g.foilIntensity,
                edgeGlowEnabled: g.edgeGlowShaders,
                shadowsEnabled: shadowsEnabled && explore.showCardShadows,
                cardShadowOpacity: explore.cardShadowOpacity,
                uvDistortion: explore.uvDistortionStrength,
                uvRimGlow: explore.uvRimGlow,
              });
            }
          };

          syncBoardSide('enemy');
          syncBoardSide('player');

          const handEl = p.handRef.current;
          if (handEl && !p.introActive) {
            const wrappers = handEl.children;
            const count = p.grid.playerHand.length;
            const mid = (count - 1) / 2;

            for (let idx = 0; idx < count; idx++) {
              const card = p.grid.playerHand[idx];
              const el = wrappers[idx] as HTMLElement | undefined;
              if (!card || !el) continue;
              const isDraggedThis = p.handDrag?.index === idx;
              if (isDraggedThis || el.style.visibility === 'hidden') continue;

              const rect = el.getBoundingClientRect();
              if (rect.width <= 0 || rect.height <= 0) continue;

              const hKey = `hand-${card.id}-${idx}`;
              activeKeys.add(hKey);
              const entry = activePool.acquire(hKey);
              const libCard = resolveCard(card);

              const isHovered = p.phase === 'player' && p.hoveredHandIdx === idx;
              const isSelected = p.selectedHandIdx === idx;
              const cost = getCardSummonPowerCost(libCard, Boolean(p.settings.allCardsCostOnePower));
              const isPlayable = p.phase === 'player' && cost <= p.grid.playerPower;

              let partOffsetWorld = 0;
              if (g.handArc3d && p.hoveredHandIdx !== null && p.hoveredHandIdx !== idx) {
                const distFromHover = idx - p.hoveredHandIdx;
                partOffsetWorld = (distFromHover > 0 ? 1 : -1) * Math.max(0.18, 0.48 / Math.abs(distFromHover));
              }

              const targetZ = isHovered ? 1.55 : isSelected ? 1.15 : 0.35 + (count - Math.abs(idx - mid)) * 0.03;
              screenToWorld(
                rect.left + rect.width * 0.5,
                rect.top + rect.height * 0.5,
                targetZ,
                entry.targetPos
              );
              entry.targetPos.x += partOffsetWorld;
              if (isHovered) entry.targetPos.y += 0.22;

              const cardPxW = el.offsetWidth > 0 ? el.offsetWidth : rect.width;
              const cardPxH = el.offsetHeight > 0 ? el.offsetHeight : rect.height;

              const wScale = screenSizeToWorldScale(cardPxW, cardPxH, targetZ);
              const hoverMult = isHovered ? 1.12 : isSelected ? 1.07 : 1.0;
              entry.targetScale.set(wScale.sx * hoverMult, wScale.sy * hoverMult, 1);

              const fanZRot = g.handArc3d && !isHovered ? -(idx - mid) * 0.055 : 0;
              const hoverTiltY = isHovered ? scratchPointer.current.nx * 0.28 : 0;
              const hoverTiltX = isHovered ? -0.14 - scratchPointer.current.ny * 0.16 : -0.06;
              entry.targetRot.set(hoverTiltX, hoverTiltY, fanZRot);

              if (entry.currentPos.lengthSq() < 0.0001) {
                entry.currentPos.copy(entry.targetPos);
                entry.currentScale.copy(entry.targetScale);
              } else {
                entry.currentPos.lerp(entry.targetPos, lerpFactor);
                entry.currentScale.lerp(entry.targetScale, lerpFactor);
              }
              entry.currentRot.x += (entry.targetRot.x - entry.currentRot.x) * lerpFactor;
              entry.currentRot.y += (entry.targetRot.y - entry.currentRot.y) * lerpFactor;
              entry.currentRot.z += (entry.targetRot.z - entry.currentRot.z) * lerpFactor;

              entry.root.position.copy(entry.currentPos);
              entry.root.rotation.copy(entry.currentRot);
              entry.root.scale.copy(entry.currentScale);
              entry.artMat.uniforms.uTilt.value.set(
                entry.currentRot.y * 2.5 + scratchPointer.current.nx * 0.45,
                entry.currentRot.x * 2.5 - scratchPointer.current.ny * 0.45
              );

              activePool.syncCardVisuals(entry, {
                card: libCard,
                cachedArtMap: p.cachedArtMap,
                attack: libCard.attack,
                health: libCard.health,
                maxHealth: libCard.health,
                power: cost,
                isPlayable,
                isSelected,
                hideName: Boolean(p.settings.disableNameInHand),
                isHand: true,
                parallaxDepth: g.cardParallaxDepth,
                foilEnabled: g.foilIridescence,
                foilIntensity: g.foilIntensity,
                edgeGlowEnabled: g.edgeGlowShaders,
                shadowsEnabled: shadowsEnabled && explore.showCardShadows,
                cardShadowOpacity: explore.cardShadowOpacity,
                uvDistortion: explore.uvDistortionStrength,
                uvRimGlow: explore.uvRimGlow,
              });
            }
          }

          prevSummonKeysRef.current.clear();
          for (const k in p.summoningKeys) {
            if (p.summoningKeys[k]) prevSummonKeysRef.current.add(k);
          }

          activePool.releaseAllUnused(activeKeys, g.dissolveShaders);
          activePool.updateDissolves(dt);
        } else if (pool) {
          if (activeKeys.size > 0) {
            activeKeys.clear();
            pool.releaseAllUnused(activeKeys, false);
          }
          pool.updateDissolves(dt);
        }

        // 3. Update 3D Targeting Spline & Reticle (+ z-40 overlay mirror above empty slots)
        let splineActive = false;
        let splineColor = 0xfde047;
        let splineCssColor = '#fde047';
        let sFromX = 0;
        let sFromY = 0;
        let sToX = 0;
        let sToY = 0;
        if (g.handArc3d && explore.showTargetingSpline && p.phase === 'player') {
          if (p.handDrag && p.handDrag.hoverSlot !== null) {
            const slotEl = p.playerSlotRefs.current[p.handDrag.hoverSlot];
            if (slotEl) {
              const r = slotEl.getBoundingClientRect();
              sFromX = p.handDrag.x;
              sFromY = p.handDrag.y;
              sToX = r.left + r.width * 0.5;
              sToY = r.top + r.height * 0.5;
              screenToWorld(sFromX, sFromY, 2.4, scratchVecA.current);
              screenToWorld(sToX, sToY, 0.35, scratchVecB.current);
              splineActive = true;
              splineColor = 0x38bdf8;
              splineCssColor = '#38bdf8';
            }
          } else if (p.selectedAttackerSlot !== null) {
            const atkEl = p.playerSlotRefs.current[p.selectedAttackerSlot];
            if (atkEl) {
              const r = atkEl.getBoundingClientRect();
              sFromX = r.left + r.width * 0.5;
              sFromY = r.top + r.height * 0.5;
              sToX = scratchPointer.current.sx;
              sToY = scratchPointer.current.sy;
              screenToWorld(sFromX, sFromY, 0.65, scratchVecA.current);
              screenToWorld(sToX, sToY, 0.45, scratchVecB.current);
              splineActive = true;
              splineColor = 0xfb7185;
              splineCssColor = '#fb7185';
            }
          } else if (p.dragSource?.type === 'board') {
            const atkEl = p.playerSlotRefs.current[p.dragSource.slot];
            if (atkEl) {
              const r = atkEl.getBoundingClientRect();
              sFromX = r.left + r.width * 0.5;
              sFromY = r.top + r.height * 0.5;
              sToX = scratchPointer.current.sx;
              sToY = scratchPointer.current.sy;
              screenToWorld(sFromX, sFromY, 0.5, scratchVecA.current);
              screenToWorld(sToX, sToY, 0.45, scratchVecB.current);
              splineActive = true;
              splineColor = 0xfbbf24;
              splineCssColor = '#fbbf24';
            }
          }
        }
        const isHoveringSummonSlot = Boolean(p.handDrag && p.handDrag.hoverSlot !== null);
        particles.updateTargetingSpline(
          false,
          scratchVecA.current,
          scratchVecB.current,
          splineColor,
          timeSec
        );
        // Always render targeting arc on foreground BattleVfxCanvas (z-[55]) above cards and empty slots
        p.vfxOverlayRef?.current?.setTargetingSpline?.(
          splineActive,
          sFromX,
          sFromY,
          sToX,
          sToY,
          splineCssColor,
          !isHoveringSummonSlot
        );

        // 4. Update GPU Particles & Render Frame
        particles.update(dt, camera);
        pipeline.renderFrame(scene, camera);
      };

      rafId = requestAnimationFrame(tick);
    };

    void start();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      particles.dispose();
      pool?.dispose();
      poolRef.current = null;
      decorRef.current?.dispose();
      decorRef.current = null;
      pipelineRef.current?.dispose();
      pipelineRef.current = null;
      texManager.dispose();
      texManagerRef.current = null;
      on3dStateChange?.(false, false);
    };
    // Recreate renderer only if backend preference or antialias setting changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [graphics.rendererBackend, graphics.antialias]);

  // Live update graphics settings without tearing down renderer
  useEffect(() => {
    const pipeline = pipelineRef.current;
    const scene = sceneRef.current;
    const camera = cameraRef.current;
    if (pipeline && scene && camera) {
      pipeline.updateSettings(graphics, scene, camera);
      on3dStateChange?.(graphics.card3dMeshes, true);
    }
    if (particlesRef.current) {
      particlesRef.current.configure(graphics.gpuParticles, graphics.particleDensity);
    }
    if (texManagerRef.current) {
      texManagerRef.current.setKtx2Enabled(graphics.ktx2Compression);
    }
    if (decorRef.current) {
      decorRef.current.group.visible = graphics.arena3dAtmosphere;
      const res = getShadowMapResolution(graphics.shadowQuality, pipeline?.isSoftwareGl ?? false);
      decorRef.current.keyLight.castShadow = res > 0;
      if (res > 0 && decorRef.current.keyLight.shadow.mapSize.width !== res) {
        decorRef.current.keyLight.shadow.mapSize.set(res, res);
        decorRef.current.keyLight.shadow.map?.dispose();
        decorRef.current.keyLight.shadow.map = null;
      }
    }
  }, [graphics, on3dStateChange]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="battle-scene-3d"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 w-full h-full z-[12]"
    />
  );
});

BattleScene3D.displayName = 'BattleScene3D';
