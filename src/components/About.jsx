import { aboutData } from "../data/aboutData";
import { profileData } from "../data/profileData";
import { t } from "../utils/i18n";
import { useRef } from "react";
import Icon from "./Icon";
import Wave from "./Wave";
import { useTilt } from "../hooks/useTilt";

function About({ language }) {
  const data = aboutData;
  const photoRef = useRef(null);
  useTilt(photoRef, 14);

  return (
    <section id="about" className="about">
      <div className="about-card">
        <div className="about-photo reveal" ref={photoRef}>
          <div className="tape" />
          <img src={profileData.photos.about} alt={profileData.name} loading="lazy" />
        </div>

        <div className="about-text">
          <div className="section-label reveal">{t(data.label, language)}</div>
          <h2 className="about-title reveal">
            <Wave text={t(data.title, language)} /> <span className="wave">👋</span>
          </h2>

          {data.paragraphs.map((p, i) => (
            <p key={i} className="reveal" style={{ "--d": `${100 + i * 100}ms` }}>
              {t(p, language)}
            </p>
          ))}

          <ul className="about-facts">
            {data.facts.map((f, i) => (
              <li key={i} className="reveal" style={{ "--d": `${300 + i * 80}ms` }}>
                <Icon name={f.icon} /> {t(f, language)}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="focus-card">
        <h3 className="focus-title reveal">{t(data.focusLabel, language)}</h3>
        <ol className="focus-list">
          {data.focus.map((f, i) => (
            <li key={i} className="focus-item reveal" style={{ "--d": `${i * 90}ms` }}>
              <span className="focus-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="focus-icon"><Icon name={f.icon} /></span>
              <span className="focus-name">{t(f, language)}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default About;
