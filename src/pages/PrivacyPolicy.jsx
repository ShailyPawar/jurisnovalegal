import { motion } from "framer-motion";
import "../styles/PrivacyPolicy.css";
import {
  VIEWPORT_CONFIG,
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "../components/MotionPrimitives";

function PrivacyPolicy() {
  return (
    <div className="privacy-policy-container">
      <div className="privacy-policy-hero">
        <motion.h1
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          custom={0.05}
        >
          Privacy Policy
        </motion.h1>
      </div>

      <motion.div
        className="privacy-policy-content"
        variants={staggerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
      >
        <motion.section variants={staggerItemVariants}>
          <h2>1. Introduction</h2>
          <p>
            Welcome to JurisNova Legal Private Limited (“Company,” “we,” “us,” or “our”). We
            respect your privacy and are committed to protecting the personal information you share
            with us. This Privacy Policy outlines how we collect, use, and safeguard your data when
            you access our website{" "}
            <a href="https://www.jurisnovalegal.com">www.jurisnovalegal.com</a> (“Website”) or
            communicate with us through any online or offline channel.
          </p>
        </motion.section>

        <motion.section variants={staggerItemVariants}>
          <h2>2. Information We Collect</h2>
          <p>
            We do not automatically collect any personally identifiable information. However, when
            you voluntarily contact us through forms, emails, or phone calls, we may collect your
            name, email address, phone number, and any other information you choose to provide.
          </p>
          <p>
            Additionally, our Website may use essential cookies or analytics tools to ensure proper
            functionality, improve performance, and maintain security. These do not track users for
            advertising or profiling purposes.
          </p>
        </motion.section>

        <motion.section variants={staggerItemVariants}>
          <h2>3. Use of Information</h2>
          <p>The information collected is used strictly for:</p>
          <ul>
            <li>Responding to your queries and service requests</li>
            <li>Providing relevant information about our legal services</li>
            <li>Enhancing communication and Website performance</li>
          </ul>
          <p>We do not sell, rent, or disclose personal information to third parties.</p>
        </motion.section>

        <motion.section variants={staggerItemVariants}>
          <h2>4. Data Security</h2>
          <p>
            We take reasonable administrative and technical measures to protect your data from
            unauthorized access, misuse, or disclosure. However, as online transmission cannot be
            guaranteed entirely secure, we do not promise absolute protection.
          </p>
        </motion.section>

        <motion.section variants={staggerItemVariants}>
          <h2>5. Updates to this Policy</h2>
          <p>
            This Privacy Policy may be revised periodically. The latest version will always be
            available on this page.
          </p>
        </motion.section>

        <motion.section variants={staggerItemVariants}>
          <h2>6. Contact Us</h2>
          <p>
            For any privacy-related queries, please contact us at{" "}
            <a href="mailto:info@jurisnovalegal.com">info@jurisnovalegal.com</a>
          </p>
        </motion.section>
      </motion.div>
    </div>
  );
}

export default PrivacyPolicy;
