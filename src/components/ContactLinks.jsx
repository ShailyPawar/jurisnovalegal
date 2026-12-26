import React from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { MdAddCall } from "react-icons/md";
import "../styles/ContactLinks.css";
import { FIRM_EASE } from "./MotionPrimitives";

const ContactLinks = () => {
  return (
    <motion.div
      className="contact-icons"
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.6, ease: FIRM_EASE }}
    >
      {/* WhatsApp Link */}
      <motion.a
        href="https://wa.me/917310505387"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        className="icon-animate whatsapp-icon"
        whileHover={{ scale: 1.12, y: -3 }}
        whileTap={{ scale: 0.94 }}
        transition={{ duration: 0.2 }}
      >
        <FaWhatsapp />
        <span className="tooltip">Chat on WhatsApp</span>
      </motion.a>

      {/* Call Link */}
      <motion.a
        href="tel:+917310505387"
        title="Call Now"
        className="icon-animate call-icon"
        whileHover={{ scale: 1.12, y: -3 }}
        whileTap={{ scale: 0.94 }}
        transition={{ duration: 0.2 }}
      >
        <MdAddCall />
        <span className="tooltip">Call Now</span>
      </motion.a>
    </motion.div>
  );
};

export default ContactLinks;
