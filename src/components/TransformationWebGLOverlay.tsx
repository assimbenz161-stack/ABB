import React, { useEffect, useRef } from 'react';
import { EXTRACT_Y_TEXTURE_URLS } from '../game/battlefieldVfxExtractY';

interface TransformationWebGLOverlayProps {
  primaryColor?: string;
  secondaryColor?: string;
  durationMs?: number;
  loop?: boolean;
  className?: string;
}

function hexToRgbNorm(hex: string, fallback: [number, number, number]): [number, number, number] {
  const clean = hex.trim().replace('#', '');
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16) / 255;
    const g = parseInt(clean[1] + clean[1], 16) / 255;
    const b = parseInt(clean[2] + clean[2], 16) / 255;
    return [r, g, b];
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) {
      return [r, g, b];
    }
  }
  return fallback;
}

const VERT_SRC = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Hollow-center perimeter metamorphosis shader:
// Zero white wash inside the card portrait (r < 0.36 has strictly 0.0 alpha).
// High-contrast molten/arcane energy veins, jagged arcs & octagonal sigil ring around the outer frame.
const FRAG_SRC = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;

uniform float u_time;
uniform float u_progress;
uniform vec3 u_primary;
uniform vec3 u_secondary;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec2 p = v_uv * 2.0 - 1.0;
  float r = length(p);

  // Strict hollow-interior & clip-free outer containment mask
  float innerClear = smoothstep(0.36, 0.54, r);
  float outerFade = smoothstep(0.96, 0.56, r);
  float bandMask = innerClear * outerFade;
  if (bandMask <= 0.001) {
    outColor = vec4(0.0);
    return;
  }

  float angle = atan(p.y, p.x);
  float spin = u_time * 3.8 + (1.0 - r) * 6.0;
  float n = noise(p * 4.5 + vec2(u_time * 1.4, -u_time * 1.1));

  // Swirling dark-fantasy arcane filaments strictly in the perimeter aura
  float arms = sin(angle * 7.0 - spin + n * 3.4);
  float filaments = pow(max(0.0, arms * 0.5 + 0.5), 3.2);

  // Expanding outer shockwave ring (starts at frame rim, never floods center)
  float waveRadius = mix(0.42, 0.90, clamp(u_progress * 1.08, 0.0, 1.0));
  float shockRing = exp(-abs(r - waveRadius) * 24.0) * (1.0 - u_progress * 0.55);

  // Forged octagonal perimeter sigil
  float oct = cos(floor(0.5 + angle / 0.785398) * 0.785398 - angle) * r;
  float runeRing = exp(-abs(oct - (0.50 + 0.04 * sin(u_time * 5.0))) * 34.0);

  // Sharp lightning micro-cracks along rim
  float bolt = pow(max(0.0, 1.0 - abs(sin(angle * 11.0 + n * 4.8 + u_time * 6.0)) * 5.5), 2.5);

  float envelope = sin(clamp(u_progress, 0.0, 1.0) * 3.14159265);

  vec3 col = mix(u_primary, u_secondary, clamp(filaments * 0.65 + shockRing * 0.8 + bolt * 0.5, 0.0, 1.0));
  col += u_secondary * (runeRing * 0.85 + bolt * 0.45);
  col += u_primary * shockRing * 0.55;

  float alpha = bandMask * clamp((filaments * 0.62 + shockRing * 0.95 + runeRing * 0.72 + bolt * 0.48) * (0.28 + 0.85 * envelope), 0.0, 0.92);
  outColor = vec4(col * alpha, alpha);
}
`;

/**
 * Triple-layer Transformation Engine (WebGL2 perimeter shader + 2D Canvas forged sigil/sparks + hollow-masked WebP Extract Y ring).
 * Leaves the inner card artwork 100% crisp with zero white core washout and zero rectangular edge clipping.
 */
export const TransformationWebGLOverlay: React.FC<TransformationWebGLOverlayProps> = ({
  primaryColor = '#f59e0b',
  secondaryColor = '#38bdf8',
  durationMs = 1050,
  loop = false,
  className = '',
}) => {
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const glCanvas = glCanvasRef.current;
    const fxCanvas = fxCanvasRef.current;
    if (!glCanvas || !fxCanvas) return;

    const primaryRgb = hexToRgbNorm(primaryColor, [0.96, 0.62, 0.04]);
    const secondaryRgb = hexToRgbNorm(secondaryColor, [0.22, 0.74, 0.97]);

    let gl: WebGL2RenderingContext | null = null;
    let program: WebGLProgram | null = null;
    let vao: WebGLVertexArrayObject | null = null;
    let vbo: WebGLBuffer | null = null;
    let uTimeLoc: WebGLUniformLocation | null = null;
    let uProgLoc: WebGLUniformLocation | null = null;
    let uPrimLoc: WebGLUniformLocation | null = null;
    let uSecLoc: WebGLUniformLocation | null = null;

    try {
      gl = glCanvas.getContext('webgl2', {
        alpha: true,
        antialias: true,
        premultipliedAlpha: true,
      });
      if (gl) {
        const vs = gl.createShader(gl.VERTEX_SHADER);
        const fs = gl.createShader(gl.FRAGMENT_SHADER);
        if (vs && fs) {
          gl.shaderSource(vs, VERT_SRC);
          gl.compileShader(vs);
          gl.shaderSource(fs, FRAG_SRC);
          gl.compileShader(fs);
          if (gl.getShaderParameter(vs, gl.COMPILE_STATUS) && gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
            program = gl.createProgram();
            if (program) {
              gl.attachShader(program, vs);
              gl.attachShader(program, fs);
              gl.linkProgram(program);
              if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
                gl.deleteProgram(program);
                program = null;
              }
            }
          }
          gl.deleteShader(vs);
          gl.deleteShader(fs);
        }

        if (program) {
          vao = gl.createVertexArray();
          gl.bindVertexArray(vao);
          vbo = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
          );
          const posLoc = gl.getAttribLocation(program, 'a_pos');
          gl.enableVertexAttribArray(posLoc);
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
          uTimeLoc = gl.getUniformLocation(program, 'u_time');
          uProgLoc = gl.getUniformLocation(program, 'u_progress');
          uPrimLoc = gl.getUniformLocation(program, 'u_primary');
          uSecLoc = gl.getUniformLocation(program, 'u_secondary');
        }
      }
    } catch {
      gl = null;
      program = null;
    }

    const fxCtx = fxCanvas.getContext('2d');
    const particles = Array.from({ length: 26 }, (_, i) => {
      const a = (i / 26) * Math.PI * 2;
      return {
        angle: a,
        speed: 0.55 + ((i * 37) % 100) / 140,
        size: 1.7 + (i % 3) * 0.9,
        orbit: 0.56 + ((i * 41) % 100) / 360,
        isSecondary: i % 3 === 0,
      };
    });

    const startTs = performance.now();
    const safeDur = Math.max(450, durationMs);
    let rafId = 0;

    const renderFrame = (now: number) => {
      const elapsed = now - startTs;
      const progress = loop ? (elapsed % safeDur) / safeDur : Math.min(1, elapsed / safeDur);
      const timeSec = elapsed / 1000;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(64, Math.round((fxCanvas.clientWidth || 180) * dpr));
      const h = Math.max(64, Math.round((fxCanvas.clientHeight || 240) * dpr));

      if (gl && program && vao) {
        if (glCanvas.width !== w || glCanvas.height !== h) {
          glCanvas.width = w;
          glCanvas.height = h;
        }
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(program);
        gl.bindVertexArray(vao);
        gl.uniform1f(uTimeLoc, timeSec);
        gl.uniform1f(uProgLoc, progress);
        gl.uniform3fv(uPrimLoc, primaryRgb);
        gl.uniform3fv(uSecLoc, secondaryRgb);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      if (fxCtx) {
        if (fxCanvas.width !== w || fxCanvas.height !== h) {
          fxCanvas.width = w;
          fxCanvas.height = h;
        }
        fxCtx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const maxR = Math.min(w, h) * 0.46;
        const envelope = Math.sin(progress * Math.PI);

        fxCtx.save();
        fxCtx.globalCompositeOperation = 'lighter';

        // Crisp hollow-center ring fallback if WebGL2 is unavailable
        if (!program) {
          const hollowGrad = fxCtx.createRadialGradient(cx, cy, maxR * 0.46, cx, cy, maxR);
          hollowGrad.addColorStop(0, 'rgba(0,0,0,0)');
          hollowGrad.addColorStop(0.28, `${primaryColor}${Math.round(envelope * 135).toString(16).padStart(2, '0')}`);
          hollowGrad.addColorStop(0.65, `${secondaryColor}${Math.round(envelope * 95).toString(16).padStart(2, '0')}`);
          hollowGrad.addColorStop(1, 'rgba(0,0,0,0)');
          fxCtx.fillStyle = hollowGrad;
          fxCtx.beginPath();
          fxCtx.arc(cx, cy, maxR, 0, Math.PI * 2);
          fxCtx.fill();
        }

        // Expanding perimeter shockwave (strictly around outer frame, >= 48% radius)
        const ringR = maxR * (0.48 + progress * 0.46);
        fxCtx.strokeStyle = secondaryColor;
        fxCtx.globalAlpha = Math.max(0, (1 - progress * 0.7) * envelope * 0.88);
        fxCtx.lineWidth = Math.max(1.4, 2.2 * dpr);
        fxCtx.beginPath();
        fxCtx.arc(cx, cy, ringR, 0, Math.PI * 2);
        fxCtx.stroke();

        // Rotating forged octagon rune outline around the card perimeter
        const octR = maxR * (0.58 + 0.08 * Math.sin(progress * Math.PI));
        fxCtx.strokeStyle = primaryColor;
        fxCtx.globalAlpha = envelope * 0.72;
        fxCtx.lineWidth = Math.max(1.2, 1.8 * dpr);
        fxCtx.beginPath();
        for (let k = 0; k <= 8; k++) {
          const theta = (k / 8) * Math.PI * 2 + timeSec * 1.8;
          const vx = cx + Math.cos(theta) * octR;
          const vy = cy + Math.sin(theta) * octR;
          if (k === 0) fxCtx.moveTo(vx, vy);
          else fxCtx.lineTo(vx, vy);
        }
        fxCtx.stroke();

        // Orbiting outer sparks (strictly outside inner card face)
        particles.forEach((pt) => {
          const theta = pt.angle + timeSec * pt.speed * 3.1;
          const radial = maxR * Math.min(0.95, pt.orbit + progress * 0.28);
          const px = cx + Math.cos(theta) * radial;
          const py = cy + Math.sin(theta) * radial - progress * h * 0.04;
          fxCtx.fillStyle = pt.isSecondary ? secondaryColor : primaryColor;
          fxCtx.globalAlpha = envelope * 0.85;
          fxCtx.beginPath();
          fxCtx.arc(px, py, pt.size * dpr, 0, Math.PI * 2);
          fxCtx.fill();
        });
        fxCtx.restore();
      }

      if (loop || progress < 1) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      if (gl) {
        if (vbo) gl.deleteBuffer(vbo);
        if (vao) gl.deleteVertexArray(vao);
        if (program) gl.deleteProgram(program);
      }
    };
  }, [primaryColor, secondaryColor, durationMs, loop]);

  const dur = `${Math.max(0.55, durationMs / 1000).toFixed(2)}s`;

  return (
    <div
      aria-hidden="true"
      data-testid="transformation-webgl-overlay"
      className={`pointer-events-none absolute -inset-7 z-40 flex items-center justify-center overflow-visible ${className}`}
    >
      {/* Hollow-masked Extract Y WebP rune corona around outer perimeter only */}
      <img
        src={EXTRACT_Y_TEXTURE_URLS.scrollRuneRing}
        alt=""
        draggable={false}
        className="animate-extract-y-vortex-3d absolute left-1/2 top-1/2 w-[112%] h-[112%] object-contain pointer-events-none select-none opacity-80"
        style={
          {
            mixBlendMode: 'screen',
            maskImage:
              'radial-gradient(circle at center, transparent 38%, rgba(0,0,0,0.85) 56%, black 76%, transparent 98%)',
            WebkitMaskImage:
              'radial-gradient(circle at center, transparent 38%, rgba(0,0,0,0.85) 56%, black 76%, transparent 98%)',
            '--vfx-spin-dur': `${Math.max(2.4, Number(dur.replace('s', '')) * 2.2).toFixed(2)}s`,
          } as React.CSSProperties
        }
      />
      <canvas ref={glCanvasRef} className="absolute inset-0 w-full h-full block" />
      <canvas ref={fxCanvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
};
