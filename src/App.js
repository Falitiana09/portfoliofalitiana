import React, { useState, useEffect } from "react";
import "./App.css";
import { motion, AnimatePresence } from "framer-motion";
import profile from "./assets/profile.png";
import webmessage from "./assets/webmessage.png";
import siteec from "./assets/site-ecommerce.png";
import ping from "./assets/pingbol.png";
import emp from "./assets/empreint.png";
import restau from "./assets/restau.png";
import pharm from "./assets/pharm.png";

// Importer les icônes depuis react-icons
import { 
  FaHome, FaUser, FaCode, FaProjectDiagram, FaEnvelope, 
  FaGithub, FaLinkedin, FaFacebook, FaWhatsapp, FaDownload,
  FaMapMarkerAlt, FaLaptopCode, FaServer, FaDatabase, FaMobileAlt,
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaGitAlt, FaDocker,
  FaEnvelopeOpenText, FaPhoneAlt, FaGlobe,
  FaVuejs, FaAngular, FaNodeJs, FaPython, FaPhp, FaNpm, FaYarn, FaFigma, FaPenNib,
  FaBars, FaTimes, FaMoon, FaSun, FaRocket, FaGraduationCap,
  FaBriefcase, FaEye, FaCog,
  FaCheckCircle, FaStar, FaUserTie, FaStore,
  FaShoppingCart, FaFutbol, FaClock, FaUsers,
  FaTimesCircle, FaChevronLeft, FaChevronRight, FaCircle
} from "react-icons/fa";

import { 
  SiExpress, SiMongodb, SiMysql, SiPostgresql, SiBabel,
  SiTypescript, SiTailwindcss, SiFirebase,
  SiNextdotjs, SiNuxt
} from "react-icons/si";

import { FiGrid, FiMonitor, FiSmartphone, FiSettings } from "react-icons/fi";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("Tous");
  const [darkMode, setDarkMode] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Static text - tsy misy typing effect intsony
  const fullText = "Full Stack Developer";

  // Données des images pour le diaporama
  const demoImages = [
    profile, webmessage, siteec, ping, emp, restau, pharm,
    profile, webmessage, siteec, ping, emp, restau, pharm
  ];

  // Toggle dark mode
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  // Bloquer le scroll quand le modal est ouvert
  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [modalOpen]);

  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  // Skills - sans lien (tanisaina fotsiny)
  const skillsData = {
    frontend: [
      { name: "HTML", icon: <FaHtml5 /> },
      { name: "CSS", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "React", icon: <FaReact /> },
      { name: "React Native", icon: <FaMobileAlt /> },
      { name: "Vue.js", icon: <FaVuejs /> },
      { name: "Angular", icon: <FaAngular /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "Tailwind", icon: <SiTailwindcss /> },
      { name: "Bootstrap", icon: <FaBootstrap /> },
    ],
    backend: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express", icon: <SiExpress /> },
      { name: "Python", icon: <FaPython /> },
      { name: "PHP", icon: <FaPhp /> },
      { name: "Babel", icon: <SiBabel /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "Nuxt.js", icon: <SiNuxt /> },
    ],
    database: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "Firebase", icon: <SiFirebase /> },
    ],
    outils: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "Docker", icon: <FaDocker /> },
      { name: "npm", icon: <FaNpm /> },
      { name: "Yarn", icon: <FaYarn /> },
      { name: "Figma", icon: <FaFigma /> },
      { name: "Design UI/UX", icon: <FaPenNib /> },
    ],
  };

  // Projets mis à jour
  const projectsData = [
  { 
    id: 1, 
    title: "Linkedboost", 
    category: "Web", 
    description: "Réseau social professionnel moderne",
    icon: <FaUsers />,
    img: webmessage,
    demo: "#",
    code: "https://github.com/Falitiana09"
  },
  { 
    id: 2, 
    title: "e.Marketshop.F", 
    category: "Web", 
    description: "Plateforme e-commerce complète",
    icon: <FaShoppingCart />,
    img: siteec,
    demo: "#",
    code: "https://github.com/Falitiana09"
  },
  { 
    id: 3, 
    title: "Presence", 
    category: "Mobile", 
    description: "Application de gestion de présence",
    icon: <FaClock />,
    img: emp,
    demo: "#",
    code: "https://github.com/Falitiana09"
  },
  { 
    id: 4, 
    title: "Footchall", 
    category: "Mobile", 
    description: "Application de gestion de foot",
    icon: <FaFutbol />,
    img: ping,
    demo: "#",
    code: "https://github.com/Falitiana09"
  },
  { 
    id: 5, 
    title: "Restau-food", 
    category: "Setup", 
    description: "php, phpMyAdmin",
    icon: <FiSettings />,
    img: restau,
    demo: "#",
    code: "https://github.com/Falitiana09"
  },
  { 
    id: 6, 
    title: "Pharmacie Miantsa", 
    category: "Setup", 
    description: "Java, Postgres",
    icon: <FiSettings />,
    img: pharm,
    demo: "#",
    code: "https://github.com/Falitiana09"
  },
];

  const filteredProjects =
    filter === "Tous"
      ? projectsData
      : projectsData.filter((project) => project.category === filter);

  // Fonctions du diaporama
  const openModal = () => {
    setModalOpen(true);
    setCurrentSlide(0);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % demoImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + demoImages.length) % demoImages.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      {/* Floating particles background */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${10 + Math.random() * 20}s`,
            animationDelay: `${Math.random() * 10}s`,
            width: `${3 + Math.random() * 6}px`,
            height: `${3 + Math.random() * 6}px`,
          }} />
        ))}
      </div>

      {/* NAVBAR */}
      <nav className={`navbar ${darkMode ? "dark" : "light"}`}>
        <motion.h2 
          className="logo"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <FaLaptopCode style={{ marginRight: "10px" }} />
          Falitiana.E
        </motion.h2>

        <div className="nav-right">
          <button 
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </div>
        </div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          {[
            { to: "#home", icon: <FaHome />, label: "Accueil" },
            { to: "#about", icon: <FaUser />, label: "Profil" },
            { to: "#skills", icon: <FaCode />, label: "Compétences" },
            { to: "#projects", icon: <FaProjectDiagram />, label: "Projets" },
            { to: "#experience", icon: <FaUserTie />, label: "Expérience" },
            { to: "#contact", icon: <FaEnvelope />, label: "Contact" },
          ].map((link) => (
            <li key={link.to}>
              <a href={link.to} onClick={() => setMenuOpen(false)}>
                {link.icon}
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-content">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="greeting">
              <FaRocket style={{ marginRight: "8px" }} />
              Bonjour, je suis
            </p>
            <motion.h1
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              RANDRIANANTENAINA <br />
              <span className="highlight">Falitiana Emilien</span>
            </motion.h1>
            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <FaGlobe style={{ marginRight: "8px" }} />
              <span className="typing-text">{fullText}</span>
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <FaLaptopCode style={{ marginRight: "8px" }} />
              Développeur Full Stack passionné, ingénieur en génie logiciel.
              Je crée des expériences digitales modernes et performantes.
            </motion.p>
            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <a href="#projects">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn primary"
                >
                  <FiGrid style={{ marginRight: "8px" }} />
                  Voir mes projets
                </motion.button>
              </a>
              <a href="#contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn secondary"
                >
                  <FaEnvelope style={{ marginRight: "8px" }} />
                  Me contacter
                </motion.button>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-image"
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="image-wrapper">
              <img src={profile} alt="Falitiana" />
              <div className="floating-badge top-right">
                <FaRocket />
              </div>
              <div className="floating-badge bottom-left">
                <FaLaptopCode />
              </div>
              <div className="floating-badge bottom-right">
                <FaStar />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2>
            <FaUser style={{ marginRight: "10px" }} />
            À propos de moi
          </h2>

          <div className="about-content">
            <motion.div 
              className="about-bio"
              variants={fadeUp}
            >
              <p className="about-description">
                <FaCheckCircle className="about-check" />
                Une personne passionnée par l'informatique, dynamique dans ce domaine,
                qui n'hésite pas à s'engager car <span className="highlight-text">plus on avance ensemble, on gagne ensemble</span>.
              </p>
              <p className="about-description">
                <FaCheckCircle className="about-check" />
                Mon parcours témoigne de ma capacité à m'adapter avec agilité à chaque défi,
                garantissant ainsi des performances remarquables dans le domaine du développement logiciel.
              </p>
              <div className="about-stats">
                <div className="stat">
                  <span className="stat-number">2+</span>
                  <span className="stat-label">
                    <FaBriefcase className="stat-icon" />
                    Années d'expérience
                  </span>
                </div>
                <div className="stat">
                  <span className="stat-number">15+</span>
                  <span className="stat-label">
                    <FaProjectDiagram className="stat-icon" />
                    Projets réalisés
                  </span>
                </div>
                <div className="stat">
                  <span className="stat-number">8+</span>
                  <span className="stat-label">
                    <FaCode className="stat-icon" />
                    Technologies maîtrisées
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="about-contact-grid"
              variants={fadeUp}
            >
              <div className="about-contact-item">
                <FaMapMarkerAlt className="about-icon location" />
                <div className="about-contact-text">
                  <strong>Localisation</strong>
                  <a
                    href="https://www.google.com/maps/place/18%C2%B052'07.9%22S+47%C2%B026'08.5%22E/@-18.8688677,47.4350429,179m/data=!3m2!1e3!4b1!4m13!1m8!3m7!1s0x21fa7fe61e8393fb:0x19480f46c3d6cc56!2sAmbohitrimanjaka!3b1!8m2!3d-18.8674465!4d47.4438391!16s%2Fg%2F11bwdy2vy6!3m3!8m2!3d-18.868869!4d47.435688?entry=ttu&g_ep=EgoyMDI2MDMwOC4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ikopakely Ambohitrimanjaka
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
            </motion.div>

            <motion.div 
              className="about-footer"
              variants={fadeUp}
            >
              <div className="formation-badge">
                <FaGraduationCap className="formation-icon" />
                <span>Licence</span>
              </div>

              <a href="/assets/cv.pdf" download className="btn-cv">
                <FaDownload style={{ marginRight: "8px" }} />
                Télécharger CV
              </a>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="experience">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2>
            <FaUserTie style={{ marginRight: "10px" }} />
            Expérience professionnelle
          </h2>

          <div className="experience-content">
            <motion.div className="experience-timeline" variants={fadeUp}>
              {/* 2025-2026 : e.Martket-shop.F */}
              <div className="exp-item">
                <div className="exp-header">
                  <span className="exp-year">2025 - 2026</span>
                  <h3>e.Martket-shop.F</h3>
                </div>
                <div className="exp-company">
                  <FaStore className="exp-icon" />
                  <span>Freelance / Projet personnel</span>
                </div>
                <p className="exp-description">
                  Conception et développement d'une plateforme e-commerce complète. 
                  Gestion des produits, panier, paiement, et authentification utilisateur.
                </p>
                <div className="exp-tags">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>MongoDB</span>
                  <span>Stripe</span>
                </div>
              </div>

              {/* 2024-2025 : Stagiaire Développeur */}
              <div className="exp-item">
                <div className="exp-header">
                  <span className="exp-year">2024 - 2025</span>
                  <h3>Stagiaire Développeur</h3>
                </div>
                <div className="exp-company">
                  <FaBriefcase className="exp-icon" />
                  <span>Startup Tech Madagascar</span>
                </div>
                <p className="exp-description">
                  Participation à la conception d'une application de gestion de pointage. 
                  Mise en place d'une API REST et intégration front-end avec React Native.
                </p>
                <div className="exp-tags">
                  <span>React Native</span>
                  <span>Express</span>
                  <span>MySQL</span>
                </div>
              </div>

              {/* 2023-2024 : Projets académiques */}
              <div className="exp-item">
                <div className="exp-header">
                  <span className="exp-year">2023 - 2024</span>
                  <h3>Projets académiques</h3>
                </div>
                <div className="exp-company">
                  <FaGraduationCap className="exp-icon" />
                  <span>ENI Madagascar</span>
                </div>
                <p className="exp-description">
                  Réalisation de plusieurs projets : site e-commerce, système de gestion de pharmacie, 
                  application de chat en temps réel, <strong>Gestion de vote présidentiel en temps réel</strong>.
                </p>
                <div className="exp-tags">
                  <span>Vue.js</span>
                  <span>React</span>
                  <span>PHP</span>
                  <span>Express</span>
                  <span>PostgreSQL</span>
                  <span>MySQL</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SKILLS - SANS LIEN */}
      <section id="skills" className="skills">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <h2>
            <FaCode style={{ marginRight: "10px" }} />
            Compétences techniques
          </h2>

          {Object.entries(skillsData).map(([category, skills]) => (
            <motion.div 
              key={category} 
              className="skills-category"
              variants={fadeUp}
            >
              <h3>
                {category === "frontend" && <FaLaptopCode style={{ marginRight: "8px" }} />}
                {category === "backend" && <FaServer style={{ marginRight: "8px" }} />}
                {category === "database" && <FaDatabase style={{ marginRight: "8px" }} />}
                {category === "outils" && <FaCog style={{ marginRight: "8px" }} />}
                {category === "frontend" && "Frontend"}
                {category === "backend" && "Backend"}
                {category === "database" && "Base de données"}
                {category === "outils" && "Outils & Design"}
              </h3>
              <div className="skills-grid">
                {skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    className="skill"
                    whileHover={{ scale: 1.08, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <span className="skill-icon">{skill.icon}</span>
                    {skill.name}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="projects">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <h2>
            <FaProjectDiagram style={{ marginRight: "10px" }} />
            Projets réalisés
          </h2>

          <motion.div className="project-filters" variants={fadeUp}>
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
          </motion.div>

          <motion.div className="projects-grid" variants={fadeUp}>
            <AnimatePresence>
              {filteredProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  className="project-card"
                  whileHover={{ y: -10 }}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.1 }}
                  layout
                >
                  <div className="project-image-container">
                    <img 
                      src={project.img} 
                      alt={project.title}
                      className="project-image"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = "none";
                        e.target.parentElement.innerHTML += `<div className="project-icon">${project.icon}</div>`;
                      }}
                    />
                    <div className="project-overlay">
                      <button onClick={openModal} className="project-link">
                        <FaEye style={{ marginRight: "5px" }} />
                        Demo
                      </button>
                      <a href={project.code} className="project-link" target="_blank" rel="noopener noreferrer">
                        <FaCode style={{ marginRight: "5px" }} />
                        Code
                      </a>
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
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </section>

      {/* MODAL DIAPORAMA */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={closeModal}>
                <FaTimesCircle />
              </button>

              <div className="modal-slider">
                <button className="modal-nav prev" onClick={prevSlide}>
                  <FaChevronLeft />
                </button>

                <div className="modal-slide-container">
                  <img 
                    src={demoImages[currentSlide]} 
                    alt={`Diaporama ${currentSlide + 1}`}
                    className="modal-slide-image"
                  />
                  <div className="modal-slide-counter">
                    {currentSlide + 1} / {demoImages.length}
                  </div>
                </div>

                <button className="modal-nav next" onClick={nextSlide}>
                  <FaChevronRight />
                </button>
              </div>

              <div className="modal-dots">
                {demoImages.map((_, index) => (
                  <button
                    key={index}
                    className={`modal-dot ${index === currentSlide ? "active" : ""}`}
                    onClick={() => goToSlide(index)}
                  >
                    <FaCircle />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2>
            <FaEnvelope style={{ marginRight: "10px" }} />
            Me contacter
          </h2>

          <motion.div 
            className="contact-info"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {[
              { icon: <FaEnvelopeOpenText className="contact-icon" />, text: "emilienfalitiana@gmail.com", link: "mailto:emilienfalitiana@gmail.com" },
              { icon: <FaWhatsapp className="contact-icon whatsapp" />, text: "+261 33 29 601 97", link: "https://wa.me/261332960197" },
              { icon: <FaGithub className="contact-icon github" />, text: "GitHub: Falitiana09", link: "https://github.com/Falitiana09" },
              { icon: <FaLinkedin className="contact-icon linkedin" />, text: "LinkedIn: Falitiana Emilien", link: "https://www.linkedin.com/in/falitiana-emilien-62a22a359" },
              { icon: <FaFacebook className="contact-icon facebook" />, text: "Facebook: Falitiana r'ems", link: "https://www.facebook.com/share/1JvB3iMhpu" },
              { icon: <FaMapMarkerAlt className="contact-icon" />, text: "Ikopakely Ambohitrimanjaka", link: "https://www.google.com/maps/place/18%C2%B052'07.9%22S+47%C2%B026'08.5%22E" },
            ].map((item, i) => (
              <motion.div 
                key={i} 
                className="contact-item"
                variants={fadeUp}
                whileHover={{ scale: 1.03, x: 5 }}
              >
                {item.icon}
                <a href={item.link} target="_blank" rel="noopener noreferrer">
                  {item.text}
                </a>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          <FaRocket style={{ marginRight: "6px" }} />
          © 2026 Falitiana.E | Full Stack Developer
        </p>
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