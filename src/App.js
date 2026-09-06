import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import "./App.css";
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion, useMotionValue, useTransform } from "framer-motion";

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

import {
  FaHome, FaUser, FaCode, FaProjectDiagram, FaEnvelope,
  FaGithub, FaLinkedin, FaFacebook, FaWhatsapp, FaDownload,
  FaMapMarkerAlt, FaLaptopCode, FaServer, FaDatabase, FaMobileAlt,
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaGitAlt, FaDocker,
  FaEnvelopeOpenText, FaPhoneAlt, FaGlobe,
  FaVuejs, FaAngular, FaNodeJs, FaPython, FaPhp, FaNpm, FaYarn, FaFigma, FaPenNib,
  FaBars, FaTimes, FaMoon, FaSun, FaRocket, FaGraduationCap,
  FaBriefcase, FaEye, FaCog,
  FaCheckCircle, FaUserTie, FaStore,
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

const NAV_LINKS = [
  { to: "home", icon: <FaHome />, label: "Accueil" },
  { to: "about", icon: <FaUser />, label: "Profil" },
  { to: "experience", icon: <FaUserTie />, label: "Expérience" },
  { to: "skills", icon: <FaCode />, label: "Compétences" },
  { to: "projects", icon: <FaProjectDiagram />, label: "Projets" },
  { to: "contact", icon: <FaEnvelope />, label: "Contact" },
];

const SKILLS_DATA = {
  frontend: {
    label: "Frontend",
    icon: <FaLaptopCode />,
    items: [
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
  },
  backend: {
    label: "Backend",
    icon: <FaServer />,
    items: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express", icon: <SiExpress /> },
      { name: "Python", icon: <FaPython /> },
      { name: "PHP", icon: <FaPhp /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "Nuxt.js", icon: <SiNuxt /> },
    ],
  },
  database: {
    label: "Base de données",
    icon: <FaDatabase />,
    items: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "Firebase", icon: <SiFirebase /> },
    ],
  },
  outils: {
    label: "Outils & Design",
    icon: <FaCog />,
    items: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "Docker", icon: <FaDocker /> },
      { name: "Babel", icon: <SiBabel /> },
      { name: "npm", icon: <FaNpm /> },
      { name: "Yarn", icon: <FaYarn /> },
      { name: "Figma", icon: <FaFigma /> },
      { name: "Design UI/UX", icon: <FaPenNib /> },
    ],
  },
};

const EXPERIENCE_DATA = [
  {
    year: "2025 - 2026",
    title: "e.Martket-shop.F",
    company: "Freelance / Projet personnel",
    companyIcon: <FaStore />,
    description:
      "Conception et développement d'une plateforme e-commerce complète. Gestion des produits, panier, paiement et authentification utilisateur.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
  },
  {
    year: "2024 - 2025",
    title: "Stagiaire Développeur",
    company: "Startup Tech Madagascar",
    companyIcon: <FaBriefcase />,
    description:
      "Participation à la conception d'une application de gestion de pointage. Mise en place d'une API REST et intégration front-end avec React Native.",
    tags: ["React Native", "Express", "MySQL"],
  },
  {
    year: "2023 - 2024",
    title: "Projets académiques",
    company: "ENI Madagascar",
    companyIcon: <FaGraduationCap />,
    description:
      "Réalisation de plusieurs projets : site e-commerce, système de gestion de pharmacie, application de chat en temps réel, gestion de vote présidentiel en temps réel.",
    tags: ["Vue.js", "React", "PHP", "Express", "PostgreSQL", "MySQL"],
  },
];

const CONTACT_LINKS = [
  { icon: <FaEnvelopeOpenText />, className: "email", text: "emilienfalitiana@gmail.com", link: "mailto:emilienfalitiana@gmail.com" },
  { icon: <FaWhatsapp />, className: "whatsapp", text: "+261 33 29 601 97", link: "https://wa.me/261332960197" },
  { icon: <FaGithub />, className: "github", text: "GitHub : Falitiana09", link: "https://github.com/Falitiana09" },
  { icon: <FaLinkedin />, className: "linkedin", text: "LinkedIn : Falitiana Emilien", link: "https://www.linkedin.com/in/falitiana-emilien-62a22a359" },
  { icon: <FaFacebook />, className: "facebook", text: "Facebook : Falitiana r'ems", link: "https://www.facebook.com/share/1JvB3iMhpu" },
  { icon: <FaMapMarkerAlt />, className: "location", text: "Ikopakely Ambohitrimanjaka", link: "https://www.google.com/maps/place/18%C2%B052'07.9%22S+47%C2%B026'08.5%22E" },
];

const MAPS_URL =
  "https://www.google.com/maps/place/18%C2%B052'07.9%22S+47%C2%B026'08.5%22E/@-18.8688677,47.4350429,179m/data=!3m2!1e3!4b1!4m13!1m8!3m7!1s0x21fa7fe61e8393fb:0x19480f46c3d6cc56!2sAmbohitrimanjaka!3b1!8m2!3d-18.8674465!4d47.4438391!16s%2Fg%2F11bwdy2vy6!3m3!8m2!3d-18.868869!4d47.435688?entry=ttu&g_ep=EgoyMDI2MDMwOC4wIKXMDSoASAFQAw%3D%3D";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("Tous");
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [modalOpen, setModalOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [demoType, setDemoType] = useState("presence");
  const [actionModal, setActionModal] = useState(null); // "download" | "inaccessible" | null
  const [brokenImages, setBrokenImages] = useState({});

  const timerRef = useRef(null);
  const progressRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Barre de progression de lecture en haut de page
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });

  // Effet de tilt subtil sur la photo de profil (suit le curseur)
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const rawRotateY = useTransform(pointerX, [0, 1], [-7, 7]);
  const rawRotateX = useTransform(pointerY, [0, 1], [7, -7]);
  const rotateX = useSpring(rawRotateX, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(rawRotateY, { stiffness: 150, damping: 18 });

  const handlePortraitMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePortraitLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const presenceImages = useMemo(
    () => [
      presence1, presence2, presence3, presence4, presence5,
      presence6, presence7, presence8, presence9, presence10,
      presence11, presence12, presence13, presence14, presence15,
      presence16, presence17,
    ],
    []
  );

  const linkedboostImages = useMemo(
    () => [lb1, lb2, lb3, lb4, lb5, lb6, lb7, lb8, lb9, lb10, lb11, lb12, lb13, lb14, lb15, lb16],
    []
  );

  const marketImages = useMemo(
    () => [
      m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12,
      m13, m14, m15, m16, m17, m18, m19, m20, m21, m22, m23, m24,
    ],
    []
  );

  const currentImages = useMemo(() => {
    if (demoType === "linkedboost") return linkedboostImages;
    if (demoType === "market") return marketImages;
    return presenceImages;
  }, [demoType, linkedboostImages, marketImages, presenceImages]);

  const projectsData = useMemo(
    () => [
      { id: 1, title: "Linkedboost", category: "Web", description: "Réseau social professionnel moderne", icon: <FaUsers />, img: linkeds, demoType: "linkedboost", code: "https://github.com/Falitiana09" },
      { id: 2, title: "e.Marketshop.F", category: "Web", description: "Plateforme e-commerce complète", icon: <FaShoppingCart />, img: mark, demoType: "market", code: "https://github.com/Falitiana09" },
      { id: 3, title: "Presence", category: "Mobile", description: "Application de gestion de présence", icon: <FaClock />, img: emp, demoType: "presence", code: "https://github.com/Falitiana09" },
      { id: 4, title: "Footchall", category: "Mobile", description: "Application de gestion de foot", icon: <FaFutbol />, img: foot, demoType: "download", code: "https://github.com/Falitiana09" },
      { id: 5, title: "Restau-food", category: "Setup", description: "PHP, phpMyAdmin", icon: <FiSettings />, img: restau, demoType: "inaccessible", code: "https://github.com/Falitiana09" },
      { id: 6, title: "Pharmacie Miantsa", category: "Setup", description: "Java, PostgreSQL", icon: <FiSettings />, img: pharm, demoType: "inaccessible", code: "https://github.com/Falitiana09" },
    ],
    []
  );

  const filteredProjects = useMemo(
    () => (filter === "Tous" ? projectsData : projectsData.filter((p) => p.category === filter)),
    [filter, projectsData]
  );

  // Thème
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  // Bloquer le scroll pendant qu'une modale est ouverte
  useEffect(() => {
    document.body.style.overflow = modalOpen || actionModal ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [modalOpen, actionModal]);

  // Détection de la section active pour la navigation
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.to)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0.1, 0.25, 0.5, 0.75] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setActionModal(null);
    setIsPlaying(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev < currentImages.length - 1) {
        setProgress(0);
        return prev + 1;
      }
      closeModal();
      return prev;
    });
  }, [currentImages.length, closeModal]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev > 0) {
        setProgress(0);
        return prev - 1;
      }
      return prev;
    });
  }, []);

  // Diaporama automatique
  useEffect(() => {
    if (!modalOpen || !isPlaying) return undefined;

    setProgress(0);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (progressRef.current) clearInterval(progressRef.current);

    progressRef.current = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 0.5));
    }, 30);

    timerRef.current = setTimeout(() => {
      nextSlide();
    }, 3000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalOpen, currentSlide, isPlaying]);

  // Navigation clavier dans la modale diaporama
  useEffect(() => {
    if (!modalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen, closeModal, nextSlide, prevSlide]);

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

  const closeActionModal = () => setActionModal(null);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
    if (!isPlaying) setProgress(0);
  };

  const handleImageError = (id) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  const heroSequence = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const heroItem = prefersReducedMotion
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
      };

  const revealUp = prefersReducedMotion
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 32 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
      };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08 } },
  };

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      {/* Barre de progression de lecture */}
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />

      {!prefersReducedMotion && (
        <div className="particles" aria-hidden="true">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${(i / 16) * 100 + Math.random() * 4}%`,
                animationDuration: `${14 + Math.random() * 16}s`,
                animationDelay: `${Math.random() * 10}s`,
                width: `${3 + Math.random() * 5}px`,
                height: `${3 + Math.random() * 5}px`,
              }}
            />
          ))}
        </div>
      )}

      {/* NAVBAR */}
      <nav className={`navbar ${darkMode ? "dark" : "light"}`}>
        <a href="#home" className="logo">
          <FaLaptopCode aria-hidden="true" />
          <span>Falitiana.E</span>
        </a>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <a
                href={`#${link.to}`}
                className={activeSection === link.to ? "current" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {link.icon}
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? "Activer le mode clair" : "Activer le mode sombre"}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          <button
            className="menu-icon"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-content">
          <motion.div className="hero-text" variants={heroSequence} initial="hidden" animate="show">
            <motion.p className="greeting" variants={heroItem}>
              <FaRocket aria-hidden="true" />
              Bonjour, je suis
            </motion.p>
            <motion.h1 variants={heroItem}>
              RANDRIANANTENAINA <br />
              <span className="highlight">Falitiana Emilien</span>
            </motion.h1>
            <motion.h3 variants={heroItem}>
              <FaGlobe aria-hidden="true" />
              <span className="role">Full Stack Developer</span>
            </motion.h3>
            <motion.p variants={heroItem}>
              Développeur Full Stack passionné, ingénieur en génie logiciel.
              Je crée des expériences digitales modernes et performantes.
            </motion.p>
            <motion.div className="hero-buttons" variants={heroItem}>
              <a href="#projects" className="btn primary">
                <FiGrid aria-hidden="true" />
                Voir mes projets
              </a>
              <a href="#contact" className="btn secondary">
                <FaEnvelope aria-hidden="true" />
                Me contacter
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-image"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="image-wrapper"
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: "preserve-3d" }
              }
            >
              <span className="image-frame-corner top-left" aria-hidden="true" />
              <span className="image-frame-corner bottom-right" aria-hidden="true" />
              <img src={profile} alt="Portrait de Falitiana Emilien" />
            </motion.div>
          </motion.div>
        </div>

        <a href="#about" className="scroll-indicator" aria-label="Défiler vers la section suivante">
          <FaChevronDown />
          <p>Défiler</p>
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="about">
        <motion.div variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          <h2><FaUser aria-hidden="true" /> À propos de moi</h2>

          <div className="about-content">
            <div className="about-bio">
              <p className="about-description">
                <FaCheckCircle className="about-check" aria-hidden="true" />
                Une personne passionnée par l'informatique, dynamique dans ce domaine, qui n'hésite pas
                à s'engager car <span className="highlight-text">plus on avance ensemble, on gagne ensemble</span>.
              </p>
              <p className="about-description">
                <FaCheckCircle className="about-check" aria-hidden="true" />
                Mon parcours témoigne de ma capacité à m'adapter avec agilité à chaque défi, garantissant
                ainsi des performances remarquables dans le domaine du développement logiciel.
              </p>
              <div className="about-stats">
                <div className="stat">
                  <span className="stat-number">2+</span>
                  <span className="stat-label"><FaBriefcase className="stat-icon" aria-hidden="true" />Années d'expérience</span>
                </div>
                <div className="stat">
                  <span className="stat-number">15+</span>
                  <span className="stat-label"><FaProjectDiagram className="stat-icon" aria-hidden="true" />Projets réalisés</span>
                </div>
                <div className="stat">
                  <span className="stat-number">8+</span>
                  <span className="stat-label"><FaCode className="stat-icon" aria-hidden="true" />Technologies maîtrisées</span>
                </div>
              </div>
            </div>

            <div className="about-contact-grid">
              <div className="about-contact-item">
                <FaMapMarkerAlt className="about-icon location" aria-hidden="true" />
                <div className="about-contact-text">
                  <strong>Localisation</strong>
                  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Ikopakely Ambohitrimanjaka</a>
                </div>
              </div>
              <div className="about-contact-item">
                <FaEnvelope className="about-icon email" aria-hidden="true" />
                <div className="about-contact-text">
                  <strong>Email</strong>
                  <a href="mailto:emilienfalitiana@gmail.com">emilienfalitiana@gmail.com</a>
                </div>
              </div>
              <div className="about-contact-item">
                <FaPhoneAlt className="about-icon phone" aria-hidden="true" />
                <div className="about-contact-text">
                  <strong>Téléphone</strong>
                  <a href="tel:+261332960197">+261 33 29 601 97</a>
                </div>
              </div>
            </div>

            <div className="about-footer">
              <div className="formation-badge">
                <FaGraduationCap className="formation-icon" aria-hidden="true" />
                <span>Licence</span>
              </div>
              <a href="/assets/cv.pdf" download className="btn-cv">
                <FaDownload aria-hidden="true" />
                Télécharger CV
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="experience">
        <motion.div variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <h2><FaUserTie aria-hidden="true" /> Expérience professionnelle</h2>

          <div className="experience-timeline">
            {EXPERIENCE_DATA.map((exp) => (
              <motion.div
                className="exp-item"
                key={exp.title}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="exp-header">
                  <span className="exp-year">{exp.year}</span>
                  <h3>{exp.title}</h3>
                </div>
                <div className="exp-company">
                  <span className="exp-icon" aria-hidden="true">{exp.companyIcon}</span>
                  <span>{exp.company}</span>
                </div>
                <p className="exp-description">{exp.description}</p>
                <div className="exp-tags">
                  {exp.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="skills">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer}>
          <h2><FaCode aria-hidden="true" /> Compétences techniques</h2>

          {Object.entries(SKILLS_DATA).map(([key, category]) => (
            <motion.div key={key} className="skills-category" variants={revealUp}>
              <h3>{category.icon}{category.label}</h3>
              <div className="skills-grid">
                {category.items.map((skill) => (
                  <div className="skill" key={skill.name}>
                    <span className="skill-icon" aria-hidden="true">{skill.icon}</span>
                    {skill.name}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="projects">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={staggerContainer}>
          <h2><FaProjectDiagram aria-hidden="true" /> Projets réalisés</h2>

          <motion.div className="project-filters" variants={revealUp}>
            {[
              { name: "Tous", icon: <FiGrid /> },
              { name: "Web", icon: <FiMonitor /> },
              { name: "Mobile", icon: <FiSmartphone /> },
              { name: "Setup", icon: <FiSettings /> },
            ].map((cat) => (
              <button
                key={cat.name}
                className={`filter-btn ${filter === cat.name ? "active" : ""}`}
                onClick={() => setFilter(cat.name)}
                aria-pressed={filter === cat.name}
              >
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </motion.div>

          <motion.div className="projects-grid" layout>
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  className="project-card"
                  layout
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="project-image-container">
                    {brokenImages[project.id] ? (
                      <div className="project-icon-fallback" aria-hidden="true">{project.icon}</div>
                    ) : (
                      <img
                        src={project.img}
                        alt={project.title}
                        className="project-image"
                        onError={() => handleImageError(project.id)}
                      />
                    )}
                    <div className="project-overlay">
                      <button
                        onClick={() => {
                          if (project.demoType === "download") openActionModal("download");
                          else if (project.demoType === "inaccessible") openActionModal("inaccessible");
                          else openModal(project.demoType || "presence");
                        }}
                        className="project-link"
                      >
                        <FaEye aria-hidden="true" />
                        {project.demoType === "download" ? "Télécharger" : "Demo"}
                      </button>
                      <a href={project.code} className="project-link" target="_blank" rel="noopener noreferrer">
                        <FaCode aria-hidden="true" />
                        Code
                      </a>
                    </div>
                  </div>

                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <span className="project-category">
                      {project.category === "Web" && <FiMonitor aria-hidden="true" />}
                      {project.category === "Mobile" && <FiSmartphone aria-hidden="true" />}
                      {project.category === "Setup" && <FiSettings aria-hidden="true" />}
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
            role="dialog"
            aria-modal="true"
            aria-label="Diaporama du projet"
          >
            <motion.div
              className="modal-content"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-progress-bars">
                {currentImages.map((_, index) => (
                  <div
                    key={index}
                    className={`modal-progress-bar ${index === currentSlide ? "active" : ""} ${index < currentSlide ? "completed" : ""}`}
                  >
                    <div
                      className="modal-progress-fill"
                      style={{ width: index === currentSlide ? `${progress}%` : index < currentSlide ? "100%" : "0%" }}
                    />
                  </div>
                ))}
              </div>

              <button className="modal-close" onClick={closeModal} aria-label="Fermer le diaporama">
                <FaTimesCircle />
              </button>

              <div className="modal-slider">
                <button className="modal-nav prev" onClick={prevSlide} aria-label="Image précédente">
                  <FaChevronLeft />
                </button>

                <div className="modal-slide-container">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentSlide}
                      src={currentImages[currentSlide]}
                      alt={`Capture d'écran ${currentSlide + 1}`}
                      className="modal-slide-image"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    />
                  </AnimatePresence>
                  <div className="modal-slide-counter">{currentSlide + 1} / {currentImages.length}</div>
                  <div className="modal-tap-area left" onClick={(e) => { e.stopPropagation(); prevSlide(); }} />
                  <div className="modal-tap-area right" onClick={(e) => { e.stopPropagation(); nextSlide(); }} />
                </div>

                <button className="modal-nav next" onClick={nextSlide} aria-label="Image suivante">
                  <FaChevronRight />
                </button>
              </div>

              <div className="modal-dots">
                {currentImages.map((_, index) => (
                  <button
                    key={index}
                    className={`modal-dot ${index === currentSlide ? "active" : ""}`}
                    onClick={() => goToSlide(index)}
                    aria-label={`Aller à l'image ${index + 1}`}
                  />
                ))}
              </div>

              <button className="modal-play-toggle" onClick={togglePlay} aria-label={isPlaying ? "Mettre en pause" : "Lecture"}>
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
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              className="modal-content action-content"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={closeActionModal} aria-label="Fermer">
                <FaTimesCircle />
              </button>
              <div className="action-icon"><FaMobile /></div>
              <h2 className="action-title">Télécharger Footchall</h2>
              <p className="action-description">
                Téléchargez l'application Footchall pour gérer vos équipes et matchs de football.
              </p>
              <div className="action-info">
                <span>Version : 1.0.0</span>
                <span>Taille : 15.4 MB</span>
              </div>
              <a href="/assets/footchall.apk" download className="action-btn primary">
                <FaDownload aria-hidden="true" />
                Télécharger l'APK
              </a>
              <button className="action-btn secondary" onClick={closeActionModal}>Fermer</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL INACCESSIBLE */}
      <AnimatePresence>
        {actionModal === "inaccessible" && (
          <motion.div
            className="modal-overlay action-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeActionModal}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              className="modal-content action-content"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={closeActionModal} aria-label="Fermer">
                <FaTimesCircle />
              </button>
              <div className="action-icon"><FaLock /></div>
              <h2 className="action-title">Accès non disponible</h2>
              <p className="action-description">
                Ce projet est actuellement en cours de développement ou n'est pas accessible au public.
              </p>
              <div className="action-info">
                <span>Statut : en développement</span>
                <span>Date prévue : prochainement</span>
              </div>
              <button className="action-btn secondary" onClick={closeActionModal}>Fermer</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <motion.div variants={revealUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          <h2><FaEnvelope aria-hidden="true" /> Me contacter</h2>

          <motion.div className="contact-info" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}>
            {CONTACT_LINKS.map((item) => (
              <motion.a
                key={item.text}
                className="contact-item"
                variants={revealUp}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={`contact-icon ${item.className}`} aria-hidden="true">{item.icon}</span>
                <span>{item.text}</span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p><FaRocket aria-hidden="true" /> © 2026 Falitiana.E — Full Stack Developer</p>
        <div className="footer-links">
          {NAV_LINKS.map((link) => (
            <a key={link.to} href={`#${link.to}`} aria-label={link.label}>{link.icon}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}

export default App;