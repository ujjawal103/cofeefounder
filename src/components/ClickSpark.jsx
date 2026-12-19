import { useEffect, useRef } from "react";
import { useTheme } from "../hooks/useTheme.js";

export default function ClickSpark({
  sparkColor,
  sparkCount = 10,
  sparkRadius = 18,
  duration = 420,
}) {
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);
  const colorRef = useRef("#b68a36");
  const { theme } = useTheme();

  useEffect(() => {
    if (sparkColor) {
      colorRef.current = sparkColor;
      return;
    }
    const token = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-primary")
      .trim();
    colorRef.current = token || (theme === "dark" ? "#d0a64e" : "#b68a36");
  }, [sparkColor, theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerDown = (e) => {
      const now = performance.now();
      for (let i = 0; i < sparkCount; i++) {
        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          angle: (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.2,
          start: now,
        });
      }
    };

    const render = (now) => {
      raf = requestAnimationFrame(render);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      sparksRef.current = sparksRef.current.filter((s) => {
        const t = (now - s.start) / duration;
        if (t >= 1) return false;

        const eased = 1 - Math.pow(1 - t, 3);
        const dist = eased * sparkRadius * 1.4;
        const len = (1 - eased) * 8;
        const x1 = s.x + Math.cos(s.angle) * dist;
        const y1 = s.y + Math.sin(s.angle) * dist;
        const x2 = s.x + Math.cos(s.angle) * (dist + len);
        const y2 = s.y + Math.sin(s.angle) * (dist + len);

        ctx.strokeStyle = colorRef.current;
        ctx.globalAlpha = 1 - eased;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        return true;
      });
      ctx.globalAlpha = 1;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [sparkCount, sparkRadius, duration]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 h-full w-full pointer-events-none z-[9998]"
      aria-hidden="true"
    />
  );
}
