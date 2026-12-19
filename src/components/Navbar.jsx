import { useEffect, useState } from "react";
import { navbarData } from "../data/navbarData";
import { certificatesData } from "../data/certificatesData";
import { profileData } from "../data/profileData";
import { t } from "../utils/i18n";

function Navbar({ language, setLanguage }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  // Sembunyikan menu Sertifikat kalau datanya kosong
  const menu = navbarData.menu.filter(
    (m) => m.id !== "certificates" || certificatesData.list.length > 0
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const pos = window.scrollY + 160;
      menu.forEach((m) => {
        const el = document.getElementById(m.id);
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActive(m.id);
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <a href="#home" className="nav-logo" onClick={() => setOpen(false)}>
        {profileData.initials}<span>.</span>
      </a>

      <ul className={`nav-links ${open ? "open" : ""}`}>
        {menu.map((m) => (
          <li key={m.id}>
            <a
              href={`#${m.id}`}
              className={active === m.id ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {t(m.label, language)}
            </a>
          </li>
        ))}
      </ul>

      <div className="nav-right">
        <div className="lang-toggle" role="group" aria-label="Language">
          <span className={`lang-thumb ${language === "IND" ? "right" : ""}`} />
          <button
            type="button"
            className={language === "ENG" ? "on" : ""}
            onClick={() => setLanguage("ENG")}
          >
            EN
          </button>
          <button
            type="button"
            className={language === "IND" ? "on" : ""}
            onClick={() => setLanguage("IND")}
          >
            ID
          </button>
        </div>

        <button
          type="button"
          className={`hamburger ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
