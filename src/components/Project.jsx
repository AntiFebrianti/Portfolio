import { useState } from "react";
import { projectData } from "../data/projectData";
import { t } from "../utils/i18n";
import { useCountUp } from "../hooks/useCountUp";
import { FiShield } from "react-icons/fi";

function Stat({ value, label, delay }) {
  const [ref, n] = useCountUp(value);
  return (
    <div className="stat reveal" style={{ "--d": delay }} ref={ref}>
      <strong>{n}</strong>
      <span>{label}</span>
    </div>
  );
}

function Project({ language }) {
  const data = projectData;
  const shots = data.screenshots.filter((s) => s.src);
  const [tab, setTab] = useState(0);
  const current = shots[tab];

  return (
    <section id="project" className="project">
      <div className="section-head">
        <div className="section-label light reveal">{t(data.label, language)}</div>
        <h2 className="section-title light reveal">{t(data.title, language)}</h2>
        <p className="project-meta reveal">{t(data.meta, language)}</p>
        <p className="project-summary reveal">{t(data.summary, language)}</p>
      </div>

      <div className="stats">
        {data.stats.map((s, i) => (
          <Stat key={i} value={s.value} label={t(s, language)} delay={`${i * 100}ms`} />
        ))}
      </div>

      <div className="process">
        <h3 className="sub-title light reveal">{t(data.processLabel, language)}</h3>
        <ol className="process-list">
          {data.process.map((p, i) => (
            <li key={i} className="process-step reveal" style={{ "--d": `${i * 140}ms` }}>
              <span className="process-num">{i + 1}</span>
              <div>
                <h4>{t(p, language)}</h4>
                <p>{language === "IND" ? p.descId : p.descEn}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {shots.length > 0 && (
        <div className="shots">
          <h3 className="sub-title light reveal">{t(data.screenshotsLabel, language)}</h3>

          {shots.length > 1 && (
            <div className="shot-tabs reveal" role="tablist">
              {shots.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={tab === i}
                  className={tab === i ? "on" : ""}
                  onClick={() => setTab(i)}
                >
                  {t(s, language)}
                </button>
              ))}
            </div>
          )}

          <div className="browser reveal">
            <div className="browser-bar">
              <i /><i /><i />
              <span>spk-poliklinik</span>
            </div>
            <div className="browser-body">
              <img key={current.src} src={current.src} alt={t(current, language)} loading="lazy" />
            </div>
          </div>
          <p className="shot-caption">
            {language === "IND" ? current.captionId : current.captionEn}
          </p>
        </div>
      )}

      <div className="project-foot">
        <div className="tech reveal">
          <span className="tech-label">{t(data.techLabel, language)}</span>
          {data.tech.map((x, i) => (
            <span key={x} className="chip chip-pop" style={{ "--d": `${i * 70}ms` }}>{x}</span>
          ))}
        </div>

        <div className="note reveal">
          <FiShield />
          <p>{t(data.note, language)}</p>
        </div>
      </div>
    </section>
  );
}

export default Project;
