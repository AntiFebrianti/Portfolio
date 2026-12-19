import { skillsData } from "../data/skillsData";
import { t } from "../utils/i18n";

function Skills({ language }) {
  const data = skillsData;

  return (
    <section id="skills" className="skills">
      <div className="section-head">
        <div className="section-label reveal">{t(data.label, language)}</div>
        <h2 className="section-title reveal">{t(data.title, language)}</h2>
      </div>

      <div className="skill-grid">
        {data.groups.map((g, gi) => (
          <div
            key={gi}
            className={`skill-card tone-${g.color} reveal`}
            style={{ "--d": `${gi * 110}ms` }}
          >
            <h3>{t(g, language)}</h3>
            <div className="skill-chips">
              {g.items.map((item, i) => (
                <span key={i} className="chip chip-pop" style={{ "--d": `${200 + i * 60}ms` }}>
                  {t(item, language)}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
