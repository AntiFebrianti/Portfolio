import { useEffect, useRef, useState } from "react";
import { useTilt } from "../hooks/useTilt";
import { useDrag } from "../hooks/useDrag";
import { heroData } from "../data/heroData";
import { profileData } from "../data/profileData";
import { t } from "../utils/i18n";
import { FiDownload, FiArrowRight } from "react-icons/fi";

// Stiker yang bisa ditarik lalu memantul kembali
function Sticker({ className, children }) {
  const ref = useRef(null);
  useDrag(ref);
  const pos = className.replace("sticker-", "pos-");
  return (
    <div ref={ref} className={`sticker-drag ${pos}`}>
      <div className={`sticker ${className}`}>{children}</div>
    </div>
  );
}

function yearsSince(ym) {
  const [y, m] = ym.split("-").map(Number);
  const now = new Date();
  return Math.floor(((now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m)) / 12);
}

function Hero({ language }) {
  const data = heroData;
  const [roleIndex, setRoleIndex] = useState(0);
  const years = yearsSince(profileData.careerStart);
  const word = t(data.bigWord, language);
  const archRef = useRef(null);
  useTilt(archRef, 12);

  // Ganti role tiap 2,4 detik
  useEffect(() => {
    const id = setInterval(
      () => setRoleIndex((i) => (i + 1) % data.roles.length),
      2400
    );
    return () => clearInterval(id);
  }, [data.roles.length]);

  return (
    <section id="home" className="hero">
      <span className="deco deco-star s1">✦</span>
      <span className="deco deco-star s2">✦</span>
      <span className="deco deco-circle" />

      <div className="hero-inner">
        <div className="hero-text">
          <p className="hero-greet reveal">
            {t(data.greeting, language)} <strong>{profileData.name}</strong>
          </p>

          {/* key={word}: animasi diulang saat ganti bahasa */}
          <h1 className="hero-word" key={word} aria-label={word}>
            {word.split("").map((ch, i) => (
              <span key={i} style={{ "--i": i }} aria-hidden="true">{ch}</span>
            ))}
          </h1>

          <div className="hero-role reveal" style={{ "--d": "300ms" }}>
            <span className="role-dot" />
            <span className="role-swap">
              <span key={roleIndex} className="role-text">
                {data.roles[roleIndex]}
              </span>
            </span>
          </div>

          <p className="hero-tagline reveal" style={{ "--d": "400ms" }}>
            {t(data.tagline, language)}
          </p>

          <div className="hero-buttons reveal" style={{ "--d": "500ms" }}>
            {profileData.cv ? (
              <a href={profileData.cv} className="btn btn-primary" download>
                <FiDownload /> {t(data.buttons.cv, language)}
              </a>
            ) : (
              <a href="#contact" className="btn btn-primary">
                {t(data.buttons.contact, language)} <FiArrowRight />
              </a>
            )}
            <a href={profileData.cv ? "#contact" : "#project"} className="btn btn-ghost">
              {profileData.cv ? t(data.buttons.contact, language) : t(data.buttons.project, language)} <FiArrowRight />
            </a>
          </div>
        </div>

        <div className="hero-visual reveal" style={{ "--d": "200ms" }}>
          <div className="hero-arch" ref={archRef}>
            <img src={profileData.photos.hero} alt={profileData.name} />
          </div>

          <Sticker className="sticker-years">
            <strong>{years}+</strong>
            <span>{t(data.stickers.experience, language)}</span>
          </Sticker>
          <Sticker className="sticker-degree">{t(data.stickers.degree, language)}</Sticker>
          <Sticker className="sticker-open">
            <span className="pulse" /> {t(data.stickers.open, language)}
          </Sticker>
          <span className="drag-hint" aria-hidden="true">{t(data.stickers.dragHint, language)}</span>
        </div>
      </div>

      {/* Marquee berjalan */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <span key={k}>
              {data.roles.map((r) => (
                <span key={r + k} className="marquee-item">{r} <b>✦</b></span>
              ))}
              <span className="marquee-item">Healthcare × IT <b>✦</b></span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
