import {
  FiMapPin, FiBookOpen, FiGlobe, FiBarChart2, FiGitBranch,
  FiCheckCircle, FiFileText, FiMail
} from "react-icons/fi";
import { FaHospital, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

const map = {
  pin: FiMapPin,
  grad: FiBookOpen,
  lang: FiGlobe,
  hospital: FaHospital,
  chart: FiBarChart2,
  flow: FiGitBranch,
  check: FiCheckCircle,
  doc: FiFileText,
  email: FiMail,
  linkedin: FaLinkedinIn,
  whatsapp: FaWhatsapp
};

function Icon({ name, ...props }) {
  const Cmp = map[name];
  return Cmp ? <Cmp aria-hidden="true" {...props} /> : null;
}

export default Icon;
