import { useEffect, useRef, useState } from "react";

// Angka menghitung naik saat elemen terlihat
export function useCountUp(target, duration = 1400) {
  const ref = useRef(null);
  // Tanpa animasi (reduced motion / browser lama): langsung tampil angka akhir
  const [skip] = useState(() =>
    typeof window === "undefined" ||
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [value, setValue] = useState(skip ? target : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el || skip) return;

    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Math.round(target * eased));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, duration, skip]);

  return [ref, value];
}
