import { useEffect } from "react";

// Stiker yang terakhir ditarik selalu tampil paling depan
let topZ = 10;

// Pembungkus stiker bisa ditarik (drag) dan DIAM di posisi terakhir saat dilepas.
// Tarik lagi = lanjut dari posisi itu. Klik dua kali = kembali ke tempat asal.
// Animasi goyang ada di elemen stiker di dalamnya (tidak saling ganggu).
//
// Pengaman supaya tidak "nyangkut":
// - lepas mouse dideteksi di seluruh halaman
// - kalau tombol mouse ternyata sudah tidak ditekan, tarikan diakhiri
// - pindah tab / jendela = tarikan diakhiri
export function useDrag(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let startX = 0;
    let startY = 0;
    let offsetX = 0;   // posisi geser saat ini (tersimpan antar tarikan)
    let offsetY = 0;
    let active = false;

    const apply = () => {
      el.style.transform = offsetX || offsetY ? `translate(${offsetX}px, ${offsetY}px)` : "";
    };

    const end = () => {
      if (!active) return;
      active = false;
      el.classList.remove("dragging");   // posisi tetap (tidak kembali)
    };

    const down = (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      end();
      active = true;
      startX = e.clientX - offsetX;
      startY = e.clientY - offsetY;
      el.classList.add("dragging");
      el.style.zIndex = ++topZ;
    };

    const move = (e) => {
      if (!active) return;
      if (e.pointerType === "mouse" && e.buttons === 0) {
        end();
        return;
      }
      offsetX = e.clientX - startX;
      offsetY = e.clientY - startY;
      apply();
    };

    // Klik dua kali: memantul kembali ke tempat asal
    const reset = () => {
      offsetX = 0;
      offsetY = 0;
      apply();
    };

    const noNativeDrag = (e) => e.preventDefault();

    el.addEventListener("pointerdown", down);
    el.addEventListener("dblclick", reset);
    el.addEventListener("dragstart", noNativeDrag);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    window.addEventListener("blur", end);

    return () => {
      end();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("dblclick", reset);
      el.removeEventListener("dragstart", noNativeDrag);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      window.removeEventListener("blur", end);
    };
  }, [ref]);
}
