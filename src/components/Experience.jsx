import { useState } from "react";
import { experienceData } from "../data/experienceData";
import { t } from "../utils/i18n";
import Wave from "./Wave";
import {
  formatDate,
  calculateJobDuration,
  sortJobs,
  groupJobsByCompany
} from "../utils/experienceHelper";

function Period({ item, language }) {
  const start = formatDate(item.start_date, language);
  const end = item.end_date
    ? formatDate(item.end_date, language)
    : (language === "IND" ? "Sekarang" : "Present");
  return <span className="exp-period">{start} – {end}</span>;
}

// Jumlah poin yang tampil sebelum tombol "Show more"
const VISIBLE_POINTS = 3;

// Daftar poin satu jabatan: tampil 3 dulu, sisanya lewat Show more / Show less
function Points({ points, language }) {
  const [all, setAll] = useState(false);
  const hidden = points.length - VISIBLE_POINTS;
  const shown = all ? points : points.slice(0, VISIBLE_POINTS);

  return (
    <>
      <ul>
        {shown.map((p, i) => (
          <li key={i} className={i >= VISIBLE_POINTS ? "point-extra" : ""}>{t(p, language)}</li>
        ))}
      </ul>
      {hidden > 0 && (
        <button type="button" className="points-toggle" onClick={() => setAll(!all)} aria-expanded={all}>
          {all
            ? (language === "IND" ? "Tampilkan lebih sedikit ↑" : "Show less ↑")
            : (language === "IND" ? `Tampilkan lagi (+${hidden}) ↓` : `Show more (+${hidden}) ↓`)}
        </button>
      )}
    </>
  );
}

// Kartu satu perusahaan. Klik judul = buka/tutup deskripsi.
// PENTING: status buka/tutup TIDAK boleh mengubah className <article> (yang ber-class "reveal"),
// karena React akan menimpa class "is-visible" dan kartu jadi transparan. Pakai data-open.
function ExpCard({ g, gi, language }) {
  const multi = g.roles.length > 1;
  const current = !g.end_date;
  const [open, setOpen] = useState(current);   // yang masih berjalan = terbuka
  const hasPoints = g.roles.some((r) => r.points?.length);

  return (
    <article
      className={`exp-card reveal ${current ? "current" : ""}`}
      data-open={open}
      style={{ "--d": `${gi * 120}ms` }}
    >
      <button
        type="button"
        className="exp-head"
        onClick={() => hasPoints && setOpen(!open)}
        aria-expanded={open}
        disabled={!hasPoints}
      >
        <span className="exp-head-text">
          <span className="exp-company">{g.company}</span>
          <span className="exp-location">{g.roles[0].location}</span>
          <span className="exp-duration exp-duration-mobile">{calculateJobDuration(g, language)}</span>
        </span>
        <span className="exp-head-right">
          <span className="exp-duration">{calculateJobDuration(g, language)}</span>
          {hasPoints && <span className="exp-chevron" aria-hidden="true">▾</span>}
        </span>
      </button>

      {g.roles.map((job) => (
        <div key={job.id} className={`exp-role ${multi ? "multi" : ""}`}>
          <div className="exp-role-head">
            <h4>{t(job.role, language)}</h4>
            {current && !job.end_date && (
              <span className="badge-now">{language === "IND" ? "Sekarang" : "Now"}</span>
            )}
          </div>
          <Period item={job} language={language} />
          {job.points?.length > 0 && (
            <div className="exp-points">
              <div className="exp-points-inner">
                <Points points={job.points} language={language} />
              </div>
            </div>
          )}
        </div>
      ))}
    </article>
  );
}

function Experience({ language }) {
  const data = experienceData;
  const groups = groupJobsByCompany(sortJobs(data.jobs));

  return (
    <section id="experience" className="experience">
      <div className="section-head">
        <div className="section-label reveal">{t(data.label, language)}</div>
        <h2 className="section-title reveal"><Wave text={t(data.title, language)} /></h2>
      </div>

      <div className="exp-grid">
        <div className="timeline">
          {groups.map((g, gi) => (
            <ExpCard key={g.company} g={g} gi={gi} language={language} />
          ))}
        </div>

        <aside className="edu">
          <h3 className="sub-title reveal">{t(data.educationTitle, language)}</h3>
          {data.education.map((e, i) => (
            <div key={i} className="edu-card reveal" style={{ "--d": `${i * 100}ms` }}>
              <span className="edu-period">{e.period}</span>
              <h4>{t(e.degree, language)}</h4>
              <p>{e.school}</p>
              {e.extra && <span className="edu-extra">{t(e.extra, language)}</span>}
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}

export default Experience;
