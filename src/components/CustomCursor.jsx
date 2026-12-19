import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = -100;
    let ty = -100;
    let x = -100;
    let y = -100;
    let visible = false;
    let raf = 0;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        x = tx;
        y = ty;
        el.style.opacity = "1";
      }
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = "0";
    };

    const onOver = (e) => {
      const hit = !!e.target.closest("a, button, [role='button'], [role='option'], input");
      el.classList.toggle("is-active", hit);
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = `translate3d(${x - 4}px, ${y - 4}px, 0)`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerover", onOver, { passive: true });
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerover", onOver);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed left-0 top-0 z-[9999] h-2 w-2 border border-[var(--color-cursor-border)] bg-[var(--color-cursor-bg)] opacity-0 pointer-events-none will-change-transform [transition:width_0.2s_ease,height_0.2s_ease,background-color_0.2s_ease,border-color_0.2s_ease,border-radius_0.2s_ease] [&.is-active]:-ml-[7px] [&.is-active]:-mt-[7px] [&.is-active]:h-[22px] [&.is-active]:w-[22px] [&.is-active]:rounded-[var(--radius-pill)] [&.is-active]:border-[var(--color-primary)] [&.is-active]:bg-[var(--color-cursor-active-bg)] [@media(pointer:coarse)]:hidden"
    />
  );
}
