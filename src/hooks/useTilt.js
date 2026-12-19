import { useEffect } from "react";

// Efek miring 3D mengikuti kursor. Elemen memakai CSS var --tx & --ty.
// Kursor keluar = kembali datar.
export function useTilt(ref, max = 10) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;

    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ty", `${x * max}deg`);
      el.style.setProperty("--tx", `${-y * max}deg`);
    };
    const leave = () => {
      el.style.setProperty("--ty", "0deg");
      el.style.setProperty("--tx", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [ref, max]);
}
