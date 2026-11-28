import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaPython,
  FaJava,
  FaNodeJs,
  FaFigma,
  FaFlask,
  FaBootstrap,
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiAnsible,
  SiPostman,
  SiMui,
  SiTailwindcss,
  SiNextdotjs,
} from "react-icons/si";
import { DiMysql, DiDjango } from "react-icons/di";
import { BiLogoGmail } from "react-icons/bi";

// Names used in config/portfolio.js -> icon component.
// Browse more at https://react-icons.github.io/react-icons
const icons = {
  // socials
  github: FaGithub,
  linkedin: FaLinkedinIn,
  gmail: BiLogoGmail,
  instagram: FaInstagram,

  // skills
  html: FaHtml5,
  css: FaCss3,
  javascript: FaJs,
  react: FaReact,
  python: FaPython,
  java: FaJava,
  nodejs: FaNodeJs,
  figma: FaFigma,
  flask: FaFlask,
  django: DiDjango,
  nextjs: SiNextdotjs,
  express: SiExpress,
  tailwind: SiTailwindcss,
  bootstrap: FaBootstrap,
  mui: SiMui,
  mysql: DiMysql,
  mongodb: SiMongodb,
  ansible: SiAnsible,
  postman: SiPostman,
};

export const Icon = ({ name, ...props }) => {
  const Component = icons[name];
  if (!Component) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[icons] Unknown icon "${name}" — add it to lib/icons.js`);
    }
    return null;
  }
  return <Component {...props} />;
};

export default icons;
