import { useCallback, useEffect, useRef, useState } from "react";
import {
    Outlet,
    useBlocker,
    useLocation,
} from "react-router-dom";
import { motion } from "framer-motion";
import * as THREE from "three";

const COVER_DURATION = 600;
const REVEAL_DURATION = 350;

export default function PageTransition() {
    const location = useLocation();

    const [phase, setPhase] = useState("idle");

    const timerRef = useRef(null);
    const pendingNavigation = useRef(false);
    const initialKey = useRef(location.key);

    // Intercept navigation before the destination page renders.
    const blocker = useBlocker(({ currentLocation, nextLocation }) => {
        return (
            currentLocation.pathname !== nextLocation.pathname ||
            currentLocation.search !== nextLocation.search ||
            currentLocation.hash !== nextLocation.hash
        );
    });

    // Start covering the existing page.
    useEffect(() => {
        if (blocker.state !== "blocked") return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const duration = reducedMotion ? 1 : COVER_DURATION;

        setPhase("cover");

        clearTimeout(timerRef.current);

        timerRef.current = window.setTimeout(() => {
            pendingNavigation.current = true;
            blocker.proceed();
        }, duration);

        return () => clearTimeout(timerRef.current);
    }, [blocker.state]);

    // Reveal only after React Router changes the location.
    useEffect(() => {
        if (location.key === initialKey.current) return;

        initialKey.current = location.key;

        if (pendingNavigation.current) {
            pendingNavigation.current = false;
            setPhase("reveal");
        }
    }, [location.key]);

    useEffect(() => {
        return () => clearTimeout(timerRef.current);
    }, []);

    const handleRevealComplete = useCallback(() => {
        setPhase((current) =>
            current === "reveal" ? "idle" : current
        );
    }, []);

    return (
        <>
            {/* Destination route is controlled by React Router */}
            <Outlet />

            {phase !== "idle" && (
                <motion.div
                    className="fixed inset-0 z-[99999] pointer-events-none overflow-hidden"
                    initial={{ opacity: 1 }}
                    animate={{
                        opacity: phase === "reveal" ? 0 : 1,
                    }}
                    transition={{
                        duration: phase === "reveal" ? 0.35 : 0,
                        ease: [0.76, 0, 0.24, 1],
                    }}
                    onAnimationComplete={() => {
                        if (phase === "reveal") {
                            handleRevealComplete();
                        }
                    }}
                    aria-hidden="true"
                >
                    <CulinaryWave phase={phase} />
                </motion.div>
            )}
        </>
    );
}

function readThemeColor(variable, fallback) {
    const value = getComputedStyle(document.documentElement)
        .getPropertyValue(variable)
        .trim();

    try {
        return value ? new THREE.Color(value) : new THREE.Color(fallback);
    } catch {
        return new THREE.Color(fallback);
    }
}

function CulinaryWave({ phase }) {
    const canvasRef = useRef(null);
    const phaseRef = useRef(phase);

    useEffect(() => {
        phaseRef.current = phase;
    }, [phase]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const scene = new THREE.Scene();

        const camera = new THREE.OrthographicCamera(
            -1, 1, 1, -1, 0, 1
        );

        const renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: false,
            powerPreference: "low-power",
        });

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio || 1, 1.5)
        );

        const background = readThemeColor(
            "--color-background",
            "#FAF8F2"
        );

        const surface = readThemeColor(
            "--color-surface",
            "#F2EEE3"
        );

        const gold = readThemeColor(
            "--color-primary",
            "#B68A36"
        );

        const uniforms = {
            uTime: { value: 0 },
            uProgress: { value: 0 },
            uResolution: {
                value: new THREE.Vector2(
                    window.innerWidth,
                    window.innerHeight
                ),
            },
            uBackground: { value: background },
            uSurface: { value: surface },
            uGold: { value: gold },
        };

        const material = new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            uniforms,

            vertexShader: `
        varying vec2 vUv;

        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,

            fragmentShader: `
        precision highp float;

        varying vec2 vUv;

        uniform float uTime;
        uniform float uProgress;
        uniform vec2 uResolution;

        uniform vec3 uBackground;
        uniform vec3 uSurface;
        uniform vec3 uGold;

        float hash(vec2 p) {
          return fract(
            sin(dot(p, vec2(127.1, 311.7))) *
            43758.5453
          );
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);

          f = f * f * (3.0 - 2.0 * f);

          return mix(
            mix(
              hash(i),
              hash(i + vec2(1.0, 0.0)),
              f.x
            ),
            mix(
              hash(i + vec2(0.0, 1.0)),
              hash(i + vec2(1.0, 1.0)),
              f.x
            ),
            f.y
          );
        }

        void main() {
          vec2 uv = vUv;

          float aspect = uResolution.x / uResolution.y;

          // Gentle organic distortion
          float movement = noise(
            uv * vec2(2.5, 3.5) +
            vec2(uTime * 0.08, -uTime * 0.06)
          );

          float steam = sin(
            uv.y * 7.0 +
            uTime * 0.55 +
            movement * 2.0
          ) * 0.025;

          float organicWave =
            uv.x +
            (movement - 0.5) * 0.10 +
            steam;

          // Left-to-right flowing coverage
          float boundary =
            uProgress * (1.0 + 0.12 / aspect) -
            organicWave;

          float coverage = smoothstep(
            -0.012,
            0.012,
            boundary
          );

          // Thin champagne-gold boundary
          float goldEdge = exp(
            -abs(boundary) * 90.0
          );

          // Soft highlight just inside the wave
          float softEdge = exp(
            -abs(boundary) * 13.0
          );

          // A very subtle cream gradient
          float atmosphere = smoothstep(
            0.0,
            1.0,
            uv.y + movement * 0.08
          );

          vec3 baseColor = mix(
            uBackground,
            uSurface,
            atmosphere * 0.35
          );

          // Fine gold highlight, restrained and elegant
          vec3 finalColor = mix(
            baseColor,
            uGold,
            goldEdge * 0.55
          );

          finalColor = mix(
            finalColor,
            mix(uSurface, uGold, 0.18),
            softEdge * 0.12
          );

          float alpha = max(
            coverage,
            goldEdge * 0.45
          );

          gl_FragColor = vec4(finalColor, alpha);
        }
      `,
        });

        const geometry = new THREE.PlaneGeometry(2, 2);
        const mesh = new THREE.Mesh(geometry, material);

        scene.add(mesh);

        const animation = {
            from: 0,
            to: 0,
            start: 0,
            duration: COVER_DURATION,
            running: false,
        };

        const ease = (t) =>
            t < 0.5
                ? 4 * t * t * t
                : 1 - Math.pow(-2 * t + 2, 3) / 2;

        const resize = () => {
            renderer.setSize(
                window.innerWidth,
                window.innerHeight
            );

            uniforms.uResolution.value.set(
                window.innerWidth,
                window.innerHeight
            );
        };

        resize();

        window.addEventListener("resize", resize);

        let raf;
        let disposed = false;
        let previousPhase = null;


        const startAnimation = (nextPhase, now) => {
            // Only animate the wave forward.
            if (nextPhase !== "cover") return;

            animation.from = 0;
            animation.to = 1;
            animation.start = now;

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            animation.duration = reducedMotion ? 1 : COVER_DURATION;
            animation.running = true;
        };


        const render = (now) => {
            if (disposed) return;

            const currentPhase = phaseRef.current;

            if (
                currentPhase !== "idle" &&
                currentPhase !== previousPhase
            ) {
                startAnimation(currentPhase, now);
            }

            previousPhase = currentPhase;

            if (animation.running) {
                const elapsed = now - animation.start;

                const progress = Math.min(
                    elapsed / animation.duration,
                    1
                );

                uniforms.uProgress.value =
                    THREE.MathUtils.lerp(
                        animation.from,
                        animation.to,
                        ease(progress)
                    );

                if (progress >= 1) {
                    animation.running = false;
                }
            }

            uniforms.uTime.value = now * 0.001;

            renderer.render(scene, camera);

            raf = requestAnimationFrame(render);
        };

        raf = requestAnimationFrame(render);

        return () => {
            disposed = true;

            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);

            geometry.dispose();
            material.dispose();
            renderer.dispose();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full"
        />
    );
}
