"use client";

import { useEffect, useRef } from "react";

/**
 * Aurora borealis rendered with a small WebGL fragment shader.
 *
 * Look (per Nofffie's reference clips): pure black sky; soft green curtains
 * that glow brightest along their lower edge and fade upward through teal
 * into violet; faint vertical rays that shimmer; ribbons flowing in waves.
 * Deliberately not too bright (soft tone-mapping).
 *
 * Perf: renders at reduced resolution, capped at 30fps, pauses when the tab is
 * hidden, one static frame with prefers-reduced-motion. Falls back to the CSS
 * glow underneath when WebGL is unavailable.
 */

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_dim;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}

// One aurora curtain. uv.y grows upward.
vec3 curtain(vec2 uv, float t, float base, float amp, float freq, float speed,
             float seed, float height, float bright) {
  float x = uv.x;
  // Ribbon centre line: travelling waves + slow organic drift
  float wave = sin(x * freq + t * speed + seed) * amp
             + sin(x * freq * 2.3 - t * speed * 1.7 + seed * 2.0) * amp * 0.35
             + (fbm(vec2(x * 1.4 + t * 0.04, seed)) - 0.5) * amp * 1.8;
  float d = uv.y - (base + wave);

  // Sharp glow just below the edge, long soft tail above it
  float body = d < 0.0 ? exp(d * 60.0) : exp(-d / height);

  // Vertical rays: noise stretched vertically, sliding along the curtain
  float rays = fbm(vec2(x * 26.0 + wave * 18.0 + t * 0.10 + seed * 7.0, d * 1.4 - t * 0.12));
  rays = smoothstep(0.28, 0.86, rays);

  // Gentle shimmer
  float flick = 0.72 + 0.28 * noise(vec2(x * 10.0 - t * 1.1, t * 0.7 + seed));

  // Curtains brighten and fade along their length, slowly drifting
  float patchy = 0.35 + 0.85 * smoothstep(0.25, 0.75, fbm(vec2(x * 0.9 - t * 0.035, seed * 3.1)));

  float glow = body * (0.30 + 0.95 * rays) * flick * bright * patchy;
  glow += exp(-abs(d) * 95.0) * 0.30 * bright * patchy * (0.55 + 0.45 * rays); // bright lower rim

  vec3 green  = vec3(0.20, 1.00, 0.58);
  vec3 teal   = vec3(0.08, 0.70, 0.66);
  vec3 violet = vec3(0.30, 0.14, 0.66);
  float h = clamp(d / height * 0.8, 0.0, 1.0);
  vec3 col = mix(green, teal, smoothstep(0.0, 0.35, h));
  col = mix(col, violet, smoothstep(0.30, 1.0, h));
  return col * glow;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2(uv.x * max(aspect, 0.75), uv.y);
  float t = u_time;

  vec3 c = vec3(0.0);
  c += curtain(p, t, 0.58, 0.110, 1.8,  0.30, 1.3, 0.20, 0.72);
  c += curtain(p, t, 0.72, 0.070, 2.6, -0.24, 4.7, 0.14, 0.40);
  c += curtain(p, t, 0.46, 0.085, 1.3,  0.19, 8.1, 0.24, 0.32);

  c *= smoothstep(0.08, 0.48, uv.y);   // fade toward the bottom of the screen
  c = 1.0 - exp(-c * 0.95);            // soft tone-map: never harsh
  c *= u_dim;
  gl_FragColor = vec4(c, 1.0);
}
`;

const FRAME_MS = 1000 / 30;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function AuroraCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
    if (!gl) return; // CSS fallback stays visible

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uDim = gl.getUniformLocation(prog, "u_dim");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 760px)").matches;
    const scale = small ? 0.4 : 0.5;

    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };

    // Dim gently once the visitor scrolls past the first screen
    const dim = () => {
      const k = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
      return 1 - 0.4 * k * k * (3 - 2 * k);
    };

    const T0 = 12; // start mid-motion
    const draw = (sec: number) => {
      gl.uniform1f(uTime, T0 + sec);
      gl.uniform1f(uDim, dim());
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    resize();
    draw(0);
    canvas.classList.add("is-ready");

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
    });
    ro.observe(canvas);

    if (reduce) {
      const onScroll = () => draw(0);
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        ro.disconnect();
        window.removeEventListener("scroll", onScroll);
      };
    }

    let raf = 0;
    let last = 0;
    const start0 = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      last = now;
      draw((now - start0) / 1000);
    };
    const start = () => {
      if (!raf && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      stop();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="aurora__canvas" aria-hidden="true" />;
}
