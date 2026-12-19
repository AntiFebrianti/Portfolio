import { useEffect } from "react";

// Stiker bisa ditarik (drag), lalu memantul kembali ke tempat asalnya saat dilepas.
// Posisi disimpan di CSS var --dx & --dy (dipakai di animasi wobble).
export function useDrag(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let startX = 0, startY = 0, dragging = false;

    const down = (e) => {
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      el.setPointerCapture(e.pointerId);
      el.classList.add("dragging");
    };
    const move = (e) => {
      if (!dragging) return;
      el.style.setProperty("--dx", `${e.clientX - startX}px`);
      el.style.setProperty("--dy", `${e.clientY - startY}px`);
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("dragging");
      el.style.setProperty("--dx", "0px");
      el.style.setProperty("--dy", "0px");
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [ref]);
}
