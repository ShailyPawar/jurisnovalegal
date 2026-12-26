import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/Contact.css";
import {
  FIRM_EASE,
  VIEWPORT_CONFIG,
  fadeUpVariants,
  slideInLeftVariants,
  slideInRightVariants,
} from "../components/MotionPrimitives";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    practiceArea: "Litigation & Legal Representation",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      practiceArea: "Litigation & Legal Representation",
      message: "",
    });
  };

  return (
    <div className="contact">
      <section className="contact-hero">
        <motion.div
          aria-hidden="true"
          initial={{ scale: 1.08, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: FIRM_EASE }}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1920&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 0,
          }}
        />
        <div className="hero-background"></div>
        <div className="hero-content">
          <motion.h1
            className="hero-title"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.05}
          >
            CONTACT US
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.18}
          >
            Let&apos;s discuss your legal needs
          </motion.p>
        </div>
      </section>

      <div className="contact-content">
        <div className="contact-wrapper">
          {/* Contact Information Section */}
          <motion.div
            className="contact-page-info"
            variants={slideInLeftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <h2>Get In Touch</h2>
            <p className="info-subtitle">We&apos;re here to help with all your legal requirements</p>

            <div className="contact-page-details">
              <motion.div
                className="contact-page-item"
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
              >
                <div className="contact-page-icon email-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="contact-page-text">
                  <h4>Email</h4>
                  <p>info@jurisnovalegal.com</p>
                </div>
              </motion.div>

              <motion.div
                className="contact-page-item"
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
              >
                <div className="contact-page-icon phone-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="contact-page-text">
                  <h4>Phone</h4>
                  <p>+91 7310505387</p>
                </div>
              </motion.div>

              <motion.div
                className="contact-page-item"
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
              >
                <div className="contact-page-icon location-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="contact-page-text">
                  <h4>Office Address</h4>
                  <p>Near Civil Court, Society Road, Laksar – 247663, Uttarakhand</p>
                </div>
              </motion.div>

              <motion.div
                className="contact-page-item"
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
              >
                <div className="contact-page-icon email-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="contact-page-text">
                  <h4>Consultation Hours</h4>
                  <p>Mon – Sat: 10:00 AM – 6:30 PM IST (In-Person &amp; Virtual)</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Inquiry Form Section */}
          <motion.div
            className="contact-page-form-section"
            variants={slideInRightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <h2>Send Us a Message</h2>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: FIRM_EASE }}
                  style={{
                    padding: "2rem",
                    borderRadius: "12px",
                    background: "rgba(10, 36, 99, 0.05)",
                    border: "1px solid rgba(212, 175, 55, 0.5)",
                    textAlign: "center",
                    marginTop: "1rem",
                  }}
                >
                  <h3 style={{ color: "#0a2463", marginBottom: "0.5rem" }}>
                    Inquiry Received
                  </h3>
                  <p style={{ color: "#4a5568", marginBottom: "1.25rem" }}>
                    Thank you for reaching out to Jurisnova Legal. Our legal team will review your
                    message and respond shortly.
                  </p>
                  <motion.button
                    type="button"
                    className="contact-page-submit-btn"
                    onClick={() => setSubmitted(false)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Send Another Inquiry</span>
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="contact-page-form-container"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="contact-page-input-group">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="contact-page-input-group">
                    <input
                      type="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="contact-page-input-group">
                    <input
                      type="tel"
                      placeholder="Your Contact Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div className="contact-page-input-group">
                    <select
                      value={formData.practiceArea}
                      onChange={(e) => setFormData({ ...formData, practiceArea: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "0.95rem 1.1rem",
                        borderRadius: "10px",
                        border: "1px solid #cbd5e1",
                        fontSize: "0.98rem",
                        color: "#1e293b",
                        backgroundColor: "#ffffff",
                        fontFamily: "inherit",
                      }}
                    >
                      <option value="Litigation & Legal Representation">
                        Litigation &amp; Legal Representation
                      </option>
                      <option value="Corporate & Business Law">Corporate &amp; Business Law</option>
                      <option value="Property & Real Estate Law">
                        Property &amp; Real Estate Law
                      </option>
                      <option value="Documentation & Registrations">
                        Documentation &amp; Registrations
                      </option>
                      <option value="Legal Advisory & Consultancy">
                        Legal Advisory &amp; Consultancy
                      </option>
                      <option value="Notary Services & NOCs">Notary Services &amp; NOCs</option>
                    </select>
                  </div>
                  <div className="contact-page-input-group">
                    <textarea
                      placeholder="Briefly describe your legal matter or inquiry"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    ></textarea>
                  </div>
                  <motion.button
                    type="submit"
                    className="contact-page-submit-btn"
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Send Message</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22,2 15,22 11,13 2,9 22,2" />
                    </svg>
                  </motion.button>
                  <p style={{ fontSize: "0.82rem", color: "#64748b", marginTop: "0.75rem", marginBottom: 0 }}>
                    All inquiries are treated with strict professional confidentiality.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
