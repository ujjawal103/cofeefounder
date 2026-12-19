import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "../hooks/useTheme.js";

const THEME_PALETTES = {
  light: {
    paper: [0.98, 0.973, 0.949],      // #FAF8F2
    wash: [0.949, 0.933, 0.89],       // #F2EEE3
    accent: [0.714, 0.541, 0.212],    // #B68A36
    lineStrength: 0.055,
    rippleLineStrength: 0.095,
    glowStrength: 0.035,
    grainStrength: 0.011,
    particleColor: 0xb68a36,
    particleOpacity: 0.22,
  },
  dark: {
    paper: [0.082, 0.078, 0.067],     // #151411
    wash: [0.125, 0.118, 0.098],      // #201E19
    accent: [0.816, 0.651, 0.306],    // #D0A64E
    lineStrength: 0.07,
    rippleLineStrength: 0.18,
    glowStrength: 0.065,
    grainStrength: 0.016,
    particleColor: 0xd0a64e,
    particleOpacity: 0.28,
  },
};

function resolveThemeKey(themeValue) {
  if (themeValue === "dark" || themeValue === "light") return themeValue;
  if (typeof document !== "undefined") {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }
  return "light";
}

const BG_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const BG_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform vec2 uRes;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform vec3 uPaper;
  uniform vec3 uWash;
  uniform vec3 uAccent;
  uniform float uLineStrength;
  uniform float uRippleLineStrength;
  uniform float uGlowStrength;
  uniform float uGrainStrength;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.05 + 4.1;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = uRes.x / uRes.y;
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
    vec2 mp = (uPointer - 0.5) * vec2(aspect, 1.0);

    float dist = length(p - mp);
    float ripple = exp(-dist * dist * 6.5);

    vec2 q = p + (p - mp) * ripple * 0.14;
    float n = fbm(q * 2.6 + vec2(uTime * 0.02, uScroll * 0.00025));

    // Delicate architectural topographic contour lines reactive to theme
    float h = n * 6.5 + ripple * 0.65 - uTime * 0.02;
    float line = smoothstep(0.47, 0.5, abs(fract(h) - 0.5));

    vec3 col = mix(uPaper, uWash, smoothstep(0.25, 0.85, n) * 0.9);
    col = mix(col, uAccent, line * (uLineStrength + ripple * uRippleLineStrength));
    col = mix(col, uAccent, ripple * uGlowStrength);

    // Extremely fine archival grain
    col += (hash(vUv * uRes + fract(uTime) * 10.0) - 0.5) * uGrainStrength;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function AmbientCanvas() {
  const canvasRef = useRef(null);
  const shaderMatRef = useRef(null);
  const pointsMatRef = useRef(null);
  const renderOnceRef = useRef(null);
  const themeRef = useRef(resolveThemeKey());
  const targetPaletteRef = useRef(THEME_PALETTES[themeRef.current]);
  const { theme } = useTheme();

  // Keep target palette updated without recreating the Three.js scene
  useEffect(() => {
    const activeTheme = resolveThemeKey(theme);
    themeRef.current = activeTheme;
    const next = THEME_PALETTES[activeTheme];
    targetPaletteRef.current = next;

    // Immediate update for reduced-motion users
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced && shaderMatRef.current && pointsMatRef.current) {
      const u = shaderMatRef.current.uniforms;
      u.uPaper.value.setRGB(...next.paper);
      u.uWash.value.setRGB(...next.wash);
      u.uAccent.value.setRGB(...next.accent);
      u.uLineStrength.value = next.lineStrength;
      u.uRippleLineStrength.value = next.rippleLineStrength;
      u.uGlowStrength.value = next.glowStrength;
      u.uGrainStrength.value = next.grainStrength;
      pointsMatRef.current.color.setHex(next.particleColor);
      pointsMatRef.current.opacity = next.particleOpacity;
      renderOnceRef.current?.();
    }
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const initial = THEME_PALETTES[resolveThemeKey(themeRef.current)];
    targetPaletteRef.current = initial;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const pr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(pr);

    const scene = new THREE.Scene();
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const mat = new THREE.ShaderMaterial({
      vertexShader: BG_VERT,
      fragmentShader: BG_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uRes: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uPointer: { value: new THREE.Vector2(0.5, 0.5) },
        uPaper: { value: new THREE.Color(...initial.paper) },
        uWash: { value: new THREE.Color(...initial.wash) },
        uAccent: { value: new THREE.Color(...initial.accent) },
        uLineStrength: { value: initial.lineStrength },
        uRippleLineStrength: { value: initial.rippleLineStrength },
        uGlowStrength: { value: initial.glowStrength },
        uGrainStrength: { value: initial.grainStrength },
      },
    });
    shaderMatRef.current = mat;

    const geo = new THREE.PlaneGeometry(2, 2);
    scene.add(new THREE.Mesh(geo, mat));

    // Subtle floating metallic gold dust motes
    const ptScene = new THREE.Scene();
    const ptCam = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 20);
    ptCam.position.z = 5;

    const count = window.innerWidth < 768 ? 50 : 95;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
      seeds[i] = Math.random();
    }
    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const ptMat = new THREE.PointsMaterial({
      color: initial.particleColor,
      size: 0.032,
      transparent: true,
      opacity: initial.particleOpacity,
      depthWrite: false,
    });
    pointsMatRef.current = ptMat;
    const points = new THREE.Points(ptGeo, ptMat);
    ptScene.add(points);

    const pointerTarget = new THREE.Vector2(0.5, 0.5);
    const tempColor = new THREE.Color();
    const onMove = (e) => {
      pointerTarget.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    };

    const draw = (t) => {
      mat.uniforms.uTime.value = t;
      renderer.clear();
      renderer.render(scene, cam);
      renderer.clearDepth();
      renderer.render(ptScene, ptCam);
    };

    renderOnceRef.current = () => draw(0);

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      mat.uniforms.uRes.value.set(w, h);
      ptCam.aspect = w / h;
      ptCam.updateProjectionMatrix();
      if (reduced) draw(0);
    };

    let raf = 0;
    const start = performance.now();
    let smoothScroll = window.scrollY;
    renderer.autoClear = false;

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    if (reduced) {
      draw(0);
    } else {
      const tick = (now) => {
        raf = requestAnimationFrame(tick);
        const t = (now - start) * 0.001;
        smoothScroll += (window.scrollY - smoothScroll) * 0.08;
        mat.uniforms.uScroll.value = smoothScroll;
        mat.uniforms.uPointer.value.lerp(pointerTarget, 0.06);

        // Smoothly interpolate theme colors in shader without rebuilding renderer
        const p = targetPaletteRef.current;
        const u = mat.uniforms;
        tempColor.setRGB(...p.paper);
        u.uPaper.value.lerp(tempColor, 0.08);
        tempColor.setRGB(...p.wash);
        u.uWash.value.lerp(tempColor, 0.08);
        tempColor.setRGB(...p.accent);
        u.uAccent.value.lerp(tempColor, 0.08);
        u.uLineStrength.value += (p.lineStrength - u.uLineStrength.value) * 0.08;
        u.uRippleLineStrength.value += (p.rippleLineStrength - u.uRippleLineStrength.value) * 0.08;
        u.uGlowStrength.value += (p.glowStrength - u.uGlowStrength.value) * 0.08;
        u.uGrainStrength.value += (p.grainStrength - u.uGrainStrength.value) * 0.08;
        tempColor.setHex(p.particleColor);
        ptMat.color.lerp(tempColor, 0.08);
        ptMat.opacity += (p.particleOpacity - ptMat.opacity) * 0.08;

        for (let i = 0; i < count; i++) {
          const yIdx = i * 3 + 1;
          positions[yIdx] += 0.0012 + seeds[i] * 0.0008;
          if (positions[yIdx] > 3.6) positions[yIdx] = -3.6;
        }
        ptGeo.attributes.position.needsUpdate = true;
        points.position.y = (smoothScroll * 0.0004) % 1;

        draw(t);
      };
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      renderOnceRef.current = null;
      shaderMatRef.current = null;
      pointsMatRef.current = null;
      geo.dispose();
      mat.dispose();
      ptGeo.dispose();
      ptMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none bg-[var(--color-background)] [@media(pointer:coarse)]:opacity-60"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
