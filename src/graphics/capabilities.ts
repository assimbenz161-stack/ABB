export type ActiveRenderBackend = 'webgpu' | 'webgl2' | 'unavailable';

export interface GraphicsRuntimeReport {
  webgpuSupported: boolean;
  webgl2Supported: boolean;
  isSoftwareGl: boolean;
  activeBackend: ActiveRenderBackend;
  adapterLabel: string;
  devicePixelRatio: number;
}

const SOFTWARE_GL_RE = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i;

let cachedProbe: Promise<GraphicsRuntimeReport> | null = null;
let lastActiveReport: GraphicsRuntimeReport | null = null;

function detectSoftwareWebGL(): { webgl2Supported: boolean; isSoftwareGl: boolean; rendererName: string } {
  if (typeof document === 'undefined') {
    return { webgl2Supported: false, isSoftwareGl: false, rendererName: 'headless' };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', {
      powerPreference: 'high-performance',
      failIfMajorPerformanceCaveat: false,
    }) as WebGL2RenderingContext | null;
    if (!gl) {
      return { webgl2Supported: false, isSoftwareGl: false, rendererName: 'none' };
    }
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererName = dbg
      ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '')
      : String(gl.getParameter(gl.RENDERER) || '');
    const isSoftwareGl = SOFTWARE_GL_RE.test(rendererName);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { webgl2Supported: true, isSoftwareGl, rendererName: rendererName || 'WebGL 2.0' };
  } catch {
    return { webgl2Supported: false, isSoftwareGl: false, rendererName: 'unavailable' };
  }
}

export async function probeGraphicsCapabilities(): Promise<GraphicsRuntimeReport> {
  if (cachedProbe) return cachedProbe;
  cachedProbe = (async () => {
    const dpr = typeof window !== 'undefined' ? Math.max(1, window.devicePixelRatio || 1) : 1;
    const glInfo = detectSoftwareWebGL();
    let webgpuSupported = false;
    let adapterLabel = glInfo.rendererName;

    if (typeof navigator !== 'undefined' && 'gpu' in navigator) {
      try {
        const gpu = (navigator as unknown as { gpu?: { requestAdapter: (opts?: { powerPreference?: string }) => Promise<{ info?: { description?: string; vendor?: string; architecture?: string } } | null> } }).gpu;
        const adapter = await gpu?.requestAdapter({ powerPreference: 'high-performance' });
        if (adapter) {
          webgpuSupported = true;
          const desc = adapter.info?.description || adapter.info?.architecture || adapter.info?.vendor;
          if (desc) adapterLabel = desc;
        }
      } catch {
        webgpuSupported = false;
      }
    }

    const activeBackend: ActiveRenderBackend = webgpuSupported
      ? 'webgpu'
      : glInfo.webgl2Supported
      ? 'webgl2'
      : 'unavailable';

    const report: GraphicsRuntimeReport = {
      webgpuSupported,
      webgl2Supported: glInfo.webgl2Supported,
      isSoftwareGl: glInfo.isSoftwareGl,
      activeBackend,
      adapterLabel,
      devicePixelRatio: dpr,
    };
    lastActiveReport = report;
    return report;
  })();
  return cachedProbe;
}

export function setLastActiveGraphicsReport(partial: Partial<GraphicsRuntimeReport>): void {
  const base: GraphicsRuntimeReport = lastActiveReport ?? {
    webgpuSupported: false,
    webgl2Supported: true,
    isSoftwareGl: false,
    activeBackend: 'webgl2',
    adapterLabel: 'Auto',
    devicePixelRatio: typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
  };
  lastActiveReport = { ...base, ...partial };
}

export function getLastActiveGraphicsReport(): GraphicsRuntimeReport | null {
  return lastActiveReport;
}
