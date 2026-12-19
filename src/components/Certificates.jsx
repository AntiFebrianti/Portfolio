import { useRef, useState } from "react";
import { certificatesData } from "../data/certificatesData";
import { t } from "../utils/i18n";
import Wave from "./Wave";
import { formatDate } from "../utils/experienceHelper";

const INITIAL_COUNT = 6;

// Berlaku sampai akhir bulan end_date
function isExpired(end_date) {
  if (!end_date) return false;
  const [y, m] = end_date.split("-").map(Number);
  return new Date() >= new Date(y, m, 1);
}

function Certificates({ language }) {
  const data = certificatesData;
  const [showAll, setShowAll] = useState(false);
  const ref = useRef(null);

  // Section disembunyikan kalau belum ada sertifikat
  if (!data.list.length) return null;

  const list = data.list
    .map((c) => ({ ...c, expired: isExpired(c.end_date) }))
    .sort((a, b) => {
      if (a.expired !== b.expired) return a.expired ? 1 : -1;
      const diff = (b.start_date || "").localeCompare(a.start_date || "");
      return diff !== 0 ? diff : (b.id || 0) - (a.id || 0);
    });

  const visible = showAll ? list : list.slice(0, INITIAL_COUNT);

  const toggle = () => {
    if (showAll) ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setShowAll(!showAll);
  };

  return (
    <section id="certificates" className="certificates" ref={ref}>
      <div className="section-head">
        <div className="section-label reveal">{t(data.label, language)}</div>
        <h2 className="section-title reveal"><Wave text={t(data.title, language)} /></h2>
      </div>

      <div className="cert-grid">
        {visible.map((c) => {
          const Tag = c.link ? "a" : "div";
          const linkProps = c.link ? { href: c.link, target: "_blank", rel: "noopener noreferrer" } : {};
          const start = formatDate(c.start_date, language);
          const end = formatDate(c.end_date, language);
          return (
            <Tag key={c.id} className="cert-card" {...linkProps}>
              <div className="cert-img">
                {c.expired && (
                  <span className="cert-expired">{language === "IND" ? "Kadaluwarsa" : "Expired"}</span>
                )}
                {c.img && <img src={c.img} alt={c.name} loading="lazy" />}
              </div>
              <h4>{c.name}</h4>
              {c.issuer && <p>{c.issuer}</p>}
              {start && <span className="cert-date">{end ? `${start} – ${end}` : start}</span>}
            </Tag>
          );
        })}
      </div>

      {list.length > INITIAL_COUNT && (
        <div className="center">
          <button type="button" className="btn btn-ghost" onClick={toggle}>
            {showAll
              ? (language === "IND" ? "Tampilkan Lebih Sedikit" : "Show Less")
              : (language === "IND" ? `Lihat Semua (${list.length})` : `Show All (${list.length})`)}
          </button>
        </div>
      )}
    </section>
  );
}

export default Certificates;
