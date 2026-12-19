import { useEffect, useState } from "react";
import { projectsData } from "../data/projectsData";
import { t } from "../utils/i18n";
import Wave from "./Wave";
import { useCountUp } from "../hooks/useCountUp";
import { FiShield, FiMaximize2, FiX } from "react-icons/fi";

function Stat({ value, label, delay }) {
  const [ref, n] = useCountUp(value);
  return (
    <div className="stat" style={{ "--d": delay }} ref={ref}>
      <strong>{n}</strong>
      <span>{label}</span>
    </div>
  );
}

// Layar penuh untuk melihat screenshot lebih besar (Esc / klik luar = tutup)
function Lightbox({ shot, language, labels, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label={t(shot, language)}>
      <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
        <div className="browser-bar">
          <i /><i /><i />
          <span>{t(shot, language)}</span>
          <button type="button" className="shot-btn" onClick={onClose} aria-label={t(labels.close, language)}>
            <FiX />
          </button>
        </div>
        <div className="lightbox-hint">{t(labels.pan, language)}</div>
        <div className="lightbox-body">
          <img src={shot.src} alt={t(shot, language)} width={shot.width} height={shot.height} />
        </div>
      </div>
    </div>
  );
}

// Kartu screenshot kecil: isinya bisa di-scroll, tombol untuk memperbesar
function ShotCard({ shot, i, language, labels, onOpen }) {
  const caption = language === "IND" ? shot.captionId : shot.captionEn;
  return (
    <figure className="shot-card" style={{ "--i": i }}>
      <div className="browser mini">
        <div className="browser-bar">
          <i /><i /><i />
          <span>{t(shot, language)}</span>
          <button type="button" className="shot-btn" onClick={() => onOpen(shot)} aria-label={t(labels.expand, language)} title={t(labels.expand, language)}>
            <FiMaximize2 />
          </button>
        </div>
        <div className="browser-body">
          <img src={shot.src} alt={t(shot, language)} width={shot.width} height={shot.height} loading="lazy" />
        </div>
        <span className="scroll-hint">{t(labels.scroll, language)}</span>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Project({ language }) {
  const data = projectsData;
  const L = data.labels;
  const [activeId, setActiveId] = useState(data.list[0].id);
  const [zoom, setZoom] = useState(null);
  const p = data.list.find((x) => x.id === activeId);
  const shots = p ? p.screenshots.filter((s) => s.src) : [];

  return (
    <section id="project" className="project">
      <div className="section-head">
        <div className="section-label light reveal">{t(data.label, language)}</div>
        <h2 className="section-title light reveal"><Wave text={t(data.title, language)} /></h2>
      </div>

      {data.list.length > 1 && (
        <div className="project-tabs reveal" role="tablist">
          {data.list.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={x.id === activeId}
              className={x.id === activeId ? "on" : ""}
              onClick={() => setActiveId(x.id === activeId ? null : x.id)}
            >
              <span className="tab-num">0{i + 1}</span> {t(x.tabLabel, language)}
            </button>
          ))}
        </div>
      )}

      {!p && <p className="project-pick reveal">{t(L.pick, language)}</p>}

      {/* Panel hanya dirender saat ada proyek terpilih.
          Sengaja TANPA class "reveal": class-nya tidak boleh berubah-ubah,
          karena React akan menimpa class "is-visible" dan panel jadi transparan. */}
      {p && (
      <div className="project-panel">
        {(
        /* key: animasi masuk diulang setiap ganti tab/bahasa */
        <div className="panel-inner" key={p.id + language} role="tabpanel">
          <button type="button" className="panel-close" onClick={() => setActiveId(null)} aria-label={t(L.close, language)}>
            <FiX /> {t(L.close, language)}
          </button>
          <span className="project-tag">{t(p.tag, language)}</span>
          <h3 className="project-title">{t(p.title, language)}</h3>
          <p className="project-meta">{t(p.meta, language)}</p>
          <p className="project-summary">{t(p.summary, language)}</p>

          <div className="stats">
            {p.stats.map((s, i) => (
              <Stat key={i} value={s.value} label={t(s, language)} delay={`${i * 90}ms`} />
            ))}
          </div>

          <div className="process">
            <h4 className="sub-title light">{t(L.process, language)}</h4>
            <ol className="process-list">
              {p.process.map((step, i) => (
                <li key={i} className="process-step" style={{ "--d": `${i * 120}ms` }}>
                  <span className="process-num">{i + 1}</span>
                  <div>
                    <h5>{t(step, language)}</h5>
                    <p>{language === "IND" ? step.descId : step.descEn}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {shots.length > 0 && (
            <div className="shots">
              <h4 className="sub-title light">{t(L.screenshots, language)}</h4>
              <div className="shot-row">
                {shots.map((s, i) => (
                  <ShotCard key={s.src} shot={s} i={i} language={language} labels={L} onOpen={setZoom} />
                ))}
              </div>
            </div>
          )}

          <div className="project-foot">
            <div>
              <h4 className="foot-label">{t(L.role, language)}</h4>
              <p className="project-role">{t(p.role, language)}</p>
            </div>
            <div>
              <h4 className="foot-label">{t(L.tech, language)}</h4>
              <div className="tech">
                {p.tech.map((x, i) => (
                  <span key={x} className="chip tech-chip" style={{ "--i": i }}>{x}</span>
                ))}
              </div>
            </div>
          </div>

          {p.note && (
            <div className="note">
              <FiShield />
              <p>{t(p.note, language)}</p>
            </div>
          )}
        </div>
        )}
      </div>
      )}

      {zoom && <Lightbox shot={zoom} language={language} labels={L} onClose={() => setZoom(null)} />}
    </section>
  );
}

export default Project;
