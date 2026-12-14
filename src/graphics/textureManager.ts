import * as THREE from 'three/webgpu';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import type { CardData } from '../types/game';
import { BUNDLED_ART_URLS, BUNDLED_CARD_ART } from '../data/artRegistry';

const RARITY_ACCENT: Record<string, string> = {
  COMMON: '#94a3b8',
  UNCOMMON: '#4ade80',
  RARE: '#38bdf8',
  EPIC: '#c084fc',
  LEGENDARY: '#fbbf24',
};

const ELEMENT_HEX: Record<string, string> = {
  FIRE: '#f97316',
  FROST: '#38bdf8',
  ICE: '#38bdf8',
  LIGHTNING: '#facc15',
  EARTH: '#84cc16',
  LIGHT: '#fef08a',
  DARK: '#a855f7',
  'POISON / DARK': '#4ade80',
  PHYSICAL: '#cbd5e1',
};

export class BattleTextureManager {
  private renderer: THREE.WebGPURenderer | null = null;
  private textureLoader = new THREE.TextureLoader();
  private ktx2Loader: KTX2Loader | null = null;
  private ktx2Enabled = true;
  private maxAnisotropy = 4;

  private artCache = new Map<string, THREE.Texture>();
  private artPending = new Map<string, Promise<THREE.Texture>>();
  private badgeCache = new Map<string, { texture: THREE.CanvasTexture; lastUsed: number }>();
  private frameCounter = 0;

  private fallbackCardTex: THREE.CanvasTexture | null = null;
  private cardBackTex: THREE.Texture | null = null;
  private cardBackBumpTex: THREE.CanvasTexture | null = null;
  private stoneAlbedoTex: THREE.CanvasTexture | null = null;
  private stoneRoughnessTex: THREE.CanvasTexture | null = null;
  private dissolveNoiseTex: THREE.CanvasTexture | null = null;
  private particleGlowTex: THREE.CanvasTexture | null = null;
  private cardShadowTex: THREE.CanvasTexture | null = null;

  constructor(ktx2Compression = true) {
    this.ktx2Enabled = ktx2Compression;
    this.textureLoader.setCrossOrigin('anonymous');
  }

  public attachRenderer(renderer: THREE.WebGPURenderer, ktx2Compression: boolean): void {
    this.renderer = renderer;
    this.ktx2Enabled = ktx2Compression;
    const caps = (renderer as unknown as { capabilities?: { getMaxAnisotropy?: () => number } })
      .capabilities;
    const maxA = typeof caps?.getMaxAnisotropy === 'function' ? caps.getMaxAnisotropy() : 4;
    this.maxAnisotropy = Math.min(8, Math.max(1, maxA || 4));

    if (ktx2Compression && !this.ktx2Loader) {
      try {
        const loader = new KTX2Loader();
        loader.setTranscoderPath('/basis/');
        loader.detectSupport(renderer);
        this.ktx2Loader = loader;
      } catch {
        this.ktx2Loader = null;
      }
    }
  }

  public setKtx2Enabled(enabled: boolean): void {
    this.ktx2Enabled = enabled;
    if (enabled && this.renderer && !this.ktx2Loader) {
      this.attachRenderer(this.renderer, true);
    }
  }

  public getFallbackCardTexture(): THREE.CanvasTexture {
    if (this.fallbackCardTex) return this.fallbackCardTex;
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 356;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 256, 356);
    grad.addColorStop(0, '#1e1814');
    grad.addColorStop(0.5, '#120e0b');
    grad.addColorStop(1, '#221810');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 356);
    ctx.strokeStyle = 'rgba(212,163,89,0.45)';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, 228, 328);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    this.fallbackCardTex = tex;
    return tex;
  }

  public getOrLoadArtTexture(
    src: string,
    onReady?: (tex: THREE.Texture) => void
  ): THREE.Texture {
    if (!src) return this.getFallbackCardTexture();
    const existing = this.artCache.get(src);
    if (existing) {
      onReady?.(existing);
      return existing;
    }
    if (!this.artPending.has(src)) {
      const isKtx2 = /\.ktx2(\?|$)/i.test(src);
      const promise = new Promise<THREE.Texture>((resolve) => {
        if (isKtx2 && this.ktx2Enabled && this.ktx2Loader) {
          this.ktx2Loader.load(
            src,
            (tex) => {
              tex.colorSpace = THREE.SRGBColorSpace;
              tex.anisotropy = this.maxAnisotropy;
              tex.needsUpdate = true;
              this.artCache.set(src, tex);
              this.artPending.delete(src);
              resolve(tex);
            },
            undefined,
            () => {
              this.artPending.delete(src);
              resolve(this.getFallbackCardTexture());
            }
          );
          return;
        }
        this.textureLoader.load(
          src,
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = this.maxAnisotropy;
            tex.wrapS = THREE.ClampToEdgeWrapping;
            tex.wrapT = THREE.ClampToEdgeWrapping;
            tex.needsUpdate = true;
            this.artCache.set(src, tex);
            this.artPending.delete(src);
            resolve(tex);
          },
          undefined,
          () => {
            this.artPending.delete(src);
            resolve(this.getFallbackCardTexture());
          }
        );
      });
      this.artPending.set(src, promise);
    }
    void this.artPending.get(src)!.then((tex) => onReady?.(tex));
    return this.getFallbackCardTexture();
  }

  public resolveCardArtUrl(card: CardData, cachedArtMap: Record<string, string>): string {
    return (
      card.customArtUrl ||
      cachedArtMap[card.artKey] ||
      cachedArtMap[card.id] ||
      BUNDLED_CARD_ART[card.artKey] ||
      ''
    );
  }

  public getCardBackTexture(
    cachedArtMap: Record<string, string>,
    onReady?: (tex: THREE.Texture) => void
  ): THREE.Texture {
    const src = cachedArtMap['card-back'] || BUNDLED_ART_URLS.cardBack;
    if (src) {
      const tex = this.getOrLoadArtTexture(src, (loaded) => {
        this.cardBackTex = loaded;
        onReady?.(loaded);
      });
      if (tex !== this.getFallbackCardTexture()) {
        this.cardBackTex = tex;
        return tex;
      }
    }
    if (this.cardBackTex) return this.cardBackTex;
    // Procedural embossed dark-fantasy card back fallback while image loads
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 356;
    const ctx = canvas.getContext('2d')!;
    const bg = ctx.createRadialGradient(128, 178, 18, 128, 178, 210);
    bg.addColorStop(0, '#3a2717');
    bg.addColorStop(0.55, '#191311');
    bg.addColorStop(1, '#09080b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 256, 356);
    ctx.strokeStyle = '#b98945';
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, 232, 332);
    ctx.strokeStyle = 'rgba(245,190,85,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(128, 178, 56, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(128, 92);
    ctx.lineTo(164, 178);
    ctx.lineTo(128, 264);
    ctx.lineTo(92, 178);
    ctx.closePath();
    ctx.stroke();
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.maxAnisotropy;
    this.cardBackTex = tex;
    return tex;
  }

  public getCardBackBumpTexture(): THREE.CanvasTexture {
    if (this.cardBackBumpTex) return this.cardBackBumpTex;
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 356;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#303030';
    ctx.fillRect(0, 0, 256, 356);
    ctx.strokeStyle = '#d4d4d4';
    ctx.lineWidth = 8;
    ctx.strokeRect(12, 12, 232, 332);
    ctx.strokeStyle = '#b0b0b0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(128, 178, 62, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(128, 178, 34, 0, Math.PI * 2);
    ctx.stroke();
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.NoColorSpace;
    tex.needsUpdate = true;
    this.cardBackBumpTex = tex;
    return tex;
  }

  public getStoneSurfaceTextures(): { map: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
    if (this.stoneAlbedoTex && this.stoneRoughnessTex) {
      return { map: this.stoneAlbedoTex, roughnessMap: this.stoneRoughnessTex };
    }
    const size = 512;
    const albedo = document.createElement('canvas');
    albedo.width = size;
    albedo.height = size;
    const actx = albedo.getContext('2d')!;

    const rough = document.createElement('canvas');
    rough.width = size;
    rough.height = size;
    const rctx = rough.getContext('2d')!;

    actx.fillStyle = '#121115';
    actx.fillRect(0, 0, size, size);
    rctx.fillStyle = '#a8a8a8';
    rctx.fillRect(0, 0, size, size);

    // Deterministic stone grain & runic fissures
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < 420; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 4 + rand() * 34;
      const shade = Math.floor(14 + rand() * 20);
      actx.fillStyle = `rgba(${shade},${shade - 1},${shade + 3},0.35)`;
      actx.beginPath();
      actx.arc(x, y, r, 0, Math.PI * 2);
      actx.fill();

      const rShade = Math.floor(125 + rand() * 95);
      rctx.fillStyle = `rgba(${rShade},${rShade},${rShade},0.32)`;
      rctx.beginPath();
      rctx.arc(x, y, r, 0, Math.PI * 2);
      rctx.fill();
    }

    // Subtle carved tile grid
    actx.strokeStyle = 'rgba(0,0,0,0.45)';
    actx.lineWidth = 2;
    for (let g = 0; g <= size; g += 128) {
      actx.beginPath();
      actx.moveTo(g, 0);
      actx.lineTo(g, size);
      actx.stroke();
      actx.beginPath();
      actx.moveTo(0, g);
      actx.lineTo(size, g);
      actx.stroke();
    }

    const map = new THREE.CanvasTexture(albedo);
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(4, 3);
    map.anisotropy = this.maxAnisotropy;

    const roughnessMap = new THREE.CanvasTexture(rough);
    roughnessMap.colorSpace = THREE.NoColorSpace;
    roughnessMap.wrapS = THREE.RepeatWrapping;
    roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.repeat.set(4, 3);

    this.stoneAlbedoTex = map;
    this.stoneRoughnessTex = roughnessMap;
    return { map, roughnessMap };
  }

  public getDissolveNoiseTexture(): THREE.CanvasTexture {
    if (this.dissolveNoiseTex) return this.dissolveNoiseTex;
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const img = ctx.createImageData(size, size);
    // Multi-octave pseudo-noise baked once
    const hash = (x: number, y: number) => {
      const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
      return n - Math.floor(n);
    };
    const vnoise = (x: number, y: number) => {
      const ix = Math.floor(x);
      const iy = Math.floor(y);
      const fx = x - ix;
      const fy = y - iy;
      const ux = fx * fx * (3 - 2 * fx);
      const uy = fy * fy * (3 - 2 * fy);
      const a = hash(ix, iy);
      const b = hash(ix + 1, iy);
      const c = hash(ix, iy + 1);
      const d = hash(ix + 1, iy + 1);
      return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
    };
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const val =
          vnoise(x * 0.06, y * 0.06) * 0.55 +
          vnoise(x * 0.14, y * 0.14) * 0.3 +
          vnoise(x * 0.3, y * 0.3) * 0.15;
        const c = Math.max(0, Math.min(255, Math.round(val * 255)));
        const idx = (y * size + x) * 4;
        img.data[idx] = c;
        img.data[idx + 1] = c;
        img.data[idx + 2] = c;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.NoColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    this.dissolveNoiseTex = tex;
    return tex;
  }

  public getParticleGlowTexture(): THREE.CanvasTexture {
    if (this.particleGlowTex) return this.particleGlowTex;
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.28, 'rgba(255,255,255,0.82)');
    grad.addColorStop(0.65, 'rgba(255,255,255,0.22)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    this.particleGlowTex = tex;
    return tex;
  }

  public getCardShadowTexture(): THREE.CanvasTexture {
    if (this.cardShadowTex) return this.cardShadowTex;
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.14, size / 2, size / 2, size * 0.48);
    grad.addColorStop(0, 'rgba(2, 2, 4, 0.88)');
    grad.addColorStop(0.55, 'rgba(3, 3, 6, 0.46)');
    grad.addColorStop(1, 'rgba(3, 3, 6, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    this.cardShadowTex = tex;
    return tex;
  }

  /**
   * Renders crisp 2x dark-fantasy stat/mana/nameplate overlay texture for a 3D card mesh.
   * Cached by visual signature so zero per-frame Canvas redraws occur.
   */
  public getCardOverlayTexture(params: {
    name: string;
    rarity: string;
    element: string;
    power: number;
    attack: number;
    health: number;
    maxHealth: number;
    isCommander?: boolean;
    isSpent?: boolean;
    hideName?: boolean;
    isHand?: boolean;
  }): THREE.CanvasTexture {
    this.frameCounter++;
    const sig = `v2|${params.name}|${params.rarity}|${params.element}|${params.power}|${params.attack}|${params.health}/${params.maxHealth}|${params.isCommander ? 1 : 0}|${params.isSpent ? 1 : 0}|${params.hideName ? 1 : 0}|${params.isHand ? 1 : 0}`;
    const cached = this.badgeCache.get(sig);
    if (cached) {
      cached.lastUsed = this.frameCounter;
      return cached.texture;
    }

    const w = 512;
    const h = 712;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, w, h);

    const rarityCol = RARITY_ACCENT[params.rarity] ?? '#94a3b8';
    const elemCol = ELEMENT_HEX[params.element] ?? '#f59e0b';

    // Subtle dark-fantasy inner bezel trim & corner filigree
    ctx.save();
    ctx.strokeStyle = params.isCommander ? 'rgba(234,179,8,0.68)' : 'rgba(176,136,78,0.48)';
    ctx.lineWidth = 3;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.strokeStyle = 'rgba(0,0,0,0.75)';
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.restore();

    // Top-left Power / Mana faceted sapphire medallion (hand cards only)
    if (params.isHand) {
      ctx.save();
      const cx = 62;
      const cy = 62;
      const r = 36;
      // Outer bronze socket
      ctx.beginPath();
      ctx.arc(cx, cy, r + 5, 0, Math.PI * 2);
      ctx.fillStyle = '#18120d';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#b48a4e';
      ctx.stroke();

      // Faceted sapphire core
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      const orbGrad = ctx.createRadialGradient(cx - 8, cy - 10, 4, cx, cy, r);
      orbGrad.addColorStop(0, '#7dd3fc');
      orbGrad.addColorStop(0.45, '#0369a1');
      orbGrad.addColorStop(1, '#082036');
      ctx.fillStyle = orbGrad;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#93c5fd';
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 40px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.95)';
      ctx.shadowBlur = 8;
      ctx.fillText(String(params.power), cx, cy + 2);
      ctx.restore();
    }

    // Top-right Element Crest (compact dark obsidian socket with glowing core)
    {
      ctx.save();
      const cx = w - 54;
      const cy = 54;
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.fillStyle = '#0e0c10';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = rarityCol;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      const gemGrad = ctx.createRadialGradient(cx - 3, cy - 3, 1, cx, cy, 12);
      gemGrad.addColorStop(0, '#ffffff');
      gemGrad.addColorStop(0.45, elemCol);
      gemGrad.addColorStop(1, '#18141a');
      ctx.fillStyle = gemGrad;
      ctx.fill();
      ctx.restore();
    }

    // Bottom Dark Obsidian Nameplate & Forged Bronze Divider
    const plateTop = h - 208;
    const plateGrad = ctx.createLinearGradient(0, plateTop, 0, h);
    plateGrad.addColorStop(0, 'rgba(6,5,8,0)');
    plateGrad.addColorStop(0.3, 'rgba(9,8,12,0.88)');
    plateGrad.addColorStop(0.65, 'rgba(7,6,10,0.96)');
    plateGrad.addColorStop(1, 'rgba(5,4,7,0.98)');
    ctx.fillStyle = plateGrad;
    ctx.fillRect(16, plateTop, w - 32, h - plateTop - 16);

    // Engraved bronze hairline above stats
    ctx.save();
    const ruleY = h - 94;
    const ruleGrad = ctx.createLinearGradient(44, ruleY, w - 44, ruleY);
    ruleGrad.addColorStop(0, 'rgba(180,138,78,0)');
    ruleGrad.addColorStop(0.25, 'rgba(198,154,88,0.72)');
    ruleGrad.addColorStop(0.5, 'rgba(245,208,128,0.85)');
    ruleGrad.addColorStop(0.75, 'rgba(198,154,88,0.72)');
    ruleGrad.addColorStop(1, 'rgba(180,138,78,0)');
    ctx.strokeStyle = ruleGrad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(44, ruleY);
    ctx.lineTo(w - 44, ruleY);
    ctx.stroke();
    ctx.restore();

    if (!params.hideName) {
      ctx.save();
      ctx.fillStyle = params.isCommander ? '#fde68a' : '#f1e5ce';
      ctx.font = 'bold 31px Georgia, "Times New Roman", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.98)';
      ctx.shadowBlur = 10;
      const clipped =
        params.name.length > 18 ? `${params.name.slice(0, 17)}…` : params.name;
      ctx.fillText(clipped.toUpperCase(), w / 2, h - 118);
      ctx.restore();
    }

    // Center Rarity Faceted Diamond Seal
    {
      ctx.save();
      const cx = w / 2;
      const cy = h - 54;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 16);
      ctx.lineTo(cx + 13, cy);
      ctx.lineTo(cx, cy + 16);
      ctx.lineTo(cx - 13, cy);
      ctx.closePath();
      ctx.fillStyle = '#120f14';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = rarityCol;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx, cy - 9);
      ctx.lineTo(cx + 7, cy);
      ctx.lineTo(cx, cy + 9);
      ctx.lineTo(cx - 7, cy);
      ctx.closePath();
      ctx.fillStyle = rarityCol;
      ctx.fill();
      ctx.restore();
    }

    // Sculpted Attack Escutcheon (bottom-left forged iron & ember bronze blade crest)
    {
      ctx.save();
      const cx = 78;
      const cy = h - 54;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 34);
      ctx.lineTo(cx + 36, cy - 12);
      ctx.lineTo(cx + 28, cy + 28);
      ctx.lineTo(cx, cy + 36);
      ctx.lineTo(cx - 28, cy + 28);
      ctx.lineTo(cx - 36, cy - 12);
      ctx.closePath();
      const atkGrad = ctx.createLinearGradient(cx, cy - 34, cx, cy + 36);
      atkGrad.addColorStop(0, '#78350f');
      atkGrad.addColorStop(0.5, '#3c1808');
      atkGrad.addColorStop(1, '#180a05');
      ctx.fillStyle = atkGrad;
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#d97706';
      ctx.stroke();

      ctx.fillStyle = '#fef3c7';
      ctx.font = 'bold 34px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.98)';
      ctx.shadowBlur = 8;
      ctx.fillText(String(params.attack), cx, cy + 3);
      ctx.restore();
    }

    // Sculpted Health Shield Escutcheon (bottom-right forged dark emerald / crimson shield)
    {
      const damaged = params.health < params.maxHealth;
      ctx.save();
      const cx = w - 78;
      const cy = h - 54;
      ctx.beginPath();
      ctx.moveTo(cx - 34, cy - 28);
      ctx.lineTo(cx + 34, cy - 28);
      ctx.lineTo(cx + 34, cy + 6);
      ctx.quadraticCurveTo(cx + 28, cy + 30, cx, cy + 38);
      ctx.quadraticCurveTo(cx - 28, cy + 30, cx - 34, cy + 6);
      ctx.closePath();
      const hpGrad = ctx.createLinearGradient(cx, cy - 28, cx, cy + 38);
      hpGrad.addColorStop(0, damaged ? '#881337' : '#14532d');
      hpGrad.addColorStop(0.55, damaged ? '#4c0519' : '#0b2e19');
      hpGrad.addColorStop(1, damaged ? '#20030b' : '#04140b');
      ctx.fillStyle = hpGrad;
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = damaged ? '#e11d48' : '#22c55e';
      ctx.stroke();

      ctx.fillStyle = damaged ? '#ffe4e6' : '#ecfdf5';
      ctx.font = 'bold 34px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0,0,0,0.98)';
      ctx.shadowBlur = 8;
      ctx.fillText(String(params.health), cx, cy + 3);
      ctx.restore();
    }

    // Spent unit dark atmospheric veil
    if (params.isSpent) {
      ctx.fillStyle = 'rgba(5, 6, 10, 0.34)';
      ctx.fillRect(0, 0, w, h);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = this.maxAnisotropy;
    texture.needsUpdate = true;

    this.badgeCache.set(sig, { texture, lastUsed: this.frameCounter });
    if (this.badgeCache.size > 96) {
      let oldestKey: string | null = null;
      let oldestUse = Infinity;
      for (const [k, entry] of this.badgeCache.entries()) {
        if (entry.lastUsed < oldestUse) {
          oldestUse = entry.lastUsed;
          oldestKey = k;
        }
      }
      if (oldestKey) {
        this.badgeCache.get(oldestKey)?.texture.dispose();
        this.badgeCache.delete(oldestKey);
      }
    }
    return texture;
  }

  public dispose(): void {
    this.artCache.forEach((t) => t.dispose());
    this.artCache.clear();
    this.artPending.clear();
    this.badgeCache.forEach((b) => b.texture.dispose());
    this.badgeCache.clear();
    this.fallbackCardTex?.dispose();
    this.cardBackTex?.dispose();
    this.cardBackBumpTex?.dispose();
    this.stoneAlbedoTex?.dispose();
    this.stoneRoughnessTex?.dispose();
    this.dissolveNoiseTex?.dispose();
    this.particleGlowTex?.dispose();
    this.cardShadowTex?.dispose();
    this.ktx2Loader?.dispose();
    this.ktx2Loader = null;
    this.renderer = null;
  }
}
