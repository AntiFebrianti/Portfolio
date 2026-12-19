import { profileData } from "../data/profileData";

function Footer({ language }) {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {profileData.name}</span>
      {/* <span>{language === "IND" ? "Dibuat dengan React" : "Built with React"} ✦</span> */}
      <a href="#home">{language === "IND" ? "Kembali ke atas ↑" : "Back to top ↑"}</a>
    </footer>
  );
}

export default Footer;
