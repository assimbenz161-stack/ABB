import * as THREE from 'three/webgpu';
import type { SkillVfxType } from '../types/game';
import type { BattleTextureManager } from './textureManager';

interface PooledParticle {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  age: number;
  life: number;
  size: number;
  gravity: number;
  color: THREE.Color;
}

interface ShockwaveRing {
  mesh: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  age: number;
  duration: number;
  maxScale: number;
  active: boolean;
}

interface SpellBeam3D {
  mesh: THREE.Mesh<THREE.TubeGeometry, THREE.MeshBasicMaterial>;
  age: number;
  duration: number;
  active: boolean;
}

const MAX_PARTICLES = 1600;
const MAX_RINGS = 36;
const MAX_BEAMS = 18;

export class GpuParticleSystem {
  private group = new THREE.Group();
  private instanced: THREE.InstancedMesh;
  private particles: PooledParticle[] = [];
  private rings: ShockwaveRing[] = [];
  private beams: SpellBeam3D[] = [];
  private ringGeo: THREE.RingGeometry;
  private dummy = new THREE.Object3D();
  private tempColor = new THREE.Color();
  private scratchMid = new THREE.Vector3();
  private scratchPt = new THREE.Vector3();
  private spawnCursor = 0;
  private activeParticleCount = 0;
  private splineWasVisible = false;
  private density = 1.0;
  private enabled = true;

  // 3D targeting spline + reticle for drag/attack aim
  private splinePoints: THREE.Vector3[] = [];
  private reticleMesh: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  private reticleInnerMesh: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  private splineDots: THREE.InstancedMesh;
  private splineDotGeo: THREE.SphereGeometry;
  private splineDotMat: THREE.MeshBasicMaterial;
  private splineCount = 24;

  constructor(parent: THREE.Scene, texManager: BattleTextureManager) {
    parent.add(this.group);

    const pGeo = new THREE.PlaneGeometry(0.24, 0.24);
    const pMat = new THREE.MeshBasicMaterial({
      map: texManager.getParticleGlowTexture(),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });

    this.instanced = new THREE.InstancedMesh(pGeo, pMat, MAX_PARTICLES);
    this.instanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.instanced.frustumCulled = false;
    this.group.add(this.instanced);

    const zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        active: false,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        age: 0,
        life: 1,
        size: 1,
        gravity: 0,
        color: new THREE.Color(0xfbbf24),
      });
      this.instanced.setMatrixAt(i, zeroMat);
      this.instanced.setColorAt(i, this.tempColor.setHex(0xffffff));
    }
    this.instanced.instanceMatrix.needsUpdate = true;
    if (this.instanced.instanceColor) this.instanced.instanceColor.needsUpdate = true;

    this.ringGeo = new THREE.RingGeometry(0.32, 0.42, 48);
    for (let i = 0; i < MAX_RINGS; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      });
      const mesh = new THREE.Mesh(this.ringGeo, mat);
      mesh.visible = false;
      this.group.add(mesh);
      this.rings.push({ mesh, age: 0, duration: 0.5, maxScale: 3.5, active: false });
    }

    // 3D Targeting Spline dots & Reticle
    this.splineDotGeo = new THREE.SphereGeometry(0.085, 10, 10);
    this.splineDotMat = new THREE.MeshBasicMaterial({
      color: 0xfde047,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    this.splineDots = new THREE.InstancedMesh(this.splineDotGeo, this.splineDotMat, this.splineCount);
    this.splineDots.frustumCulled = false;
    this.splineDots.visible = false;
    this.group.add(this.splineDots);

    const retMat = new THREE.MeshBasicMaterial({
      color: 0xfde047,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    this.reticleMesh = new THREE.Mesh(new THREE.RingGeometry(0.65, 0.78, 40), retMat);
    this.reticleMesh.visible = false;
    this.group.add(this.reticleMesh);

    const innerMat = retMat.clone();
    this.reticleInnerMesh = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.4, 32), innerMat);
    this.reticleInnerMesh.visible = false;
    this.group.add(this.reticleInnerMesh);

    for (let i = 0; i <= this.splineCount; i++) {
      this.splinePoints.push(new THREE.Vector3());
    }
  }

  public configure(enabled: boolean, density: number): void {
    this.enabled = enabled;
    this.density = Math.max(0.25, Math.min(2.0, density));
    this.instanced.visible = enabled;
  }

  private spawnParticle(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    life: number,
    size: number,
    hexOrCss: string | number,
    gravity = 0
  ): void {
    if (!this.enabled) return;
    for (let offset = 0; offset < MAX_PARTICLES; offset++) {
      const idx = (this.spawnCursor + offset) % MAX_PARTICLES;
      const p = this.particles[idx];
      if (!p.active) {
        this.spawnCursor = (idx + 1) % MAX_PARTICLES;
        this.activeParticleCount++;
        p.active = true;
        p.x = x;
        p.y = y;
        p.z = z;
        p.vx = vx;
        p.vy = vy;
        p.vz = vz;
        p.age = 0;
        p.life = life;
        p.size = size;
        p.gravity = gravity;
        if (typeof hexOrCss === 'number') p.color.setHex(hexOrCss);
        else p.color.set(hexOrCss);
        return;
      }
    }
  }

  public spawnShockwave(x: number, y: number, z: number, colorStr = '#fbbf24', maxScale = 4.2): void {
    if (!this.enabled) return;
    const slot = this.rings.find((r) => !r.active) ?? this.rings[0];
    slot.active = true;
    slot.age = 0;
    slot.duration = 0.48;
    slot.maxScale = maxScale;
    slot.mesh.position.set(x, y, z + 0.08);
    slot.mesh.scale.setScalar(0.35);
    slot.mesh.material.color.set(colorStr);
    slot.mesh.material.opacity = 0.95;
    slot.mesh.visible = true;

    const count = Math.round(22 * this.density);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + Math.random() * 0.3;
      const spd = 2.4 + Math.random() * 4.0;
      this.spawnParticle(
        x,
        y,
        z + 0.1,
        Math.cos(a) * spd,
        Math.sin(a) * spd,
        0.9 + Math.random() * 2.2,
        0.42 + Math.random() * 0.3,
        0.9 + Math.random() * 0.8,
        colorStr,
        -1.2
      );
    }
  }

  public spawnSummonBurst(
    x: number,
    y: number,
    z: number,
    colorStr = '#38bdf8',
    secondaryStr = '#fde047'
  ): void {
    if (!this.enabled) return;
    this.spawnShockwave(x, y, z, colorStr, 4.6);
    const count = Math.round(36 * this.density);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const rad = 0.25 + Math.random() * 0.9;
      this.spawnParticle(
        x + Math.cos(a) * rad,
        y + Math.sin(a) * rad,
        z + 0.05,
        Math.cos(a) * (1.2 + Math.random() * 2.4),
        Math.sin(a) * (1.2 + Math.random() * 2.4),
        2.0 + Math.random() * 3.8,
        0.55 + Math.random() * 0.45,
        1.1 + Math.random() * 1.1,
        i % 2 === 0 ? colorStr : secondaryStr,
        -0.4
      );
    }
  }

  public spawnAmbientEmber(): void {
    if (!this.enabled) return;
    const fromLeft = Math.random() < 0.5;
    const x = fromLeft ? -11.5 + Math.random() * 4.5 : 7.0 + Math.random() * 4.5;
    const y = -5.5 + Math.random() * 11.0;
    const z = -0.2 + Math.random() * 1.6;
    const color = Math.random() < 0.72 ? '#f59e0b' : '#fb7185';
    this.spawnParticle(
      x,
      y,
      z,
      (fromLeft ? 0.25 : -0.25) + (Math.random() - 0.5) * 0.3,
      0.35 + Math.random() * 0.55,
      0.1 + Math.random() * 0.35,
      2.4 + Math.random() * 1.8,
      0.36 + Math.random() * 0.34,
      color,
      0.04
    );
  }

  public spawnChargeUp(x: number, y: number, z: number, colorStr: string, secondaryStr: string): void {
    if (!this.enabled) return;
    const count = Math.round(24 * this.density);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const rad = 1.45;
      this.spawnParticle(
        x + Math.cos(a) * rad,
        y + Math.sin(a) * rad,
        z + 0.25,
        -Math.cos(a) * 2.8,
        -Math.sin(a) * 2.8,
        0.8,
        0.38,
        0.95,
        i % 2 === 0 ? colorStr : secondaryStr
      );
    }
  }

  public spawnSpellBeam(
    from: THREE.Vector3,
    to: THREE.Vector3,
    beamColor: string,
    beamSecondary: string,
    vfxType: SkillVfxType
  ): void {
    if (!this.enabled) return;
    const mid = this.scratchMid.lerpVectors(from, to, 0.5);
    mid.z += 1.9;
    mid.x += (Math.random() - 0.5) * 0.9;
    const curve = new THREE.QuadraticBezierCurve3(from, mid.clone(), to);
    const coreRadius =
      vfxType === 'flame' || vfxType === 'lightning' || vfxType === 'void' ? 0.085 : 0.055;
    const outerRadius = coreRadius * 2.15;
    const geo = new THREE.TubeGeometry(curve, 24, coreRadius, 8, false);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(beamSecondary),
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    this.group.add(mesh);

    const haloGeo = new THREE.TubeGeometry(curve, 24, outerRadius, 8, false);
    const haloMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(beamColor),
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    this.group.add(haloMesh);

    while (this.beams.length >= MAX_BEAMS) {
      const oldest = this.beams.shift();
      if (oldest) {
        this.group.remove(oldest.mesh);
        oldest.mesh.geometry.dispose();
        oldest.mesh.material.dispose();
      }
    }
    this.beams.push(
      { mesh, age: 0, duration: 0.38, active: true },
      { mesh: haloMesh, age: 0, duration: 0.44, active: true }
    );

    // Trail sparks along the spell curve (zero per-point allocation)
    const count = Math.round(30 * this.density);
    const pt = this.scratchPt;
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const mt = 1 - t;
      pt.set(
        mt * mt * from.x + 2 * mt * t * mid.x + t * t * to.x,
        mt * mt * from.y + 2 * mt * t * mid.y + t * t * to.y,
        mt * mt * from.z + 2 * mt * t * mid.z + t * t * to.z
      );
      this.spawnParticle(
        pt.x,
        pt.y,
        pt.z,
        (Math.random() - 0.5) * 2.2,
        (Math.random() - 0.5) * 2.2,
        0.8 + Math.random() * 1.5,
        0.36 + Math.random() * 0.25,
        1.0 + Math.random() * 0.7,
        i % 2 === 0 ? beamColor : beamSecondary
      );
    }
    this.spawnShockwave(to.x, to.y, to.z, beamSecondary, 4.8);
  }

  public spawnDrawTrail(
    from: THREE.Vector3,
    to: THREE.Vector3,
    colorStr = '#38bdf8',
    secondaryStr = '#fde047'
  ): void {
    if (!this.enabled) return;
    const mid = this.scratchMid.lerpVectors(from, to, 0.5);
    mid.z += 2.2;
    const count = Math.round(28 * this.density);
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const mt = 1 - t;
      const px = mt * mt * from.x + 2 * mt * t * mid.x + t * t * to.x;
      const py = mt * mt * from.y + 2 * mt * t * mid.y + t * t * to.y;
      const pz = mt * mt * from.z + 2 * mt * t * mid.z + t * t * to.z;
      this.spawnParticle(
        px,
        py,
        pz,
        (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.5) * 0.8,
        0.5 + Math.random() * 0.8,
        0.55 + Math.random() * 0.35,
        0.85,
        i % 2 === 0 ? colorStr : secondaryStr
      );
    }
  }

  public updateTargetingSpline(
    _active: boolean,
    _from: THREE.Vector3,
    _to: THREE.Vector3,
    _colorHex: number,
    _timeSec: number
  ): void {
    // Targeting splines and target-lock reticles now render exclusively on the foreground
    // BattleVfxCanvas (z-[55]) and card foreground layers so they never slip behind cards or empty slots.
    if (this.splineWasVisible || this.splineDots.visible || this.reticleMesh.visible || this.reticleInnerMesh.visible) {
      this.splineDots.visible = false;
      this.reticleMesh.visible = false;
      this.reticleInnerMesh.visible = false;
      this.splineWasVisible = false;
    }
  }

  public update(dt: number, camera: THREE.Camera): void {
    // Update particles only while active particles remain
    if (this.activeParticleCount > 0) {
      let anyDirty = false;
      for (let i = 0; i < MAX_PARTICLES; i++) {
        const p = this.particles[i];
        if (!p.active) continue;
        anyDirty = true;
        p.age += dt;
        if (p.age >= p.life) {
          p.active = false;
          this.activeParticleCount = Math.max(0, this.activeParticleCount - 1);
          this.dummy.scale.setScalar(0);
          this.dummy.updateMatrix();
          this.instanced.setMatrixAt(i, this.dummy.matrix);
          continue;
        }
        p.vz += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        const t = p.age / p.life;
        const scale = p.size * Math.sin(t * Math.PI) * 1.25;
        this.dummy.position.set(p.x, p.y, p.z);
        this.dummy.quaternion.copy(camera.quaternion);
        this.dummy.scale.setScalar(Math.max(0.001, scale));
        this.dummy.updateMatrix();
        this.instanced.setMatrixAt(i, this.dummy.matrix);
        this.instanced.setColorAt(i, p.color);
      }
      if (anyDirty) {
        this.instanced.instanceMatrix.needsUpdate = true;
        if (this.instanced.instanceColor) this.instanced.instanceColor.needsUpdate = true;
      }
    }

    // Update shockwave rings
    for (let i = 0; i < this.rings.length; i++) {
      const r = this.rings[i];
      if (!r.active) continue;
      r.age += dt;
      const t = r.age / r.duration;
      if (t >= 1) {
        r.active = false;
        r.mesh.visible = false;
        continue;
      }
      const ease = 1 - Math.pow(1 - t, 3);
      r.mesh.scale.setScalar(0.4 + ease * r.maxScale);
      r.mesh.material.opacity = (1 - t) * 0.92;
    }

    // Update volumetric beams
    for (let i = this.beams.length - 1; i >= 0; i--) {
      const b = this.beams[i];
      b.age += dt;
      const t = b.age / b.duration;
      if (t >= 1) {
        this.group.remove(b.mesh);
        b.mesh.geometry.dispose();
        b.mesh.material.dispose();
        this.beams.splice(i, 1);
        continue;
      }
      b.mesh.material.opacity = (1 - t) * 0.95;
    }
  }

  public dispose(): void {
    this.instanced.geometry.dispose();
    (this.instanced.material as THREE.Material).dispose();
    this.ringGeo.dispose();
    for (const r of this.rings) r.mesh.material.dispose();
    for (const b of this.beams) {
      b.mesh.geometry.dispose();
      b.mesh.material.dispose();
    }
    this.splineDotGeo.dispose();
    this.splineDotMat.dispose();
    this.reticleMesh.geometry.dispose();
    this.reticleMesh.material.dispose();
    this.reticleInnerMesh.geometry.dispose();
    this.reticleInnerMesh.material.dispose();
    this.group.clear();
  }
}
