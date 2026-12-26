"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../_lib/browser";

/*
 * Açılıştaki kara delik. Her piksel için bir ışık ışını Schwarzschild uzayında
 * adım adım ilerletilir; diskin deliğin üstünden ve altından görünmesi bu bükülmenin
 * sonucudur, elle çizilmiş bir şekil değildir. Uzunluk birimi olay ufku yarıçapıdır.
 */

const VERTEX = `attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

/** Disk ağır döndüğü için saniyede 30 kare yeter; bakış açısı değişirken sınır kalkar. */
const FRAME_MS = 1000 / 30;

/** Büyük ekranda da ekran kartını yormayan üst sınır. */
const MAX_PIXELS = 1_000_000;

const FRAGMENT = `
precision highp float;

uniform vec2 uCenter;
uniform float uUnit;
uniform float uTime;
uniform vec2 uLook;

const float R_IN = 2.7;
const float R_OUT = 8.6;
const float R_START = 10.5;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return v;
}

vec3 sky(vec3 d) {
  vec2 g = vec2(atan(d.z, d.x), asin(clamp(d.y, -1.0, 1.0))) * 26.0;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  vec2 o = (vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5) * 0.7;
  float s = smoothstep(0.045, 0.0, length(f - o)) * step(0.8, hash(id));
  return vec3(1.0, 0.94, 0.88) * s * (0.15 + 0.75 * hash(id + 1.3));
}

vec4 disk(vec3 hit, vec3 dir) {
  float r = length(hit.xz);
  float t = (r - R_IN) / (R_OUT - R_IN);
  float c = cos(uTime * 0.2);
  float s = sin(uTime * 0.2);
  vec2 q = mat2(c, -s, s, c) * hit.xz;
  // Gürültü yarıçap boyunca sık, dönüş yönünde seyrek: gaz halka halka uzar.
  float n = fbm(vec2(r * 5.2, 3.0) + q * 0.6);
  float fine = fbm(vec2(r * 15.0, 9.0) + q * 1.1);
  float density = smoothstep(0.2, 0.78, n) * 0.8 + fine * 0.42;
  density *= smoothstep(0.0, 0.05, t) * pow(max(1.0 - t, 0.0), 1.25);

  vec3 hot = vec3(1.0, 0.9, 0.74);
  vec3 coral = vec3(1.0, 0.353, 0.2);
  vec3 ember = vec3(0.42, 0.05, 0.05);
  vec3 color = mix(hot, coral, smoothstep(0.02, 0.36, t));
  color = mix(color, ember, smoothstep(0.36, 0.95, t));

  // Bize doğru dönen taraf parlar, uzaklaşan taraf söner.
  vec3 tangent = normalize(vec3(-hit.z, 0.0, hit.x));
  float beta = 0.62 / sqrt(r);
  float doppler = 1.0 / (1.0 + beta * dot(tangent, dir));
  float glow = pow(doppler, 3.2) * (0.55 + 3.0 * pow(max(1.0 - t, 0.0), 3.0));

  return vec4(color * glow, clamp(density * 1.5, 0.0, 1.0));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - uCenter) / uUnit;
  float roll = -0.3;
  uv = mat2(cos(roll), -sin(roll), sin(roll), cos(roll)) * uv;

  float yaw = uLook.x * 0.35;
  float pitch = 0.135 + uLook.y * 0.09;
  vec3 ro = 16.0 * vec3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch));
  vec3 fw = normalize(-ro);
  vec3 rt = normalize(cross(fw, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(rt, fw);
  vec3 dir = normalize(uv.x * rt + uv.y * up + 1.36 * fw);

  vec3 color = vec3(0.0);
  float through = 1.0;
  bool captured = false;

  // Deliğin yanından bile geçmeyen ışınlar hiç hesaplanmaz.
  float b = dot(ro, dir);
  float disc = b * b - dot(ro, ro) + R_START * R_START;
  if (disc > 0.0) {
    vec3 pos = ro + dir * (-b - sqrt(disc));
    vec3 h = cross(pos, dir);
    float h2 = dot(h, h);

    for (int i = 0; i < 120; i++) {
      float r2 = dot(pos, pos);
      float r = sqrt(r2);
      if (r < 1.0) { captured = true; break; }
      if (r > R_START + 0.1 && dot(pos, dir) > 0.0) break;
      if (through < 0.02) break;

      float dt = clamp((r - 0.85) * 0.17, 0.035, 0.8);
      vec3 next = pos + dir * dt;
      dir += -1.5 * h2 * pos / (r2 * r2 * r) * dt;

      if (pos.y * next.y < 0.0) {
        vec3 hit = mix(pos, next, pos.y / (pos.y - next.y));
        float rr = length(hit.xz);
        if (rr > R_IN && rr < R_OUT) {
          vec4 d = disk(hit, normalize(dir));
          color += d.rgb * d.a * through;
          through *= 1.0 - d.a * 0.92;
        }
      }
      color += vec3(1.0, 0.42, 0.24) * 0.0022 * dt / (0.03 + abs(r - 1.5)) * through;
      pos = next;
    }
  }

  if (!captured) color += sky(normalize(dir)) * through;

  color = 1.0 - exp(-color * 1.25);
  color += vec3(0.0431, 0.0431, 0.0392) * (captured ? 0.35 : 1.0);
  color += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 128.0;
  gl_FragColor = vec4(color, 1.0);
}
`;

function compile(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export function BlackHole() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: "high-performance",
    });
    // WebGL yoksa arkadaki CSS ışıması görünür kalır.
    if (!canvas || !gl) return;
    const program = compile(gl);
    if (!program) return;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uCenter = uniform("uCenter");
    const uUnit = uniform("uUnit");
    const uTime = uniform("uTime");
    const uLook = uniform("uLook");

    let quality = 1;
    let frame = 0;
    let visible = true;
    let time = 12;
    let last = 0;
    let slow = 0;
    let calm = 0;
    let patience = 2000;
    const look = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const draw = () => {
      gl.uniform1f(uTime, time);
      gl.uniform2f(uLook, look.x, look.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.ready = "true";
    };

    const resize = () => {
      const area = Math.max(1, canvas.clientWidth * canvas.clientHeight);
      const density = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(MAX_PIXELS / area));
      const scale = density * quality;
      const width = Math.max(1, Math.round(canvas.clientWidth * scale));
      const height = Math.max(1, Math.round(canvas.clientHeight * scale));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      const portrait = width / height < 0.95;
      gl.uniform2f(uCenter, width * (portrait ? 0.56 : 0.695), height * (portrait ? 0.69 : 0.6));
      gl.uniform1f(uUnit, portrait ? Math.min(width * 1.12, height * 0.8) : height * 1.02);
      draw();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const delta = last ? now - last : FRAME_MS;
      const turning = Math.hypot(target.x - look.x, target.y - look.y) > 0.004;
      if (!turning && delta < FRAME_MS - 3) return;
      last = now;
      time += Math.min(delta, 60) / 1000;
      const ease = 1 - Math.exp(-Math.min(delta, 60) / 380);
      look.x += (target.x - look.x) * ease;
      look.y += (target.y - look.y) * ease;
      draw();

      // Ekran kartı yetişemezse netlik bir kademe düşer, rahatlayınca geri yükselir.
      // Her düşüşte bekleme uzar; böylece netlik sürekli inip çıkmaz.
      const late = delta > 45;
      slow = late ? slow + 1 : Math.max(0, slow - 1);
      calm = late ? 0 : calm + delta;
      if (slow > 12 && quality > 0.6) {
        quality = Math.max(0.6, quality * 0.8);
        slow = 0;
        patience = Math.min(patience * 1.5, 30_000);
        resize();
      } else if (calm > patience && quality < 1) {
        quality = Math.min(1, quality / 0.8);
        calm = 0;
        resize();
      }
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !reducedMotion) frame = requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      target.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    // Telefon ekran kartını geri alırsa (uzun süre arka planda kalınca) sahne yeniden kurulur.
    const onLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
    };
    const onRestored = () => setAttempt((value) => value + 1);

    const resizeObserver = new ResizeObserver(resize);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    resizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    if (!reducedMotion) window.addEventListener("pointermove", onPointerMove, { passive: true });
    resize();
    sync();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteProgram(program);
    };
  }, [reducedMotion, attempt]);

  return <canvas ref={canvasRef} className="blackHole" aria-hidden="true" />;
}
