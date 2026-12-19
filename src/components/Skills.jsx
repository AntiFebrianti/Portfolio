import { useRef } from "react";
import { skillsData } from "../data/skillsData";
import { t } from "../utils/i18n";
import Wave from "./Wave";

// Saat kursor MASUK ke kartu: chip berantakan lalu tersusun kembali (sekali saja).
// Bergantian "pecah" dan "menumpuk". Setelah itu berhenti total.
function SkillCard({ g, gi, language }) {
  const ref = useRef(null);
  const busy = useRef(false);
  const mode = useRef("stack");

  const play = () => {
    const card = ref.current;
    if (!card || busy.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    busy.current = true;
    card.classList.add("ready");
    mode.current = mode.current === "scatter" ? "stack" : "scatter";

    const chips = [...card.querySelectorAll(".chip")];
    const cr = card.getBoundingClientRect();
    chips.forEach((el) => {
      const r = el.getBoundingClientRect();
      let dx, dy, rot, op;
      if (mode.current === "stack") {
        dx = cr.left + cr.width / 2 - (r.left + r.width / 2) + (Math.random() - 0.5) * 24;
        dy = cr.top + cr.height * 0.6 - (r.top + r.height / 2) + (Math.random() - 0.5) * 16;
        rot = (Math.random() - 0.5) * 30;
        op = 1;
      } else {
        dx = (Math.random() - 0.5) * cr.width * 0.7;
        dy = (Math.random() - 0.5) * 140;
        rot = (Math.random() - 0.5) * 120;
        op = 0.3;
      }
      el.style.transition = "none";
      el.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(.85)`;
      el.style.opacity = op;
    });
    void card.offsetHeight;
    chips.forEach((el, i) => {
      const d = i * 45;
      el.style.transition = `transform .75s cubic-bezier(.34, 1.56, .64, 1) ${d}ms, opacity .5s ease ${d}ms`;
      el.style.transform = "";
      el.style.opacity = "";
    });
    setTimeout(() => {
      chips.forEach((el) => { el.style.transition = ""; });
      busy.current = false;
    }, 800 + chips.length * 45);
  };

  return (
    <div ref={ref} className={`skill-card tone-${g.color} reveal`} style={{ "--d": `${gi * 110}ms` }} onMouseEnter={play}>
      <h3>{t(g, language)}</h3>
      <div className="skill-chips">
        {g.items.map((item, i) => (
          <span key={i} className="chip chip-pop" style={{ "--d": `${200 + i * 60}ms` }}>
            {t(item, language)}
          </span>
        ))}
      </div>
    </div>
  );
}

function Skills({ language }) {
  const data = skillsData;

  return (
    <section id="skills" className="skills">
      <div className="section-head">
        <div className="section-label reveal">{t(data.label, language)}</div>
        <h2 className="section-title reveal"><Wave text={t(data.title, language)} /></h2>
      </div>

      <div className="skill-grid">
        {data.groups.map((g, gi) => (
          <SkillCard key={gi} g={g} gi={gi} language={language} />
        ))}
      </div>
    </section>
  );
}

export default Skills;
