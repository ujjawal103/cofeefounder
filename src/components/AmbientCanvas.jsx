import { useEffect, useRef } from "react";
import * as THREE from "three";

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

    // Delicate architectural topographic contour lines on gallery white
    float h = n * 6.5 + ripple * 0.65 - uTime * 0.02;
    float line = smoothstep(0.47, 0.5, abs(fract(h) - 0.5));

    vec3 paper = vec3(1.0, 1.0, 1.0);
    vec3 warmWash = vec3(0.972, 0.960, 0.945);
    vec3 bronze = vec3(0.431, 0.290, 0.161);

    vec3 col = mix(paper, warmWash, smoothstep(0.25, 0.85, n) * 0.85);
    col = mix(col, bronze, line * (0.045 + ripple * 0.085));
    col = mix(col, bronze, ripple * 0.028);

    // Extremely fine paper grain
    col += (hash(vUv * uRes + fract(uTime) * 10.0) - 0.5) * 0.012;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function AmbientCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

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
      },
    });

    const geo = new THREE.PlaneGeometry(2, 2);
    scene.add(new THREE.Mesh(geo, mat));

    // Subtle floating bronze dust motes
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
      color: 0x6e4a29,
      size: 0.032,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    const points = new THREE.Points(ptGeo, ptMat);
    ptScene.add(points);

    const pointerTarget = new THREE.Vector2(0.5, 0.5);
    const onMove = (e) => {
      pointerTarget.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    };

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      mat.uniforms.uRes.value.set(w, h);
      ptCam.aspect = w / h;
      ptCam.updateProjectionMatrix();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let start = performance.now();
    let smoothScroll = window.scrollY;
    renderer.autoClear = false;

    const draw = (t) => {
      mat.uniforms.uTime.value = t;
      renderer.clear();
      renderer.render(scene, cam);
      renderer.clearDepth();
      renderer.render(ptScene, ptCam);
    };

    if (reduced) {
      draw(0);
    } else {
      const tick = (now) => {
        raf = requestAnimationFrame(tick);
        const t = (now - start) * 0.001;
        smoothScroll += (window.scrollY - smoothScroll) * 0.08;
        mat.uniforms.uScroll.value = smoothScroll;
        mat.uniforms.uPointer.value.lerp(pointerTarget, 0.06);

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
      geo.dispose();
      mat.dispose();
      ptGeo.dispose();
      ptMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="fd-ambient-wrap" aria-hidden="true">
      <canvas ref={canvasRef} className="fd-ambient-canvas" />
    </div>
  );
}
