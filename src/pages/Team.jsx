import { motion } from "framer-motion";
import "../styles/Team.css";
import team1 from "../assets/team1.jpg";
import team2 from "../assets/team2.jpg";
import {
  FIRM_EASE,
  VIEWPORT_CONFIG,
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "../components/MotionPrimitives";

export default function Team() {
  const members = [
    {
      name: "Komal Choudhary",
      role: "Founder and Managing Director",
      desc: "Provides overall strategic direction and governance of Jurisnova Legal.",
      img: team1,
      expertise: ["Strategic Planning", "Legal Governance", "Business Development"],
    },
    {
      name: "Sachin Kumar Aggarwal",
      role: "Director",
      desc: "Specializes in registrations, compliance, and financial legal services.",
      img: team2,
      expertise: ["Compliance Management", "Financial Law", "Corporate Registrations"],
    },
  ];

  return (
    <div className="team-page">
      {/* Hero Section */}
      <section className="team-hero">
        <motion.div
          aria-hidden="true"
          initial={{ scale: 1.08, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: FIRM_EASE }}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 0,
          }}
        />
        <div className="team-hero-overlay"></div>
        <div className="team-hero-content">
          <motion.h1
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.05}
          >
            LEADERSHIP TEAM
          </motion.h1>
          <motion.p
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.18}
          >
            Meet the professionals driving excellence at Jurisnova Legal
          </motion.p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="team-section">
        <div className="team-container">
          <motion.div
            className="team-intro"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <h2>Our Leaders</h2>
            <p>
              Our leadership team brings together decades of combined experience in legal services,
              corporate governance, and client relations. Their vision and dedication drive our
              commitment to excellence.
            </p>
          </motion.div>

          <motion.div
            className="team-grid"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            {members.map((member, i) => (
              <motion.div
                key={i}
                className="team-member-card"
                variants={staggerItemVariants}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: FIRM_EASE } }}
              >
                <div className="member-image-wrapper">
                  <img src={member.img} alt={member.name} className="member-image" />
                  <div className="image-overlay"></div>
                </div>

                <div className="member-content">
                  <div className="member-header">
                    <h3>{member.name}</h3>
                    <span className="member-role">{member.role}</span>
                  </div>

                  <p className="member-desc">{member.desc}</p>

                  <div className="member-expertise">
                    <h4>Areas of Expertise</h4>
                    <ul>
                      {member.expertise.map((skill, index) => (
                        <li key={index}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
