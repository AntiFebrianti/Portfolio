import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Project from "./components/Project";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollExtras from "./components/ScrollExtras";
import { useReveal } from "./hooks/useReveal";

function App() {
  // Default bahasa: English
  const [language, setLanguage] = useState("ENG");
  const [fading, setFading] = useState(false);

  useReveal([language]);

  const changeLanguage = (lang) => {
    if (lang === language) return;
    setFading(true);
    setTimeout(() => {
      setLanguage(lang);
      document.documentElement.lang = lang === "IND" ? "id" : "en";
      setFading(false);
    }, 180);
  };

  return (
    <div className={`app ${fading ? "lang-fade" : ""}`}>
      <ScrollExtras language={language} />
      <Navbar language={language} setLanguage={changeLanguage} />
      <main>
        <Hero language={language} />
        <About language={language} />
        <Project language={language} />
        <Experience language={language} />
        <Skills language={language} />
        <Certificates language={language} />
        <Contact language={language} />
      </main>
      <Footer language={language} />
    </div>
  );
}

export default App;
