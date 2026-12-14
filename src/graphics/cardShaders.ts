import * as THREE from 'three/webgpu';
import { MeshPhysicalNodeMaterial, MeshStandardNodeMaterial } from 'three/webgpu';
import {
  abs,
  clamp,
  cos,
  dot,
  float,
  fract,
  length,
  max,
  min,
  mix,
  normalView,
  positionViewDirection,
  pow,
  sin,
  smoothstep,
  step,
  texture,
  time,
  uniform,
  uv,
  vec2,
  vec3,
} from 'three/tsl';

export interface CardArtMaterialHandle {
  material: MeshPhysicalNodeMaterial;
  setArtTexture: (tex: THREE.Texture) => void;
  uniforms: {
    uTilt: { value: THREE.Vector2 };
    uParallaxDepth: { value: number };
    uFoilStrength: { value: number };
    uDissolve: { value: number };
    uBurnColor: { value: THREE.Color };
    uEdgeGlowColor: { value: THREE.Color };
    uEdgeGlowIntensity: { value: number };
    uElementColor: { value: THREE.Color };
    uElementGlow: { value: number };
    uDimSpent: { value: number };
    uUvDistortion: { value: number };
    uUvRimGlow: { value: number };
  };
  dispose: () => void;
}

export interface CardFrameMaterialHandle {
  material: MeshStandardNodeMaterial;
  uniforms: {
    uFrameColor: { value: THREE.Color };
    uEdgeGlowColor: { value: THREE.Color };
    uEdgeGlowIntensity: { value: number };
    uDissolve: { value: number };
    uBurnColor: { value: THREE.Color };
    uDimSpent: { value: number };
  };
  dispose: () => void;
}

export function createCardArtNodeMaterial(
  initialArtTex: THREE.Texture,
  dissolveNoiseTex: THREE.Texture
): CardArtMaterialHandle {
  const uTilt = uniform(new THREE.Vector2(0, 0));
  const uParallaxDepth = uniform(1.0);
  const uFoilStrength = uniform(0.0);
  const uDissolve = uniform(0.0);
  const uBurnColor = uniform(new THREE.Color(0xf97316));
  const uEdgeGlowColor = uniform(new THREE.Color(0x38bdf8));
  const uEdgeGlowIntensity = uniform(0.0);
  const uElementColor = uniform(new THREE.Color(0xf59e0b));
  const uElementGlow = uniform(0.07);
  const uDimSpent = uniform(0.0);
  const uUvDistortion = uniform(0.0);
  const uUvRimGlow = uniform(1.0);

  const artTexNode = texture(initialArtTex);
  const noiseTexNode = texture(dissolveNoiseTex);

  const baseUv = uv();
  const centered = baseUv.sub(0.5);

  // 1. Parallax 3D Depth + subtle Cinema UV heat-shimmer ripple inside the card art window
  const uvWave = vec2(
    sin(baseUv.y.mul(14.0).add(time.mul(3.8))),
    cos(baseUv.x.mul(11.0).add(time.mul(3.2)))
  )
    .mul(0.008)
    .mul(uUvDistortion);
  const viewTilt = vec2(positionViewDirection.x, positionViewDirection.y)
    .mul(0.018)
    .add(uTilt.mul(0.026))
    .mul(uParallaxDepth);
  const zoomBase = baseUv.mul(0.94).add(0.03);
  const bgUv = clamp(zoomBase.add(viewTilt.mul(0.8)).add(uvWave), 0.004, 0.996);
  const fgUv = clamp(zoomBase.sub(viewTilt.mul(0.5)).sub(uvWave.mul(0.45)), 0.004, 0.996);

  const bgTex = artTexNode.sample(bgUv);
  const fgTex = artTexNode.sample(fgUv);

  const centerMask = smoothstep(0.54, 0.16, length(centered));
  const parallaxRgb = mix(bgTex.rgb, fgTex.rgb, centerMask.mul(0.64));

  // Deep recessed dark-fantasy vignette so blacks stay velvety and rich
  const vignette = smoothstep(0.76, 0.24, length(centered)).mul(0.22).add(0.78);
  const baseRgb = parallaxRgb.mul(vignette);

  // Dim spent units smoothly without dulling active glows
  const spentMix = mix(baseRgb, baseRgb.mul(0.52), uDimSpent);

  // 2. Refined Holographic Foil Specular Glint + Grazing Rim (emissive-only, never washes diffuse)
  const rawViewDot = clamp(float(1.0).sub(abs(dot(normalView, positionViewDirection))), 0.0, 1.0);
  const foilRim = pow(rawViewDot, 4.2);
  const phase = baseUv.x.mul(5.8).add(baseUv.y.mul(3.9)).add(time.mul(0.95)).add(foilRim.mul(3.6));
  const iridR = sin(phase).mul(0.5).add(0.5);
  const iridG = sin(phase.add(2.094)).mul(0.5).add(0.5);
  const iridB = sin(phase.add(4.188)).mul(0.5).add(0.5);
  const rainbow = vec3(iridR, iridG, iridB);

  // Thin crisp diagonal light sweep across high-rarity cards
  const sweepCoord = fract(baseUv.x.mul(0.82).sub(baseUv.y.mul(0.58)).sub(time.mul(0.22)));
  const sweepBand = pow(max(float(0.0), float(1.0).sub(abs(sweepCoord.mul(2.0).sub(1.0)))), 16.0);
  const foilGlow = rainbow
    .mul(foilRim.mul(0.16).add(sweepBand.mul(0.24)))
    .mul(uFoilStrength);

  // 3. Dissolve / Burn / Shatter threshold + molten edge
  const nVal = noiseTexNode.sample(baseUv.mul(2.1)).r;
  const dissolveActive = step(0.004, uDissolve);
  const alphaMask = mix(
    float(1.0),
    smoothstep(uDissolve.sub(0.03), uDissolve.add(0.03), nVal),
    dissolveActive
  );
  const burnEdge = smoothstep(uDissolve.add(0.11), uDissolve.add(0.01), nVal)
    .mul(alphaMask)
    .mul(dissolveActive);

  // 4. Crisp hairline Procedural Edge Glow (playable, target, buffs, elemental affinity)
  const edgeDist = min(min(baseUv.x, baseUv.x.oneMinus()), min(baseUv.y, baseUv.y.oneMinus()));
  const edgeRim = smoothstep(0.034, 0.0, edgeDist);
  const pulse = sin(time.mul(3.4)).mul(0.16).add(0.84);
  const proceduralEdge = uEdgeGlowColor
    .mul(edgeRim.mul(uEdgeGlowIntensity).mul(pulse))
    .add(uElementColor.mul(edgeRim.mul(uElementGlow)));

  const totalEmissive = proceduralEdge
    .add(foilGlow)
    .add(uElementColor.mul(foilRim.mul(0.32).mul(uUvRimGlow)))
    .add(uBurnColor.mul(burnEdge.mul(3.0)));

  const material = new MeshPhysicalNodeMaterial({
    roughness: 0.52,
    metalness: 0.06,
    clearcoat: 0.24,
    clearcoatRoughness: 0.34,
    transparent: true,
    alphaTest: 0.04,
  });

  // Never add foil haze to diffuse colorNode; artwork keeps full shadow contrast
  material.colorNode = spentMix;
  material.emissiveNode = totalEmissive;
  material.opacityNode = alphaMask;

  return {
    material,
    setArtTexture: (tex: THREE.Texture) => {
      artTexNode.value = tex;
    },
    uniforms: {
      uTilt,
      uParallaxDepth,
      uFoilStrength,
      uDissolve,
      uBurnColor,
      uEdgeGlowColor,
      uEdgeGlowIntensity,
      uElementColor,
      uElementGlow,
      uDimSpent,
      uUvDistortion,
      uUvRimGlow,
    },
    dispose: () => {
      material.dispose();
    },
  };
}

export function createCardFrameNodeMaterial(
  dissolveNoiseTex: THREE.Texture
): CardFrameMaterialHandle {
  const uFrameColor = uniform(new THREE.Color(0x3b352f));
  const uEdgeGlowColor = uniform(new THREE.Color(0x38bdf8));
  const uEdgeGlowIntensity = uniform(0.0);
  const uDissolve = uniform(0.0);
  const uBurnColor = uniform(new THREE.Color(0xf97316));
  const uDimSpent = uniform(0.0);

  const noiseTexNode = texture(dissolveNoiseTex);
  const baseUv = uv();

  // Sharp outer-rim fresnel only (no flat interior fill so metallic bevel stays dark & sculpted)
  const rawRim = clamp(float(1.0).sub(abs(dot(normalView, positionViewDirection))), 0.0, 1.0);
  const fresnelRim = pow(rawRim, 3.8);

  // Subtle brushed / forged metal micro-variation along bevels
  const grain = sin(baseUv.x.mul(145.0))
    .mul(0.04)
    .add(sin(baseUv.y.mul(95.0)).mul(0.03))
    .add(0.96);

  const nVal = noiseTexNode.sample(baseUv.mul(1.8)).r;
  const dissolveActive = step(0.004, uDissolve);
  const alphaMask = mix(
    float(1.0),
    smoothstep(uDissolve.sub(0.03), uDissolve.add(0.03), nVal),
    dissolveActive
  );
  const burnEdge = smoothstep(uDissolve.add(0.11), uDissolve.add(0.01), nVal)
    .mul(alphaMask)
    .mul(dissolveActive);

  const pulse = sin(time.mul(3.4)).mul(0.14).add(0.86);
  const sculptedMetal = uFrameColor.mul(grain);
  const frameColor = mix(sculptedMetal, sculptedMetal.mul(0.52), uDimSpent);

  const material = new MeshStandardNodeMaterial({
    roughness: 0.44,
    metalness: 0.72,
    transparent: true,
    alphaTest: 0.04,
  });

  material.colorNode = frameColor;
  material.emissiveNode = uEdgeGlowColor
    .mul(fresnelRim.mul(0.68))
    .mul(uEdgeGlowIntensity)
    .mul(pulse)
    .add(uBurnColor.mul(burnEdge.mul(2.8)));
  material.opacityNode = alphaMask;

  return {
    material,
    uniforms: {
      uFrameColor,
      uEdgeGlowColor,
      uEdgeGlowIntensity,
      uDissolve,
      uBurnColor,
      uDimSpent,
    },
    dispose: () => {
      material.dispose();
    },
  };
}
