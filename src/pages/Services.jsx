import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/Services.css";
import {
  FIRM_EASE,
  VIEWPORT_CONFIG,
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "../components/MotionPrimitives";

export default function Services() {
  const navigate = useNavigate();

  const services = [
    {
      id: "1",
      title: "Litigation & Legal Representation",
      description: "Civil, Criminal, Family, Corporate & Commercial cases",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
      icon: "⚖️",
    },
    {
      id: "2",
      title: "Corporate & Business Law",
      description: "Company incorporation, compliance, contracts, arbitration",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
      icon: "🏢",
    },
    {
      id: "3",
      title: "Property & Real Estate Law",
      description: "Title search reports, property verification, registrations, disputes",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
      icon: "🏠",
    },
    {
      id: "4",
      title: "Documentation & Registrations",
      description: "Deeds, wills, contracts, trusts, certified copies from courts",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
      icon: "📄",
    },
    {
      id: "5",
      title: "Legal Advisory & Consultancy",
      description: "Property, corporate, compliance, dispute resolution",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80",
      icon: "💼",
    },
    {
      id: "6",
      title: "Notary Services & NOCs",
      description: "Notarization, attestations, NOCs, certifications",
      image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=800&q=80",
      icon: "✍️",
    },
  ];

  return (
    <section className="services-section">
      <div className="services-hero">
        <motion.div
          aria-hidden="true"
          initial={{ scale: 1.08, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: FIRM_EASE }}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1920&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 0,
          }}
        />
        <motion.h2
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          custom={0.05}
        >
          OUR SERVICES
        </motion.h2>
        <motion.p
          className="services-subtitle"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          custom={0.18}
        >
          Comprehensive Legal Solutions for Every Need
        </motion.p>
      </div>

      <motion.div
        className="service-grid"
        variants={staggerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
      >
        {services.map((service) => (
          <motion.div
            key={service.id}
            className="service-card"
            variants={staggerItemVariants}
            whileHover={{ y: -8, transition: { duration: 0.25, ease: FIRM_EASE } }}
          >
            <div className="service-image-wrapper">
              <img src={service.image} alt={service.title} className="service-image" />
              <div className="service-overlay"></div>
              <span className="service-icon">{service.icon}</span>
            </div>
            <div className="service-content">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <motion.button
                className="service-learn-more"
                onClick={() => navigate(`/services/${service.id}`)}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.97 }}
              >
                Learn More
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "0 2rem 5rem",
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #071936 0%, #143366 100%)",
            borderRadius: "16px",
            padding: "2.75rem 2.5rem",
            color: "#ffffff",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1.5rem",
            border: "1px solid rgba(212, 175, 55, 0.35)",
            boxShadow: "0 16px 40px rgba(7, 25, 54, 0.14)",
          }}
        >
          <div style={{ maxWidth: "600px" }}>
            <h3 style={{ color: "#ffd700", fontSize: "1.5rem", marginBottom: "0.5rem" }}>
              Need Tailored Legal Assistance?
            </h3>
            <p style={{ color: "rgba(255, 255, 255, 0.88)", margin: 0, lineHeight: 1.65 }}>
              Every engagement begins with a clear scope of work, transparent fee structure, and
              dedicated advocate assignment.
            </p>
          </div>
          <motion.button
            onClick={() => navigate("/contact")}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              background: "linear-gradient(135deg, #ffd700, #c19a5b)",
              color: "#071936",
              fontWeight: 700,
              padding: "0.95rem 2rem",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              fontSize: "0.98rem",
            }}
          >
            Schedule Consultation →
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
