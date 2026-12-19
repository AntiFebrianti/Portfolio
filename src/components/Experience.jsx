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
          {groups.map((g, gi) => {
            const multi = g.roles.length > 1;
            const current = !g.end_date;
            return (
              <article
                key={g.company}
                className={`exp-card reveal ${current ? "current" : ""}`}
                style={{ "--d": `${gi * 120}ms` }}
              >
                <header className="exp-head">
                  <div>
                    <h3 className="exp-company">{g.company}</h3>
                    <span className="exp-location">{g.roles[0].location}</span>
                  </div>
                  <span className="exp-duration">{calculateJobDuration(g, language)}</span>
                </header>

                {g.roles.map((job) => (
                  <div key={job.id} className={`exp-role ${multi ? "multi" : ""}`}>
                    <div className="exp-role-head">
                      <h4>{t(job.role, language)}</h4>
                      {current && !job.end_date && (
                        <span className="badge-now">{language === "IND" ? "Sekarang" : "Now"}</span>
                      )}
                    </div>
                    <Period item={job} language={language} />
                    <ul>
                      {job.points.map((p, i) => <li key={i}>{t(p, language)}</li>)}
                    </ul>
                  </div>
                ))}
              </article>
            );
          })}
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
