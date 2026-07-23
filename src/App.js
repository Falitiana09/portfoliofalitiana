import React, { useState, useEffect, useRef } from "react";
import "./App.css";
import { motion, AnimatePresence } from "framer-motion";

// Sary avy amin'ny portfolio
import profile from "./assets/profile.png";

// Sary ho an'ny Presence
import presence1 from "./assets/presence/01 Chargement.PNG";
import presence2 from "./assets/presence/02 Accueil.PNG";
import presence3 from "./assets/presence/04 Inscription.PNG";
import presence4 from "./assets/presence/06 Listes.PNG";
import presence5 from "./assets/presence/08 Deatlli confirme.PNG";
import presence6 from "./assets/presence/08 Detaille.PNG";
import presence7 from "./assets/presence/10 Modification.PNG";
import presence8 from "./assets/presence/12 Connexion.PNG";
import presence9 from "./assets/presence/14 compte.PNG";
import presence10 from "./assets/presence/14 status.PNG";
import presence11 from "./assets/presence/16 present.PNG";
import presence12 from "./assets/presence/18 abs.PNG";
import presence13 from "./assets/presence/20 touts.PNG";
import presence14 from "./assets/presence/22 Status.PNG";
import presence15 from "./assets/presence/24 histogramme.PNG";
import presence16 from "./assets/presence/26 Aide.PNG";
import presence17 from "./assets/presence/28 parametre.PNG";

// Sary ho an'ny Linkedboost
import lb1 from "./assets/linkedboost/screen.jpg";
import lb2 from "./assets/linkedboost/screen01.jpg";
import lb3 from "./assets/linkedboost/screen02.jpg";
import lb4 from "./assets/linkedboost/screen03.jpg";
import lb5 from "./assets/linkedboost/screen04.jpg";
import lb6 from "./assets/linkedboost/screen05.jpg";
import lb7 from "./assets/linkedboost/screen06.jpg";
import lb8 from "./assets/linkedboost/screen07.jpg";
import lb9 from "./assets/linkedboost/screen08.jpg";
import lb10 from "./assets/linkedboost/screen09.jpg";
import lb11 from "./assets/linkedboost/screen10.jpg";
import lb12 from "./assets/linkedboost/screen11.jpg";
import lb13 from "./assets/linkedboost/screen12.jpg";
import lb14 from "./assets/linkedboost/screen13.jpg";
import lb15 from "./assets/linkedboost/screen14.jpg";
import lb16 from "./assets/linkedboost/screen15.jpg";

// Sary ho an'ny e.Marketshop.F
import m1 from "./assets/market/screen.jpg";
import m2 from "./assets/market/screen01.jpg";
import m3 from "./assets/market/screen02.jpg";
import m4 from "./assets/market/screen03.jpg";
import m5 from "./assets/market/screen04.jpg";
import m6 from "./assets/market/screen05.jpg";
import m7 from "./assets/market/screen06.jpg";
import m8 from "./assets/market/screen07.jpg";
import m9 from "./assets/market/screen08.jpg";
import m10 from "./assets/market/screen09.jpg";
import m11 from "./assets/market/screen10.jpg";
import m12 from "./assets/market/screen11.jpg";
import m13 from "./assets/market/screen12.jpg";
import m14 from "./assets/market/screen13.jpg";
import m15 from "./assets/market/screen14.jpg";
import m16 from "./assets/market/screen15.jpg";
import m17 from "./assets/market/screen16.jpg";
import m18 from "./assets/market/screen17.jpg";
import m19 from "./assets/market/screen18.jpg";
import m20 from "./assets/market/screen19.jpg";
import m21 from "./assets/market/screen20.jpg";
import m22 from "./assets/market/screen21.jpg";
import m23 from "./assets/market/screen22.jpg";
import m24 from "./assets/market/screen23.jpg";

// Sary ho an'ny projets Setup
import restau from "./assets/restau.png";
import pharm from "./assets/pharm.png";
import emp from "./assets/empreint.png";
import linkeds from "./assets/logo.png";
import mark from "./assets/mark.png";
import foot from "./assets/foot.jpeg";

// Importer les icônes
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
  FaTimesCircle, FaChevronLeft, FaChevronRight,
  FaChevronDown, FaLock, FaMobile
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
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [demoType, setDemoType] = useState("presence");
  const [actionModal, setActionModal] = useState(null); // "download", "inaccessible", null
  const timerRef = useRef(null);
  const progressRef = useRef(null);
  
  const fullText = "Full Stack Developer";

  // Sary ho an'ny Presence
  const presenceImages = [
    presence1, presence2, presence3, presence4, presence5,
    presence6, presence7, presence8, presence9, presence10,
    presence11, presence12, presence13, presence14, presence15,
    presence16, presence17
  ];

  // Sary ho an'ny Linkedboost
  const linkedboostImages = [
    lb1, lb2, lb3, lb4, lb5, lb6, lb7, lb8, lb9, lb10,
    lb11, lb12, lb13, lb14, lb15, lb16
  ];

  // Sary ho an'ny e.Marketshop.F
  const marketImages = [
    m1, m2, m3, m4, m5, m6, m7, m8, m9, m10,
    m11, m12, m13, m14, m15, m16, m17, m18, m19, m20,
    m21, m22, m23, m24
  ];

  // Mamaritra hoe iza no sary ampiasaina
  const getCurrentImages = () => {
    if (demoType === "linkedboost") return linkedboostImages;
    if (demoType === "market") return marketImages;
    return presenceImages;
  };

  const currentImages = getCurrentImages();

  // Toggle dark mode
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  // Bloquer le scroll
  useEffect(() => {
    if (modalOpen || actionModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [modalOpen, actionModal]);

  // Timer ho an'ny diaporama
  useEffect(() => {
    if (modalOpen && isPlaying) {
      setProgress(0);
      if (timerRef.current) clearInterval(timerRef.current);
      if (progressRef.current) clearInterval(progressRef.current);

      progressRef.current = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) return 100;
          return prev + 0.5;
        });
      }, 30);

      timerRef.current = setTimeout(() => {
        if (currentSlide < currentImages.length - 1) {
          setCurrentSlide(prev => prev + 1);
        } else {
          closeModal();
        }
      }, 3000);

      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        if (progressRef.current) clearInterval(progressRef.current);
      };
    }
  }, [modalOpen, currentSlide, isPlaying, currentImages.length]);

  useEffect(() => {
    if (progress >= 100) setProgress(0);
  }, [progress]);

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

  // Skills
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

  // Projets
  const projectsData = [
    { 
      id: 1, 
      title: "Linkedboost", 
      category: "Web", 
      description: "Réseau social professionnel moderne",
      icon: <FaUsers />,
      img: linkeds,
      demoType: "linkedboost",
      code: "https://github.com/Falitiana09"
    },
    { 
      id: 2, 
      title: "e.Marketshop.F", 
      category: "Web", 
      description: "Plateforme e-commerce complète",
      icon: <FaShoppingCart />,
      img: mark,
      demoType: "market",
      code: "https://github.com/Falitiana09"
    },
    { 
      id: 3, 
      title: "Presence", 
      category: "Mobile", 
      description: "Application de gestion de présence",
      icon: <FaClock />,
      img: emp,
      demoType: "presence",
      code: "https://github.com/Falitiana09"
    },
    { 
      id: 4, 
      title: "Footchall", 
      category: "Mobile", 
      description: "Application de gestion de foot",
      icon: <FaFutbol />,
      img: foot,
      demoType: "download", // Spécial: téléchargement APK
      code: "https://github.com/Falitiana09"
    },
    { 
      id: 5, 
      title: "Restau-food", 
      category: "Setup", 
      description: "php, phpMyAdmin",
      icon: <FiSettings />,
      img: restau,
      demoType: "inaccessible", // Spécial: inaccessible
      code: "https://github.com/Falitiana09"
    },
    { 
      id: 6, 
      title: "Pharmacie Miantsa", 
      category: "Setup", 
      description: "Java, Postgres",
      icon: <FiSettings />,
      img: pharm,
      demoType: "inaccessible", // Spécial: inaccessible
      code: "https://github.com/Falitiana09"
    },
  ];

  const filteredProjects =
    filter === "Tous"
      ? projectsData
      : projectsData.filter((project) => project.category === filter);

  // Fonctions
  const openModal = (type = "presence") => {
    setActionModal(null);
    setDemoType(type);
    setModalOpen(true);
    setCurrentSlide(0);
    setProgress(0);
    setIsPlaying(true);
  };

  const openActionModal = (type) => {
    setModalOpen(false);
    setActionModal(type);
  };

  const closeModal = () => {
    setModalOpen(false);
    setActionModal(null);
    setIsPlaying(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
  };

  const closeActionModal = () => {
    setActionModal(null);
  };

  const nextSlide = () => {
    if (currentSlide < currentImages.length - 1) {
      setCurrentSlide(prev => prev + 1);
      setProgress(0);
    } else {
      closeModal();
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
      setProgress(0);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) setProgress(0);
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
            { to: "#experience", icon: <FaUserTie />, label: "Expérience" },
            { to: "#skills", icon: <FaCode />, label: "Compétences" },
            { to: "#projects", icon: <FaProjectDiagram />, label: "Projets" },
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
          <FaChevronDown />
          <p>Défiler</p>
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

      {/* SKILLS */}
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
                      <button 
                        onClick={() => {
                          if (project.demoType === "download") {
                            openActionModal("download");
                          } else if (project.demoType === "inaccessible") {
                            openActionModal("inaccessible");
                          } else {
                            openModal(project.demoType || "presence");
                          }
                        }} 
                        className="project-link"
                      >
                        <FaEye style={{ marginRight: "5px" }} />
                        {project.demoType === "download" ? "Télécharger" : "Demo"}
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

      {/* MODAL DIAPORAMA — FULL SCREEN */}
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
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Progression bars */}
              <div className="modal-progress-bars">
                {currentImages.map((_, index) => (
                  <div 
                    key={index} 
                    className={`modal-progress-bar ${index === currentSlide ? "active" : ""} ${index < currentSlide ? "completed" : ""}`}
                  >
                    <div 
                      className="modal-progress-fill" 
                      style={{ 
                        width: index === currentSlide ? `${progress}%` : index < currentSlide ? "100%" : "0%"
                      }}
                    />
                  </div>
                ))}
              </div>

              <button className="modal-close" onClick={closeModal}>
                <FaTimesCircle />
              </button>

              <div className="modal-slider">
                <button className="modal-nav prev" onClick={prevSlide}>
                  <FaChevronLeft />
                </button>

                <div className="modal-slide-container">
                  <img 
                    src={currentImages[currentSlide]} 
                    alt={`Diaporama ${currentSlide + 1}`}
                    className="modal-slide-image"
                  />
                  <div className="modal-slide-counter">
                    {currentSlide + 1} / {currentImages.length}
                  </div>
                  <div className="modal-tap-area left" onClick={(e) => { e.stopPropagation(); prevSlide(); }} />
                  <div className="modal-tap-area right" onClick={(e) => { e.stopPropagation(); nextSlide(); }} />
                </div>

                <button className="modal-nav next" onClick={nextSlide}>
                  <FaChevronRight />
                </button>
              </div>

              <div className="modal-dots">
                {currentImages.map((_, index) => (
                  <button
                    key={index}
                    className={`modal-dot ${index === currentSlide ? "active" : ""}`}
                    onClick={() => goToSlide(index)}
                  />
                ))}
              </div>

              <button className="modal-play-toggle" onClick={togglePlay}>
                {isPlaying ? "⏸" : "▶"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL DOWNLOAD — FOOTCHALL */}
      <AnimatePresence>
        {actionModal === "download" && (
          <motion.div 
            className="modal-overlay action-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeActionModal}
          >
            <motion.div 
              className="modal-content action-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={closeActionModal}>
                <FaTimesCircle />
              </button>
              
              <div className="action-icon">
                <FaMobile />
              </div>
              
              <h2 className="action-title">Télécharger Footchall</h2>
              <p className="action-description">
                Téléchargez l'application Footchall pour gérer vos équipes et matchs de football.
              </p>
              
              <div className="action-info">
                <span>📱 Version: 1.0.0</span>
                <span>📦 Taille: 15.4 MB</span>
              </div>
              
              <a 
                href="/assets/footchall.apk" 
                download 
                className="action-btn primary"
                style={{ marginRight: "8px", color:'#000' }}
              >
                <FaDownload style={{ marginRight: "8px", color:'#000' }} />
                Télécharger l'APK
              </a>
              
              <button className="action-btn secondary" onClick={closeActionModal}>
                Fermer
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL INACCESSIBLE — RESTO-FOOD & PHARMACIE */}
      <AnimatePresence>
        {actionModal === "inaccessible" && (
          <motion.div 
            className="modal-overlay action-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeActionModal}
          >
            <motion.div 
              className="modal-content action-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={closeActionModal}>
                <FaTimesCircle />
              </button>
              
              <div className="action-icon">
                <FaLock />
              </div>
              
              <h2 className="action-title">Accès non disponible</h2>
              <p className="action-description">
                Ce projet est actuellement en cours de développement ou n'est pas accessible au public.
              </p>
              
              <div className="action-info">
                <span>🔒 Statut: En développement</span>
                <span>📅 Date prévue: Prochainement</span>
              </div>
              
              <button className="action-btn secondary" onClick={closeActionModal}>
                Fermer
              </button>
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