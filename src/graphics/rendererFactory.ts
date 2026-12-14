import * as THREE from 'three/webgpu';
import { RenderPipeline, PMREMGenerator, WebGPURenderer } from 'three/webgpu';
import { pass, mrt, output, emissive } from 'three/tsl';
import { bloom } from 'three/examples/jsm/tsl/display/BloomNode.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { AdvancedGraphicsSettings, ShadowQualityLevel } from '../types/game';
import {
  probeGraphicsCapabilities,
  setLastActiveGraphicsReport,
  type ActiveRenderBackend,
} from './capabilities';

export interface BattlePipelineController {
  renderer: WebGPURenderer;
  activeBackend: ActiveRenderBackend;
  isSoftwareGl: boolean;
  updateSettings: (next: AdvancedGraphicsSettings, scene: THREE.Scene, camera: THREE.PerspectiveCamera) => void;
  resize: (width: number, height: number, graphics: AdvancedGraphicsSettings) => void;
  renderFrame: (scene: THREE.Scene, camera: THREE.PerspectiveCamera) => void;
  dispose: () => void;
}

const SHADOW_MAP_SIZE: Record<ShadowQualityLevel, number> = {
  off: 0,
  low: 512,
  medium: 1024,
  high: 2048,
  ultra: 2048,
};

export function getShadowMapResolution(level: ShadowQualityLevel, isSoftwareGl: boolean): number {
  if (isSoftwareGl && (level === 'high' || level === 'ultra')) {
    return 1024;
  }
  return SHADOW_MAP_SIZE[level] ?? 1024;
}

export function computeEffectiveDpr(
  maxPixelRatio: number,
  isSoftwareGl: boolean
): number {
  if (typeof window === 'undefined') return 1;
  const nativeDpr = Math.max(1, window.devicePixelRatio || 1);
  if (isSoftwareGl) return 1;
  return Math.max(1, Math.min(nativeDpr, maxPixelRatio));
}

export async function createBattlePipeline(params: {
  canvas: HTMLCanvasElement;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  graphics: AdvancedGraphicsSettings;
  width: number;
  height: number;
}): Promise<BattlePipelineController | null> {
  const { canvas, scene, camera, graphics, width, height } = params;
  const caps = await probeGraphicsCapabilities();
  if (!caps.webgpuSupported && !caps.webgl2Supported) {
    setLastActiveGraphicsReport({ activeBackend: 'unavailable' });
    return null;
  }

  const preferWebGL =
    graphics.rendererBackend === 'webgl2' ||
    (graphics.rendererBackend === 'auto' && !caps.webgpuSupported) ||
    (graphics.rendererBackend === 'webgpu' && !caps.webgpuSupported);

  let renderer: WebGPURenderer | null = null;
  let activeBackend: ActiveRenderBackend = 'webgl2';

  const initRenderer = async (forceWebGL: boolean): Promise<WebGPURenderer> => {
    const r = new WebGPURenderer({
      canvas,
      antialias: graphics.antialias && !caps.isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
      forceWebGL,
    });
    await r.init();
    return r;
  };

  try {
    renderer = await initRenderer(preferWebGL);
    const backendObj = renderer.backend as unknown as { isWebGPUBackend?: boolean };
    activeBackend = backendObj?.isWebGPUBackend ? 'webgpu' : 'webgl2';
  } catch {
    if (!preferWebGL && caps.webgl2Supported) {
      try {
        renderer = await initRenderer(true);
        activeBackend = 'webgl2';
      } catch {
        renderer = null;
      }
    }
  }

  if (!renderer) {
    setLastActiveGraphicsReport({ activeBackend: 'unavailable' });
    return null;
  }

  setLastActiveGraphicsReport({
    activeBackend,
    devicePixelRatio: computeEffectiveDpr(graphics.maxPixelRatio, caps.isSoftwareGl),
  });

  // Tone mapping & color management
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = graphics.toneMappingExposure;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = graphics.shadowQuality !== 'off';
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x07080b, 0);

  let pmremGenerator: PMREMGenerator | null = null;
  let envRenderTarget: ReturnType<PMREMGenerator['fromScene']> | null = null;

  const rebuildEnvironment = (enabled: boolean) => {
    if (!renderer) return;
    if (!enabled) {
      scene.environment = null;
      return;
    }
    if (!envRenderTarget) {
      try {
        pmremGenerator = new PMREMGenerator(renderer);
        const roomEnv = new RoomEnvironment();
        envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
        roomEnv.dispose();
      } catch {
        envRenderTarget = null;
      }
    }
    if (envRenderTarget) {
      scene.environment = envRenderTarget.texture;
      scene.environmentIntensity = 0.22;
    }
  };

  let pipeline: RenderPipeline | null = null;
  let bloomNode: ReturnType<typeof bloom> | null = null;
  let pipelineUsesSelectiveBloom = graphics.hdrBloom;
  let usesMrtBloom = true;

  const getClampedBloom = (g: AdvancedGraphicsSettings, mrtActive: boolean) =>
    mrtActive
      ? {
          strength: Math.min(0.65, g.bloomStrength),
          threshold: Math.max(0.84, g.bloomThreshold),
        }
      : {
          strength: Math.min(0.32, g.bloomStrength * 0.42),
          threshold: Math.max(0.95, g.bloomThreshold),
        };

  const rebuildPipeline = (nextGraphics: AdvancedGraphicsSettings, targetScene: THREE.Scene, targetCamera: THREE.PerspectiveCamera) => {
    if (!renderer) return;
    if (pipeline) {
      pipeline.dispose();
      pipeline = null;
      bloomNode = null;
    }
    if (!nextGraphics.hdrBloom || caps.isSoftwareGl) {
      pipelineUsesSelectiveBloom = false;
      return;
    }
    try {
      const nextPipeline = new RenderPipeline(renderer);
      const scenePass = pass(targetScene, targetCamera);
      // Selective bloom on emissive MRT channel so card text & portraits stay razor sharp
      scenePass.setMRT(mrt({ output, emissive }));
      const scenePassColor = scenePass.getTextureNode('output');
      const emissivePass = scenePass.getTextureNode('emissive');
      const tuned = getClampedBloom(nextGraphics, true);
      const nextBloom = bloom(emissivePass, tuned.strength, 0.34, tuned.threshold);
      nextPipeline.outputNode = scenePassColor.add(nextBloom);
      pipeline = nextPipeline;
      bloomNode = nextBloom;
      usesMrtBloom = true;
      pipelineUsesSelectiveBloom = true;
    } catch {
      // Fallback: full-frame thresholded bloom without MRT
      try {
        const fallbackPipeline = new RenderPipeline(renderer);
        const scenePass = pass(targetScene, targetCamera);
        const scenePassColor = scenePass.getTextureNode('output');
        const tuned = getClampedBloom(nextGraphics, false);
        const nextBloom = bloom(scenePassColor, tuned.strength, 0.32, tuned.threshold);
        fallbackPipeline.outputNode = scenePassColor.add(nextBloom);
        pipeline = fallbackPipeline;
        bloomNode = nextBloom;
        usesMrtBloom = false;
        pipelineUsesSelectiveBloom = true;
      } catch {
        pipeline = null;
        bloomNode = null;
        pipelineUsesSelectiveBloom = false;
      }
    }
  };

  rebuildEnvironment(graphics.envReflections);
  rebuildPipeline(graphics, scene, camera);

  const applySize = (w: number, h: number, g: AdvancedGraphicsSettings) => {
    if (!renderer) return;
    const safeW = Math.max(1, Math.floor(w));
    const safeH = Math.max(1, Math.floor(h));
    const dpr = computeEffectiveDpr(g.maxPixelRatio, caps.isSoftwareGl);
    renderer.setPixelRatio(dpr);
    renderer.setSize(safeW, safeH, false);
    camera.aspect = safeW / safeH;
    camera.updateProjectionMatrix();
  };

  applySize(width, height, graphics);

  let currentGraphics = graphics;
  let disposed = false;

  return {
    renderer,
    activeBackend,
    isSoftwareGl: caps.isSoftwareGl,
    resize: (w, h, g) => {
      if (disposed) return;
      currentGraphics = g;
      applySize(w, h, g);
    },
    updateSettings: (next, targetScene, targetCamera) => {
      if (disposed || !renderer) return;
      const bloomToggled = next.hdrBloom !== currentGraphics.hdrBloom;
      const dprChanged = Math.abs(next.maxPixelRatio - currentGraphics.maxPixelRatio) > 0.01;
      currentGraphics = next;

      renderer.toneMappingExposure = next.toneMappingExposure;
      renderer.shadowMap.enabled = next.shadowQuality !== 'off';

      rebuildEnvironment(next.envReflections);

      if (dprChanged) {
        const dpr = computeEffectiveDpr(next.maxPixelRatio, caps.isSoftwareGl);
        renderer.setPixelRatio(dpr);
      }

      if (bloomToggled || (next.hdrBloom && !pipeline && !caps.isSoftwareGl)) {
        rebuildPipeline(next, targetScene, targetCamera);
      } else if (bloomNode) {
        const tuned = getClampedBloom(next, usesMrtBloom);
        bloomNode.strength.value = tuned.strength;
        bloomNode.threshold.value = tuned.threshold;
      }
    },
    renderFrame: (targetScene, targetCamera) => {
      if (disposed || !renderer) return;
      if (pipeline && pipelineUsesSelectiveBloom && currentGraphics.hdrBloom) {
        try {
          pipeline.render();
          return;
        } catch {
          // If post-processing pass fails mid-session, fall back seamlessly to direct render
          pipeline.dispose();
          pipeline = null;
          bloomNode = null;
          pipelineUsesSelectiveBloom = false;
        }
      }
      renderer.render(targetScene, targetCamera);
    },
    dispose: () => {
      if (disposed) return;
      disposed = true;
      try {
        pipeline?.dispose();
        envRenderTarget?.dispose();
        pmremGenerator?.dispose();
        renderer?.dispose();
      } catch {
        // Ignore disposal race errors
      }
      pipeline = null;
      bloomNode = null;
      envRenderTarget = null;
      pmremGenerator = null;
      renderer = null;
    },
  };
}
