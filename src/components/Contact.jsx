import { contactData } from "../data/contactData";
import { profileData } from "../data/profileData";
import { t } from "../utils/i18n";
import Icon from "./Icon";
import { useRef, useState } from "react";
import { FiDownload, FiArrowUpRight } from "react-icons/fi";
import Wave from "./Wave";

// Ubah value menjadi link & teks tampilan
function toLink(c) {
  const v = c.value.trim();
  if (c.type === "email") return { href: `mailto:${v}`, text: v };
  if (c.type === "linkedin") return { href: `https://www.linkedin.com/in/${v}`, text: profileData.name };
  if (c.type === "whatsapp") {
    const num = v.replace(/\D/g, "").replace(/^0/, "62");
    return { href: `https://wa.me/${num}`, text: `+${num}` };
  }
  return { href: v, text: v };
}

function Contact({ language }) {
  const data = contactData;
  // Value kosong = tidak ditampilkan
  const contacts = data.contacts.filter((c) => c.value && c.value.trim());
  const [flash, setFlash] = useState(0);
  const polaroidRef = useRef(null);

  // Klik foto polaroid: efek kamera "cekrek" (kilat + goyang) + tulisan Cheese!
  const snap = () => {
    setFlash((f) => f + 1);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    polaroidRef.current?.animate(
      [
        { transform: "rotate(4deg)" },
        { transform: "rotate(-3deg) scale(1.04)" },
        { transform: "rotate(7deg) scale(1.02)" },
        { transform: "rotate(4deg)" }
      ],
      { duration: 500, easing: "ease-out" }
    );
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-card">
        <div className="contact-text">
          <div className="section-label reveal">{t(data.label, language)}</div>
          <h2 className="contact-title reveal"><Wave text={t(data.title, language)} /></h2>
          <p className="reveal">{t(data.description, language)}</p>

          <div className="contact-links">
            {contacts.map((c, i) => {
              const { href, text } = toLink(c);
              return (
                <a
                  key={c.type}
                  href={href}
                  target={c.type === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className={`contact-link reveal type-${c.type}`}
                  style={{ "--d": `${i * 90}ms` }}
                >
                  <span className="contact-icon"><Icon name={c.type} /></span>
                  <span className="contact-body">
                    <small>{c.label}</small>
                    <strong>{text}</strong>
                  </span>
                  <FiArrowUpRight className="contact-arrow" />
                </a>
              );
            })}
          </div>

          {profileData.cv && (
            <a href={profileData.cv} className="btn btn-primary reveal" download>
              <FiDownload /> {language === "IND" ? "Unduh CV" : "Download CV"}
            </a>
          )}
        </div>

        {profileData.photos.contact && (
          <figure
            ref={polaroidRef}
            className="polaroid reveal"
            onClick={snap}
            title={language === "IND" ? "Klik aku!" : "Click me!"}
          >
            <img src={profileData.photos.contact} alt={profileData.name} loading="lazy" />
            <figcaption>{t(data.photoCaption, language)}</figcaption>
            {flash > 0 && <span className="flash" key={`f${flash}`} aria-hidden="true" />}
            {flash > 0 && <span className="cheese" key={`c${flash}`} aria-hidden="true">📸 Cheese!</span>}
          </figure>
        )}
      </div>
    </section>
  );
}

export default Contact;
