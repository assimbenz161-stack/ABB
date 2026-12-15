import * as THREE from 'three/webgpu';
import { MeshBasicNodeMaterial } from 'three/webgpu';
import {
  atan,
  clamp,
  cos,
  float,
  length,
  mix,
  pow,
  sin,
  smoothstep,
  time,
  uniform,
  uv,
  vec3,
} from 'three/tsl';

export interface ArcaneVortexMaterialHandle {
  material: MeshBasicNodeMaterial;
  uniforms: {
    uIntensity: { value: number };
    uPrimaryColor: { value: THREE.Color };
    uSecondaryColor: { value: THREE.Color };
  };
  dispose: () => void;
}

/**
 * Dual-tone swirling abyssal vortex & rune ring shader written in Three.js TSL
 * so it compiles identically on WebGPU and WebGL2 fallback.
 */
export function createArcaneVortexMaterial(): ArcaneVortexMaterialHandle {
  const uIntensity = uniform(1.0);
  const uPrimaryColor = uniform(new THREE.Color(0xfbbf24));
  const uSecondaryColor = uniform(new THREE.Color(0xa855f7));

  const centered = uv().sub(0.5).mul(2.0);
  const dist = length(centered);
  const angle = atan(centered.y, centered.x);

  // Swirling counter-rotating arcane arms
  const swirlA = sin(angle.mul(4.0).sub(dist.mul(10.0)).add(time.mul(2.6))).mul(0.5).add(0.5);
  const swirlB = cos(angle.mul(3.0).add(dist.mul(8.0)).sub(time.mul(1.9))).mul(0.5).add(0.5);

  const armA = pow(swirlA, 2.6);
  const armB = pow(swirlB, 2.2);

  // Outer fade + soft inner ring envelope
  const outerFade = smoothstep(0.98, 0.38, dist);
  const ringBand = smoothstep(0.08, 0.34, dist).mul(outerFade);
  const coreHotspot = smoothstep(0.32, 0.0, dist).mul(0.65);

  const energy = clamp(
    ringBand.mul(armA.mul(0.95).add(armB.mul(0.75))).add(coreHotspot),
    0.0,
    1.5
  );

  const colorMix = mix(uSecondaryColor, uPrimaryColor, clamp(armA.mul(0.85).add(coreHotspot), 0.0, 1.0));

  const material = new MeshBasicNodeMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    toneMapped: false,
  });

  material.colorNode = colorMix.mul(energy.mul(uIntensity).mul(1.35));
  material.opacityNode = clamp(energy.mul(0.72).mul(uIntensity), 0.0, 0.92);

  return {
    material,
    uniforms: {
      uIntensity,
      uPrimaryColor,
      uSecondaryColor,
    },
    dispose: () => {
      material.dispose();
    },
  };
}
