import React, { useState } from "react";
import "./App.css";
import { motion, AnimatePresence } from "framer-motion";
import profile from "./assets/profile.png";
import webmessage from "./assets/webmessage.png";
import siteec from "./assets/site e-commerce.png";
import ping from "./assets/pingbol.png";
import emp from "./assets/empreint.png";
import restau from "./assets/restau.png";
import pharm from "./assets/pharm.png";

// Importer les icônes depuis react-icons
import { 
  FaHome, FaUser, FaCode, FaProjectDiagram, FaEnvelope, 
  FaGithub, FaLinkedin, FaFacebook, FaWhatsapp, FaDownload,
  FaMapMarkerAlt, FaLaptopCode, FaServer, FaDatabase, FaMobileAlt,
  FaWrench, FaBars, FaTimes, FaReact, FaNodeJs, FaPython, FaPhp,
  FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaGitAlt, FaDocker,
  FaExternalLinkAlt, FaEnvelopeOpenText, FaPhoneAlt, FaGlobe,
  FaVuejs, FaAngular, FaNpm, FaYarn, FaFigma, FaPenNib, FaAward,
  FaRocket, FaUsers, FaClock, FaCheckCircle
} from "react-icons/fa";

import { 
  SiExpress, SiMongodb, SiMysql, SiPostgresql, SiBabel,
  SiTypescript, SiTailwindcss, SiFirebase, SiFlutter,
  SiNextdotjs, SiNuxt
} from "react-icons/si";

// Importer les icônes pour les projets
import { FiGrid, FiMonitor, FiSmartphone, FiSettings } from "react-icons/fi";
import { GrDocumentPdf } from "react-icons/gr";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("Tous");

  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  // Skills miaraka amin'ny rohy mankany amin'ny lesona
  const skillsData = {
    frontend: [
      { name: "HTML", icon: <FaHtml5 />, link: "https://developer.mozilla.org/fr/docs/Web/HTML" },
      { name: "CSS", icon: <FaCss3Alt />, link: "https://developer.mozilla.org/fr/docs/Web/CSS" },
      { name: "JavaScript", icon: <FaJs />, link: "https://developer.mozilla.org/fr/docs/Web/JavaScript" },
      { name: "React", icon: <FaReact />, link: "https://fr.reactjs.org/docs/getting-started.html" },
      { name: "React Native", icon: <FaMobileAlt />, link: "https://reactnative.dev/docs/getting-started" },
      { name: "Vue.js", icon: <FaVuejs />, link: "https://vuejs.org/guide/introduction.html" },
      { name: "Angular", icon: <FaAngular />, link: "https://angular.io/docs" },
      { name: "TypeScript", icon: <SiTypescript />, link: "https://www.typescriptlang.org/docs/" },
      { name: "Tailwind", icon: <SiTailwindcss />, link: "https://tailwindcss.com/docs" },
      { name: "Bootstrap", icon: <FaBootstrap />, link: "https://getbootstrap.com/docs/5.3/getting-started/introduction/" },
    ],
    backend: [
      { name: "Node.js", icon: <FaNodeJs />, link: "https://nodejs.org/fr/docs/" },
      { name: "Express", icon: <SiExpress />, link: "https://expressjs.com/fr/starter/installing.html" },
      { name: "Python", icon: <FaPython />, link: "https://docs.python.org/fr/3/" },
      { name: "PHP", icon: <FaPhp />, link: "https://www.php.net/docs.php" },
      { name: "Babel", icon: <SiBabel />, link: "https://babeljs.io/docs/en/" },
      { name: "Next.js", icon: <SiNextdotjs />, link: "https://nextjs.org/docs" },
      { name: "Nuxt.js", icon: <SiNuxt />, link: "https://nuxt.com/docs" },
    ],
    database: [
      { name: "MongoDB", icon: <SiMongodb />, link: "https://www.mongodb.com/docs/" },
      { name: "MySQL", icon: <SiMysql />, link: "https://dev.mysql.com/doc/" },
      { name: "PostgreSQL", icon: <SiPostgresql />, link: "https://www.postgresql.org/docs/" },
      { name: "Firebase", icon: <SiFirebase />, link: "https://firebase.google.com/docs" },
    ],
    outils: [
      { name: "Git", icon: <FaGitAlt />, link: "https://git-scm.com/doc" },
      { name: "Docker", icon: <FaDocker />, link: "https://docs.docker.com/" },
      { name: "npm", icon: <FaNpm />, link: "https://docs.npmjs.com/" },
      { name: "Yarn", icon: <FaYarn />, link: "https://yarnpkg.com/getting-started" },
      { name: "Figma", icon: <FaFigma />, link: "https://help.figma.com/hc/fr" },
      { name: "Design (UI/UX)", icon: <FaPenNib />, link: "https://helpx.adobe.com/fr/support/xd.html" },
    ],
  };

  // Projets factices
  const projectsData = [
    { 
      id: 1, 
      title: "Chat messenger web", 
      category: "Web", 
      description: "React, express.js, MySql",
      icon: <FiMonitor />,
      img: webmessage
    },
    { 
      id: 2, 
      title: "Site e-commerce", 
      category: "Mobile", 
      description: "React Native, Express",
      icon: <FiSmartphone />,
      img: emp
      
    },
    { 
      id: 3, 
      title: "Restau-famousse", 
      category: "Setup", 
      description: "Docker, Nginx, Linux",
      icon: <FiSettings />,
      img: restau
    },
    { 
      id: 4, 
      title: "Site e-commerce", 
      category: "Web", 
      description: "Next.js, Tailwind, Prisma",
      icon: <FiMonitor />,
      img: siteec
    },
    { 
      id: 5, 
      title: "Jeu Pingbol", 
      category: "Mobile", 
      description: "react native",
      icon: <FiSmartphone />,
      img: ping
    },
    { 
      id: 6, 
      title: "Pharmacie Miantsa", 
      category: "Setup", 
      description: "Java, Postgres",
      icon: <FiSettings />,
      img: pharm
    },
  ];

  const filteredProjects =
    filter === "Tous"
      ? projectsData
      : projectsData.filter((project) => project.category === filter);

  // Fonction pour ouvrir le lien de la skill
  const openSkillLink = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">
          <FaLaptopCode style={{ marginRight: "10px" }} />
          Falitiana.E
        </h2>

        {/* Menu Hamburger */}
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </div>

        {/* Navigation Links */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <a href="#home" onClick={() => setMenuOpen(false)}>
              <FaHome className="nav-icon" /> Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              <FaUser className="nav-icon" /> About
            </a>
          </li>
          <li>
            <a href="#skills" onClick={() => setMenuOpen(false)}>
              <FaCode className="nav-icon" /> Skills
            </a>
          </li>
          <li>
            <a href="#projects" onClick={() => setMenuOpen(false)}>
              <FaProjectDiagram className="nav-icon" /> Projects
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              <FaEnvelope className="nav-icon" /> Contact
            </a>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              Bonjour, je suis
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              RANDRIANANTENAINA Falitiana Emilien
            </motion.h1>
            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <FaGlobe style={{ marginRight: "8px" }} /> Full Stack Developer
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              Je suis un développeur web et mobile rapide et compétent, Ingénieur en génie logiciel passionné par la tech.
            </motion.p>
            <a href="#projects">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="btn"
              >
                <FiGrid style={{ marginRight: "8px" }} />
                Voir mes projets
              </motion.button>
            </a>
          </div>
          <motion.div
            className="hero-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <img src={profile} alt="Falitiana" />
          </motion.div>
        </div>
      </section>

      {/* ABOUT - Nouvelle version améliorée */}
      <section id="about" className="about">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <h2><FaUser style={{ marginRight: "10px" }} /> À propos de moi</h2>
          
          <div className="about-content">
            {/* Bio */}
            <div className="about-bio">
              <p className="about-description">
                Une personne passionnée par l'informatique, dynamique dans ce domaine, 
                qui n'hésite pas à s'engager car plus on avance ensemble, on gagne ensemble.
              </p>
              <p className="about-description">
                Mon parcours témoigne de ma capacité à m'adapter avec agilité à chaque défi, 
                garantissant ainsi des performances remarquables dans le domaine du développement logiciel.
              </p>
            </div>

            {/* Coordonnées */}
            <div className="about-contact-grid">
              <div className="about-contact-item">
                <FaMapMarkerAlt className="about-icon location" />
                <div className="about-contact-text">
                  <strong>Localisation</strong>
                    <a
                      href="https://www.google.com/maps/place/18%C2%B052'07.9%22S+47%C2%B026'08.5%22E/@-18.8688677,47.4350429,179m/data=!3m2!1e3!4b1!4m13!1m8!3m7!1s0x21fa7fe61e8393fb:0x19480f46c3d6cc56!2sAmbohitrimanjaka!3b1!8m2!3d-18.8674465!4d47.4438391!16s%2Fg%2F11bwdy2vy6!3m3!8m2!3d-18.868869!4d47.435688?entry=ttu&g_ep=EgoyMDI2MDMwOC4wIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ikopakely Ambohitrimanjaka <br /> Antananarivo Madagascar
                    </a>
                </div>
              </div>

              <div className="about-contact-item">
                <FaEnvelope className="about-icon email" />
                <div className="about-contact-text">
                  <strong>Email</strong>
                  <a href="mailto:emilienfalitiana@gmail.com">
                    emilienfalitiana@gmail.com
                  </a>
                </div>
              </div>

              <div className="about-contact-item">
                <FaPhoneAlt className="about-icon phone" />
                <div className="about-contact-text">
                  <strong>Téléphone</strong>
                  <a href="tel:+261332960197">+261 33 29 601 97</a>
                </div>
              </div>

            </div>

            {/* Formation et CV */}
            <div className="about-footer">
              <div className="formation-badge">
                <FaLaptopCode className="formation-icon" />
                <span>Ingénieur en Informatique à l'ENI</span>
              </div>

              <a href="/assets/cv.png" download className="btn-cv">
                <FaDownload style={{ marginRight: "8px" }} />
                Télécharger CV
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="skills">
        <h2><FaCode style={{ marginRight: "10px" }} /> Skills</h2>
        
        <div className="skills-category">
          <h3><FaLaptopCode style={{ marginRight: "8px" }} /> Frontend</h3>
          <div className="skills-grid">
            {skillsData.frontend.map((skill, i) => (
              <motion.div
                key={skill.name}
                className="skill clickable"
                whileHover={{ scale: 1.1, rotate: 2 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => openSkillLink(skill.link)}
                title={`Cliquez pour voir la documentation de ${skill.name}`}
              >
                <span className="skill-icon">{skill.icon}</span>
                {skill.name}
                <FaExternalLinkAlt className="external-link-icon" />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="skills-category">
          <h3><FaServer style={{ marginRight: "8px" }} /> Backend</h3>
          <div className="skills-grid">
            {skillsData.backend.map((skill, i) => (
              <motion.div
                key={skill.name}
                className="skill clickable"
                whileHover={{ scale: 1.1, rotate: 2 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => openSkillLink(skill.link)}
                title={`Cliquez pour voir la documentation de ${skill.name}`}
              >
                <span className="skill-icon">{skill.icon}</span>
                {skill.name}
                <FaExternalLinkAlt className="external-link-icon" />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="skills-category">
          <h3><FaDatabase style={{ marginRight: "8px" }} /> Base de données</h3>
          <div className="skills-grid">
            {skillsData.database.map((skill, i) => (
              <motion.div
                key={skill.name}
                className="skill clickable"
                whileHover={{ scale: 1.1, rotate: 2 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => openSkillLink(skill.link)}
                title={`Cliquez pour voir la documentation de ${skill.name}`}
              >
                <span className="skill-icon">{skill.icon}</span>
                {skill.name}
                <FaExternalLinkAlt className="external-link-icon" />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="skills-category">
          <h3><FaGitAlt style={{ marginRight: "8px" }} /> Outils & Design</h3>
          <div className="skills-grid">
            {skillsData.outils.map((skill, i) => (
              <motion.div
                key={skill.name}
                className="skill clickable"
                whileHover={{ scale: 1.1, rotate: 2 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => openSkillLink(skill.link)}
                title={`Cliquez pour voir la documentation de ${skill.name}`}
              >
                <span className="skill-icon">{skill.icon}</span>
                {skill.name}
                <FaExternalLinkAlt className="external-link-icon" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="projects">
        <h2><FaProjectDiagram style={{ marginRight: "10px" }} /> Projects</h2>

        {/* Filter Buttons */}
        <div className="project-filters">
          {[
            { name: "Tous", icon: <FiGrid /> },
            { name: "Web", icon: <FiMonitor /> },
            { name: "Mobile", icon: <FiSmartphone /> },
            { name: "Setup", icon: <FiSettings /> }
          ].map((cat) => (
            <button
              key={cat.name}
              className={`filter-btn ${filter === cat.name ? "active" : ""}`}
              onClick={() => setFilter(cat.name)}
            >
              <span style={{ marginRight: "5px" }}>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              className="project-card"
              whileHover={{ scale: 1.03, y: -5 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="project-image-container">
                <img 
                  src={project.img} 
                  alt={project.title}
                  className="project-image"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML += `<div className="project-icon">${project.icon}</div>`;
                  }}
                />
                <div className="project-icon-overlay">
                  {project.icon}
                </div>
              </div>
              
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="project-category">
                  {project.category === "Web" && <FiMonitor style={{ marginRight: "5px" }} />}
                  {project.category === "Mobile" && <FiSmartphone style={{ marginRight: "5px" }} />}
                  {project.category === "Setup" && <FiSettings style={{ marginRight: "5px" }} />}
                  {project.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }}>
          <h2><FaEnvelope style={{ marginRight: "10px" }} /> Contact</h2>

          <div className="contact-info">
            <div className="contact-item">
              <FaEnvelopeOpenText className="contact-icon" />
              <a href="mailto:emilienfalitiana@gmail.com">
                emilienfalitiana@gmail.com
              </a>
            </div>
            
            <div className="contact-item">
              <FaWhatsapp className="contact-icon whatsapp" />
              <a
                href="https://wa.me/261332960197"
                target="_blank"
                rel="noopener noreferrer"
              >
                +261 33 29 601 97
              </a>
            </div>
            
            <div className="contact-item">
              <FaGithub className="contact-icon github" />
              <a
                href="https://github.com/Falitiana09"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub: Falitiana09
              </a>
            </div>
            
            <div className="contact-item">
              <FaLinkedin className="contact-icon linkedin" />
              <a
                href="https://www.linkedin.com/in/falitiana-emilien-62a22a359?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn: Falitiana Emilien
              </a>
            </div>
            
            <div className="contact-item">
              <FaFacebook className="contact-icon facebook" />
              <a
                href="https://www.facebook.com/share/1JvB3iMhpu/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook: Falitiana r'ems
              </a>
            </div>
            
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <a
                href="https://www.google.com/maps/place/18%C2%B052'07.9%22S+47%C2%B026'08.5%22E/@-18.8688677,47.4350429,179m/data=!3m2!1e3!4b1!4m13!1m8!3m7!1s0x21fa7fe61e8393fb:0x19480f46c3d6cc56!2sAmbohitrimanjaka!3b1!8m2!3d-18.8674465!4d47.4438391!16s%2Fg%2F11bwdy2vy6!3m3!8m2!3d-18.868869!4d47.435688?entry=ttu&g_ep=EgoyMDI2MDMwOC4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lot IKL230 Ikopakely Ambohitrimanjaka
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      <footer className="footer">
        <p>© 2026 Falitiana.E | Full Stack Developer</p>
        <div className="footer-links">
          <a href="#home"><FaHome /></a>
          <a href="#about"><FaUser /></a>
          <a href="#skills"><FaCode /></a>
          <a href="#projects"><FaProjectDiagram /></a>
          <a href="#contact"><FaEnvelope /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;