import { useEffect, useState } from "react";

// Garis progres scroll di atas layar + tombol "kembali ke atas" yang meluncur seperti roket
function ScrollExtras({ language }) {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(false);
  const [launch, setLaunch] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setShow(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    setLaunch(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => setLaunch(false), 1100);
  };

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <button
        type="button"
        className={`to-top ${show ? "show" : ""} ${launch ? "launch" : ""}`}
        onClick={toTop}
        aria-label={language === "IND" ? "Kembali ke atas" : "Back to top"}
      >
        <span aria-hidden="true">🚀</span>
      </button>
    </>
  );
}

export default ScrollExtras;
