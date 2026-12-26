import React from "react";
import { motion } from "framer-motion";
import "../styles/About.css";
import {
  FIRM_EASE,
  VIEWPORT_CONFIG,
  fadeUpVariants,
  slideInLeftVariants,
  slideInRightVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "../components/MotionPrimitives";

const CORE_VALUES = [
  {
    num: "01",
    title: "Integrity",
    desc: "Unwavering commitment to honesty, fairness, and ethical conduct in all our professional dealings.",
  },
  {
    num: "02",
    title: "Excellence",
    desc: "Continuous pursuit of the highest standards in legal knowledge, service delivery, and client outcomes.",
  },
  {
    num: "03",
    title: "Transparency",
    desc: "Clear, honest communication about fees, processes, timelines, and progress at every stage.",
  },
  {
    num: "04",
    title: "Client Focus",
    desc: "Deep understanding of client needs with personalized attention and dedicated support throughout.",
  },
  {
    num: "05",
    title: "Innovation",
    desc: "Embracing modern approaches and technology to deliver efficient, effective legal solutions.",
  },
  {
    num: "06",
    title: "Accountability",
    desc: "Taking full responsibility for our work and commitments, ensuring reliable and timely delivery.",
  },
];

const PRACTICE_PILLARS = [
  {
    title: "Property & Real Estate",
    desc: "Complete property verification, title search reports, documentation, and dispute resolution services across India.",
  },
  {
    title: "Litigation & Representation",
    desc: "Expert representation in civil, criminal, and family matters across all levels of courts with experienced advocates.",
  },
  {
    title: "Corporate & Business Law",
    desc: "Company formation, compliance management, contract drafting, and comprehensive corporate legal advisory services.",
  },
  {
    title: "Legal Documentation",
    desc: "Professional drafting, review, registration, and notarization of all legal documents with precision and care.",
  },
];

const CLIENT_SECTORS = [
  {
    title: "Individuals & Families",
    desc: "Dedicated counsel for property titles, wills, succession, family settlements, and civil or criminal defense.",
  },
  {
    title: "Startups & MSMEs",
    desc: "Entity incorporation, founder & vendor agreements, regulatory filings, and commercial dispute prevention.",
  },
  {
    title: "Corporate Enterprises",
    desc: "Governance advisory, M&A documentation, arbitration, and compliance across MCA, SEBI, and FEMA norms.",
  },
  {
    title: "Real Estate & NRIs",
    desc: "End-to-end land due diligence, RERA compliance, Power of Attorney attestation, and remote property protection.",
  },
];

export default function About() {
  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <motion.div
          aria-hidden="true"
          initial={{ scale: 1.08, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: FIRM_EASE }}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 0,
          }}
        />
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <motion.h1
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.05}
          >
            About Jurisnova Legal Pvt. Ltd.
          </motion.h1>
          <motion.p
            className="about-lead"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.18}
          >
            Delivering end-to-end legal solutions with professionalism, accuracy and integrity.
            Headquartered in Uttarakhand, we serve clients across India.
          </motion.p>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="about-intro-section">
        <div className="about-container">
          <motion.div
            className="about-intro-content"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <h2>Who We Are</h2>
            <p>
              Jurisnova Legal Pvt. Ltd. is a full-service legal firm committed to providing
              comprehensive legal solutions to individuals, businesses, and institutions across
              India. With a strong foundation built on integrity, expertise, and client
              satisfaction, we have established ourselves as a trusted partner in the legal
              landscape.
            </p>
            <p>
              Our team comprises seasoned legal professionals with deep expertise across various
              practice areas. From property verification to complex corporate litigation, we tailor
              our services to meet the unique needs of each client, ensuring the highest standards
              of professional service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mission-vision-section">
        <div className="about-container">
          <div className="mv-grid">
            <motion.div
              className="mv-card mission-card"
              variants={slideInLeftVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: FIRM_EASE } }}
            >
              <div className="mv-icon-wrapper">
                <div className="mv-icon">🎯</div>
              </div>
              <h3>Our Mission</h3>
              <p>
                To provide comprehensive, ethical, and client-centric legal services that empower
                individuals and organizations to navigate complex legal challenges with confidence
                and clarity.
              </p>
            </motion.div>

            <motion.div
              className="mv-card vision-card"
              variants={slideInRightVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: FIRM_EASE } }}
            >
              <div className="mv-icon-wrapper">
                <div className="mv-icon">🔭</div>
              </div>
              <h3>Our Vision</h3>
              <p>
                To become the premier pan-India legal services network, recognized for excellence,
                integrity, and innovative solutions that set new standards in the legal profession.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="values-section">
        <div className="about-container">
          <motion.div
            className="section-title"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <h2>Our Core Values</h2>
            <p>The principles that guide every decision we make and every client we serve</p>
          </motion.div>

          <motion.div
            className="values-grid"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            {CORE_VALUES.map((val) => (
              <motion.div
                key={val.num}
                className="value-card"
                variants={staggerItemVariants}
                whileHover={{ y: -4, transition: { duration: 0.25, ease: FIRM_EASE } }}
              >
                <div className="value-number">{val.num}</div>
                <div className="value-content">
                  <h4>{val.title}</h4>
                  <p>{val.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="what-we-do-section">
        <div className="about-container">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <h2>What We Do</h2>
            <p className="section-subtitle">
              Comprehensive legal services designed to address the diverse needs of our clients
            </p>
          </motion.div>

          <motion.div
            className="services-showcase"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            {PRACTICE_PILLARS.map((item) => (
              <motion.div
                key={item.title}
                className="service-item"
                variants={staggerItemVariants}
                whileHover={{ y: -5, transition: { duration: 0.25, ease: FIRM_EASE } }}
              >
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who We Serve Section */}
      <section className="about-intro-section" style={{ background: "#f8fafc" }}>
        <div className="about-container">
          <motion.div
            className="section-title"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <h2>Who We Serve &amp; Jurisdictions</h2>
            <p>
              Representing clients before District Courts, High Courts, Tribunals, and Sub-Registrar
              offices across Uttarakhand and pan-India
            </p>
          </motion.div>

          <motion.div
            className="services-showcase"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            {CLIENT_SECTORS.map((sector) => (
              <motion.div
                key={sector.title}
                className="service-item"
                variants={staggerItemVariants}
                whileHover={{ y: -5, transition: { duration: 0.25, ease: FIRM_EASE } }}
              >
                <h4>{sector.title}</h4>
                <p>{sector.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
