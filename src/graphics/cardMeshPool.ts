import * as THREE from 'three/webgpu';
import type { CardData } from '../types/game';
import {
  createCardArtNodeMaterial,
  createCardFrameNodeMaterial,
  type CardArtMaterialHandle,
  type CardFrameMaterialHandle,
} from './cardShaders';
import type { BattleTextureManager } from './textureManager';

// Forged dark-fantasy metallic border tones (never neon/pastel plastic)
const RARITY_FRAME_COLOR: Record<string, number> = {
  COMMON: 0x3b352f,
  UNCOMMON: 0x264436,
  RARE: 0x20385c,
  EPIC: 0x3f2459,
  LEGENDARY: 0x6b4718,
};

const ELEMENT_COLOR_HEX: Record<string, number> = {
  FIRE: 0xf97316,
  FROST: 0x38bdf8,
  ICE: 0x38bdf8,
  LIGHTNING: 0xfacc15,
  EARTH: 0x84cc16,
  LIGHT: 0xfde047,
  DARK: 0xa855f7,
  'POISON / DARK': 0x4ade80,
  PHYSICAL: 0x94a3b8,
};

export interface PooledCard3D {
  root: THREE.Group;
  shadowMesh: THREE.Mesh;
  frameMesh: THREE.Mesh;
  artMesh: THREE.Mesh;
  overlayMesh: THREE.Mesh;
  backMesh: THREE.Mesh;
  artMat: CardArtMaterialHandle;
  frameMat: CardFrameMaterialHandle;
  shadowMat: THREE.MeshBasicMaterial;
  overlayMat: THREE.MeshBasicMaterial;
  backMat: THREE.MeshStandardMaterial;
  inUse: boolean;
  key: string;
  lastArtSrc: string;
  lastOverlayTex: THREE.Texture | null;
  dissolveProgress: number;
  dissolving: boolean;
  slamVelocity: number;
  slamOffsetZ: number;
  currentPos: THREE.Vector3;
  targetPos: THREE.Vector3;
  currentRot: THREE.Euler;
  targetRot: THREE.Euler;
  currentScale: THREE.Vector3;
  targetScale: THREE.Vector3;
}

function createRoundedCardBevelGeometry(): THREE.ExtrudeGeometry {
  const w = 1.0;
  const h = 1.38;
  const r = 0.065;
  const hw = w / 2;
  const hh = h / 2;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.028,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.015,
    bevelThickness: 0.014,
  });
  geo.center();
  return geo;
}

export class CardMeshPool {
  private sharedShadowGeo: THREE.PlaneGeometry;
  private sharedFrameGeo: THREE.ExtrudeGeometry;
  private sharedArtGeo: THREE.PlaneGeometry;
  private sharedOverlayGeo: THREE.PlaneGeometry;
  private sharedBackGeo: THREE.PlaneGeometry;
  private pool: PooledCard3D[] = [];
  private texManager: BattleTextureManager;
  private sceneGroup: THREE.Group;

  constructor(sceneGroup: THREE.Group, texManager: BattleTextureManager) {
    this.sceneGroup = sceneGroup;
    this.texManager = texManager;
    this.sharedShadowGeo = new THREE.PlaneGeometry(1.18, 1.58, 1, 1);
    this.sharedFrameGeo = createRoundedCardBevelGeometry();
    this.sharedArtGeo = new THREE.PlaneGeometry(0.89, 1.25, 1, 1);
    this.sharedOverlayGeo = new THREE.PlaneGeometry(0.92, 1.30, 1, 1);
    this.sharedBackGeo = new THREE.PlaneGeometry(0.94, 1.32, 1, 1);
  }

  private allocateEntry(): PooledCard3D {
    const fallbackTex = this.texManager.getFallbackCardTexture();
    const noiseTex = this.texManager.getDissolveNoiseTexture();
    const backTex = this.texManager.getCardBackTexture({});
    const backBump = this.texManager.getCardBackBumpTexture();
    const shadowTex = this.texManager.getCardShadowTexture();

    const frameMat = createCardFrameNodeMaterial(noiseTex);
    const artMat = createCardArtNodeMaterial(fallbackTex, noiseTex);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    const overlayMat = new THREE.MeshBasicMaterial({
      map: fallbackTex,
      transparent: true,
      depthWrite: false,
    });
    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      bumpMap: backBump,
      bumpScale: 0.035,
      roughness: 0.48,
      metalness: 0.35,
    });

    const root = new THREE.Group();
    root.visible = false;

    const shadowMesh = new THREE.Mesh(this.sharedShadowGeo, shadowMat);
    shadowMesh.position.set(0.02, -0.04, -0.055);
    root.add(shadowMesh);

    const frameMesh = new THREE.Mesh(this.sharedFrameGeo, frameMat.material);
    frameMesh.castShadow = true;
    frameMesh.receiveShadow = true;
    root.add(frameMesh);

    const artMesh = new THREE.Mesh(this.sharedArtGeo, artMat.material);
    artMesh.position.z = 0.03;
    root.add(artMesh);

    const overlayMesh = new THREE.Mesh(this.sharedOverlayGeo, overlayMat);
    overlayMesh.position.z = 0.036;
    root.add(overlayMesh);

    const backMesh = new THREE.Mesh(this.sharedBackGeo, backMat);
    backMesh.rotation.y = Math.PI;
    backMesh.position.z = -0.03;
    root.add(backMesh);

    this.sceneGroup.add(root);

    const entry: PooledCard3D = {
      root,
      shadowMesh,
      frameMesh,
      artMesh,
      overlayMesh,
      backMesh,
      artMat,
      frameMat,
      shadowMat,
      overlayMat,
      backMat,
      inUse: false,
      key: '',
      lastArtSrc: '',
      lastOverlayTex: null,
      dissolveProgress: 0,
      dissolving: false,
      slamVelocity: 0,
      slamOffsetZ: 0,
      currentPos: new THREE.Vector3(),
      targetPos: new THREE.Vector3(),
      currentRot: new THREE.Euler(),
      targetRot: new THREE.Euler(),
      currentScale: new THREE.Vector3(1, 1, 1),
      targetScale: new THREE.Vector3(1, 1, 1),
    };
    this.pool.push(entry);
    return entry;
  }

  public acquire(key: string): PooledCard3D {
    let entry = this.pool.find((e) => e.inUse && e.key === key);
    if (entry) return entry;

    entry = this.pool.find((e) => !e.inUse && !e.dissolving);
    if (!entry) {
      entry = this.allocateEntry();
    }
    entry.inUse = true;
    entry.key = key;
    entry.dissolving = false;
    entry.dissolveProgress = 0;
    entry.artMat.uniforms.uDissolve.value = 0;
    entry.frameMat.uniforms.uDissolve.value = 0;
    entry.overlayMat.opacity = 1;
    entry.shadowMat.opacity = 0.78;
    entry.shadowMesh.visible = true;
    entry.root.visible = true;
    return entry;
  }

  public syncCardVisuals(
    entry: PooledCard3D,
    params: {
      card: CardData | null;
      faceDown?: boolean;
      cachedArtMap: Record<string, string>;
      attack: number;
      health: number;
      maxHealth: number;
      power: number;
      isCommander?: boolean;
      isSpent?: boolean;
      isPlayable?: boolean;
      isSelected?: boolean;
      isValidTarget?: boolean;
      targetColor?: 'red' | 'green' | 'blue' | 'purple';
      hasActiveBuff?: boolean;
      hideName?: boolean;
      isHand?: boolean;
      parallaxDepth: number;
      foilEnabled: boolean;
      foilIntensity: number;
      edgeGlowEnabled: boolean;
      shadowsEnabled: boolean;
      cardShadowOpacity?: number;
      uvDistortion?: number;
      uvRimGlow?: number;
    }
  ): void {
    const resolvedShadowOpacity = Math.max(0, Math.min(1, params.cardShadowOpacity ?? 0.78));
    entry.frameMesh.castShadow = params.shadowsEnabled && resolvedShadowOpacity > 0.02;
    entry.frameMesh.receiveShadow = params.shadowsEnabled;
    entry.shadowMesh.visible = params.shadowsEnabled && resolvedShadowOpacity > 0.01 && !entry.dissolving;
    if (!entry.dissolving) {
      entry.shadowMat.opacity = resolvedShadowOpacity;
    }

    if (params.faceDown || !params.card) {
      entry.artMesh.visible = false;
      entry.overlayMesh.visible = false;
      entry.backMesh.visible = true;
      const backTex = this.texManager.getCardBackTexture(params.cachedArtMap, (loaded) => {
        entry.backMat.map = loaded;
        entry.backMat.needsUpdate = true;
      });
      if (entry.backMat.map !== backTex) {
        entry.backMat.map = backTex;
        entry.backMat.needsUpdate = true;
      }
      entry.frameMat.uniforms.uFrameColor.value.setHex(0x2c241d);
      entry.frameMat.uniforms.uEdgeGlowIntensity.value = 0;
      entry.frameMat.uniforms.uDimSpent.value = 0;
      return;
    }

    entry.artMesh.visible = true;
    entry.overlayMesh.visible = true;
    entry.backMesh.visible = true;

    const card = params.card;
    const artSrc = this.texManager.resolveCardArtUrl(card, params.cachedArtMap);
    if (entry.lastArtSrc !== artSrc) {
      entry.lastArtSrc = artSrc;
      const initial = this.texManager.getOrLoadArtTexture(artSrc, (loaded) => {
        if (entry.lastArtSrc === artSrc) {
          entry.artMat.setArtTexture(loaded);
        }
      });
      entry.artMat.setArtTexture(initial);
    }

    const overlayTex = this.texManager.getCardOverlayTexture({
      name: card.name,
      rarity: card.rarity,
      element: card.element,
      power: params.power,
      attack: params.attack,
      health: params.health,
      maxHealth: params.maxHealth,
      isCommander: params.isCommander,
      isSpent: params.isSpent,
      hideName: params.hideName,
      isHand: params.isHand,
    });
    if (entry.lastOverlayTex !== overlayTex) {
      entry.lastOverlayTex = overlayTex;
      entry.overlayMat.map = overlayTex;
      entry.overlayMat.needsUpdate = true;
    }

    // Dark forged metallic border color
    const frameHex = params.isCommander
      ? 0x7c5319
      : RARITY_FRAME_COLOR[card.rarity] ?? 0x3b352f;
    entry.frameMat.uniforms.uFrameColor.value.setHex(frameHex);

    // Parallax depth, Cinema UV shaders & subtle Foil iridescence
    entry.artMat.uniforms.uParallaxDepth.value = params.parallaxDepth;
    entry.artMat.uniforms.uUvDistortion.value = Math.max(0, Math.min(2, params.uvDistortion ?? 0));
    entry.artMat.uniforms.uUvRimGlow.value = Math.max(0, Math.min(2, params.uvRimGlow ?? 1));
    const rarityFoilBase =
      card.rarity === 'LEGENDARY'
        ? 0.95
        : card.rarity === 'EPIC'
        ? 0.72
        : card.rarity === 'RARE'
        ? 0.48
        : card.rarity === 'UNCOMMON'
        ? 0.24
        : 0.06;
    entry.artMat.uniforms.uFoilStrength.value = params.foilEnabled
      ? rarityFoilBase * params.foilIntensity
      : 0;

    // Subtle elemental rim accent
    const elemHex = ELEMENT_COLOR_HEX[card.element] ?? 0xf59e0b;
    entry.artMat.uniforms.uElementColor.value.setHex(elemHex);
    entry.artMat.uniforms.uElementGlow.value = params.edgeGlowEnabled ? 0.07 : 0;

    // Restrained crisp edge highlight (Selected > Target > Playable > Buff)
    let glowHex = elemHex;
    let glowIntensity = 0;
    if (params.edgeGlowEnabled) {
      if (params.isSelected) {
        glowHex = 0xfbbf24;
        glowIntensity = 0.68;
      } else if (params.isValidTarget) {
        glowHex =
          params.targetColor === 'green'
            ? 0x34d399
            : params.targetColor === 'blue'
            ? 0x38bdf8
            : params.targetColor === 'purple'
            ? 0xc084fc
            : 0xfb7185;
        glowIntensity = 0.62;
      } else if (params.isPlayable) {
        glowHex = 0x38bdf8;
        glowIntensity = 0.34;
      } else if (params.hasActiveBuff) {
        glowHex = 0xfbbf24;
        glowIntensity = 0.26;
      }
    }

    entry.artMat.uniforms.uEdgeGlowColor.value.setHex(glowHex);
    entry.artMat.uniforms.uEdgeGlowIntensity.value = glowIntensity;
    entry.frameMat.uniforms.uEdgeGlowColor.value.setHex(glowHex);
    entry.frameMat.uniforms.uEdgeGlowIntensity.value = glowIntensity * 0.55;

    const spentVal = params.isSpent ? 1.0 : 0.0;
    entry.artMat.uniforms.uDimSpent.value = spentVal;
    entry.frameMat.uniforms.uDimSpent.value = spentVal;
  }

  public releaseAllUnused(activeKeys: Set<string>, dissolveEnabled: boolean): void {
    for (const entry of this.pool) {
      if (!entry.inUse) continue;
      if (!activeKeys.has(entry.key)) {
        entry.inUse = false;
        if (dissolveEnabled && entry.root.visible) {
          entry.dissolving = true;
          entry.dissolveProgress = 0.02;
        } else {
          entry.dissolving = false;
          entry.root.visible = false;
          entry.key = '';
        }
      }
    }
  }

  public updateDissolves(dt: number): void {
    for (const entry of this.pool) {
      if (!entry.dissolving) continue;
      entry.dissolveProgress += dt * 1.95;
      entry.artMat.uniforms.uDissolve.value = Math.min(1, entry.dissolveProgress);
      entry.frameMat.uniforms.uDissolve.value = Math.min(1, entry.dissolveProgress);
      entry.overlayMat.opacity = Math.max(0, 1 - entry.dissolveProgress * 1.35);
      entry.shadowMat.opacity = Math.max(0, 0.78 * (1 - entry.dissolveProgress * 1.4));
      entry.root.position.z += dt * 0.65;
      if (entry.dissolveProgress >= 1.02) {
        entry.dissolving = false;
        entry.dissolveProgress = 0;
        entry.root.visible = false;
        entry.key = '';
      }
    }
  }

  public dispose(): void {
    for (const entry of this.pool) {
      this.sceneGroup.remove(entry.root);
      entry.artMat.dispose();
      entry.frameMat.dispose();
      entry.shadowMat.dispose();
      entry.overlayMat.dispose();
      entry.backMat.dispose();
    }
    this.pool = [];
    this.sharedShadowGeo.dispose();
    this.sharedFrameGeo.dispose();
    this.sharedArtGeo.dispose();
    this.sharedOverlayGeo.dispose();
    this.sharedBackGeo.dispose();
  }
}
