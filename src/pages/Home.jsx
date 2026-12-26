import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaBalanceScale,
  FaShieldAlt,
  FaHandsHelping,
  FaGavel,
  FaBuilding,
  FaLandmark,
  FaFileSignature,
  FaBriefcase,
  FaStamp,
  FaUserShield,
  FaGlobeAsia,
} from "react-icons/fa";
import "../styles/Home.css";
import home1 from "../assets/home1.jpg";
import home2 from "../assets/home2.jpeg";
import {
  FIRM_EASE,
  VIEWPORT_CONFIG,
  fadeUpVariants,
  slideInLeftVariants,
  slideInRightVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "../components/MotionPrimitives";

const CREDENTIALS = [
  {
    icon: <FaGavel />,
    title: "Court Representation",
    desc: "District, High Court & Appellate Advocacy",
  },
  {
    icon: <FaGlobeAsia />,
    title: "Pan-India Reach",
    desc: "Headquartered in Uttarakhand, serving nationwide",
  },
  {
    icon: <FaUserShield />,
    title: "Strict Confidentiality",
    desc: "Client-attorney privilege & ethical compliance",
  },
  {
    icon: <FaBalanceScale />,
    title: "Transparent Counsel",
    desc: "Clear scope, timelines & structured fees",
  },
];

const PRACTICE_AREAS = [
  {
    id: "1",
    icon: <FaGavel />,
    title: "Litigation & Advocacy",
    desc: "Strategic representation in civil, criminal, family, corporate, and commercial disputes across courts.",
  },
  {
    id: "2",
    icon: <FaBuilding />,
    title: "Corporate & Business Law",
    desc: "Company incorporation, regulatory compliance, commercial contracts, and arbitration support.",
  },
  {
    id: "3",
    icon: <FaLandmark />,
    title: "Property & Real Estate",
    desc: "Title search reports, property due diligence, deed registrations, and land dispute resolution.",
  },
  {
    id: "4",
    icon: <FaFileSignature />,
    title: "Legal Documentation",
    desc: "Precision drafting of deeds, wills, trusts, powers of attorney, and certified court records.",
  },
  {
    id: "5",
    icon: <FaBriefcase />,
    title: "Legal Advisory",
    desc: "Preventive risk audits, governance frameworks, and pre-litigation dispute strategy.",
  },
  {
    id: "6",
    icon: <FaStamp />,
    title: "Notary & Attestations",
    desc: "Certified notarization, affidavits, NOCs, and document authentication for domestic & foreign use.",
  },
];

const ENGAGEMENT_STEPS = [
  {
    num: "01",
    title: "Confidential Consultation",
    desc: "Discuss your legal matter privately with our advocates to establish facts, urgency, and objectives.",
  },
  {
    num: "02",
    title: "Case & Document Review",
    desc: "Thorough scrutiny of title deeds, contracts, notices, or court records to assess legal standing.",
  },
  {
    num: "03",
    title: "Strategic Action Plan",
    desc: "Clear roadmap covering filings, compliance, negotiation, or litigation with transparent fee terms.",
  },
  {
    num: "04",
    title: "Representation & Resolution",
    desc: "Diligent execution before courts, registrars, and authorities with regular milestone updates.",
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <div className="home">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="hero-section"
        style={{ backgroundImage: "none", position: "relative" }}
      >
        <motion.div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "-10% 0",
            backgroundImage: `url(${home2})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            y: bgY,
            zIndex: 0,
          }}
        />
        <div className="hero-overlay"></div>
        <motion.div className="hero-container" style={{ opacity: contentOpacity }}>
          <div className="hero-content" style={{ animation: "none" }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: FIRM_EASE }}
              style={{
                display: "inline-block",
                padding: "0.45rem 1.2rem",
                marginBottom: "1.4rem",
                borderRadius: "999px",
                border: "1px solid rgba(255, 215, 0, 0.45)",
                background: "rgba(10, 36, 99, 0.55)",
                backdropFilter: "blur(6px)",
                color: "#ffd700",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              Pan-India Legal Practice • Integrity &amp; Precision
            </motion.div>

            <motion.h1
              className="hero-title"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.12}
            >
              Jurisnova Legal Private Limited
            </motion.h1>

            <motion.p
              className="hero-tagline"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.24}
            >
              Your Foundation for Legal Clarity
            </motion.p>

            <motion.p
              className="hero-description"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.34}
            >
              A dynamic legal services company committed to delivering end-to-end legal solutions
              with professionalism, accuracy, and integrity across India.
            </motion.p>

            <motion.div
              className="hero-buttons"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.44}
            >
              <motion.div whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/services" className="btn-primary">
                  Our Services
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/contact" className="btn-secondary">
                  Schedule Consultation
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Firm Credentials Strip */}
      <section className="credentials-strip">
        <motion.div
          className="credentials-grid"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          {CREDENTIALS.map((item) => (
            <motion.div
              key={item.title}
              className="credential-item"
              variants={staggerItemVariants}
            >
              <div className="credential-icon">{item.icon}</div>
              <div className="credential-text">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Who We Are Section */}
      <section className="who-we-are-section">
        <div className="who-wrapper">
          <motion.div
            className="who-image"
            variants={slideInLeftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <div className="who-image-overlay"></div>
            <img src={home1} alt="Professional legal consultation" />
          </motion.div>

          <motion.div
            className="who-text"
            variants={slideInRightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <h2>Who We Are</h2>
            <p className="intro">
              Jurisnova Legal Pvt. Ltd. is a full-service law firm that combines deep legal
              expertise with modern business understanding.
            </p>
            <p>
              We serve individuals, startups, and corporates with dedication and integrity —
              offering end-to-end legal support from advisory to representation. Our practice covers
              corporate, property, civil, and commercial law, with a strong focus on ethical and
              client-centric solutions.
            </p>
            <p>
              Backed by experienced advocates and legal consultants, Jurisnova stands for justice,
              precision, and accountability — building trust with every case and client we
              represent.
            </p>

            <motion.div
              style={{ display: "inline-block" }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link to="/about" className="btn-learn-more">
                Learn More
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Practice Areas Preview */}
      <section className="practice-preview-section">
        <div className="section-container">
          <motion.div
            className="section-header"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <h2>Core Practice Areas</h2>
            <p>
              Dedicated legal counsel across corporate, property, litigation, and regulatory
              matters.
            </p>
          </motion.div>

          <motion.div
            className="practice-preview-grid"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            {PRACTICE_AREAS.map((area) => (
              <motion.div
                key={area.id}
                className="practice-preview-card"
                variants={staggerItemVariants}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: FIRM_EASE } }}
              >
                <div>
                  <div className="practice-preview-icon">{area.icon}</div>
                  <h3>{area.title}</h3>
                  <p>{area.desc}</p>
                </div>
                <Link to={`/services/${area.id}`} className="practice-preview-link">
                  Explore Practice Area →
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Client Engagement Process */}
      <section className="process-section">
        <div className="section-container">
          <motion.div
            className="section-header"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <h2>How We Work</h2>
            <p>
              A disciplined, transparent approach from initial consultation to final resolution.
            </p>
          </motion.div>

          <motion.div
            className="process-grid"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            {ENGAGEMENT_STEPS.map((step) => (
              <motion.div
                key={step.num}
                className="process-step"
                variants={staggerItemVariants}
                whileHover={{ y: -5, transition: { duration: 0.25, ease: FIRM_EASE } }}
              >
                <div className="process-step-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quick Contact Section */}
      <section className="quick-contact-section">
        <motion.div
          className="quick-contact-container"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <motion.a
            href="tel:+917310505387"
            className="contact-card phone-card"
            variants={staggerItemVariants}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: FIRM_EASE } }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="card-icon">
              <FaPhoneAlt />
            </div>
            <h3>Call Us</h3>
            <p>+91 7310505387</p>
            <span className="card-arrow">→</span>
          </motion.a>

          <motion.a
            href="mailto:info@jurisnovalegal.com"
            className="contact-card email-card"
            target="_blank"
            rel="noopener noreferrer"
            variants={staggerItemVariants}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: FIRM_EASE } }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="card-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="40"
                height="40"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <h3>Email Us</h3>
            <p>info@jurisnovalegal.com</p>
            <span className="card-arrow">→</span>
          </motion.a>

          <motion.a
            href="https://wa.me/917310505387"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card whatsapp-card"
            variants={staggerItemVariants}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: FIRM_EASE } }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="card-icon">
              <FaWhatsapp />
            </div>
            <h3>WhatsApp</h3>
            <p>Instant legal support 24/7</p>
            <span className="card-arrow">→</span>
          </motion.a>
        </motion.div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="section-container">
          <motion.div
            className="section-header"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <h2>Why Choose Jurisnova</h2>
            <p>
              With a client-first approach and an unwavering focus on results, Jurisnova stands out
              as a trusted legal ally across diverse practice areas.
            </p>
          </motion.div>

          <motion.div
            className="features-grid"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <motion.div
              className="feature-card"
              variants={staggerItemVariants}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: FIRM_EASE } }}
            >
              <div className="feature-icon">
                <FaBalanceScale />
              </div>
              <h3>Expert Representation</h3>
              <p>Experienced advocates ensuring justice in every legal matter.</p>
            </motion.div>

            <motion.div
              className="feature-card"
              variants={staggerItemVariants}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: FIRM_EASE } }}
            >
              <div className="feature-icon">
                <FaShieldAlt />
              </div>
              <h3>Ethical Practice</h3>
              <p>Transparent, honest, and client-centric legal services.</p>
            </motion.div>

            <motion.div
              className="feature-card"
              variants={staggerItemVariants}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: FIRM_EASE } }}
            >
              <div className="feature-icon">
                <FaHandsHelping />
              </div>
              <h3>Comprehensive Support</h3>
              <p>From advisory to litigation, we stand by you at every step.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Executive Consultation CTA */}
      <section className="consultation-cta-section">
        <motion.div
          className="consultation-cta-box"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <h2>Need Strategic Legal Counsel?</h2>
          <p>
            Whether you require property due diligence, corporate compliance, or courtroom
            representation, our team is ready to protect your interests with clarity and rigor.
          </p>
          <div className="hero-buttons">
            <motion.div whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link to="/contact" className="btn-primary">
                Book a Consultation
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <a href="tel:+917310505387" className="btn-secondary">
                Call +91 7310505387
              </a>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
