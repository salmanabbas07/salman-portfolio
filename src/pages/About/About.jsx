import React from "react";
import { motion } from "framer-motion";
import { FaUniversity, FaSchool, FaGraduationCap } from "react-icons/fa";
import "./About.css";

const AboutMe = () => {
  return (
    <div className="about-inline-style-001">
      {/* --- About Me + Education Section --- */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }} className="about-inline-style-002">
        {/* --- Header --- */}
        <h2 className="about-inline-style-003">About Me</h2>

        {/* --- Description --- */}
        <p className="about-inline-style-004">
          Hi, I'm <strong>SALMAN ABBAS</strong> — a passionate <strong>Full Stack Web Developer</strong> who enjoys turning ideas into responsive, interactive, and user-friendly web applications.
        </p>
        <p className="about-inline-style-005">
         Trained at <strong>Oxford Software Institute</strong>, I work with modern technologies including <strong>React.js, JavaScript, Node.js, Express.js, MongoDB, and MySQL</strong>. I enjoy developing complete web solutions, from building engaging frontend interfaces to creating backend APIs and managing databases.</p>
        <p className="about-inline-style-004">
          Beyond development, I explore <strong>UI design, Framer Motion, animations, SEO, website optimization, and deployment workflows</strong>. I also have practical knowledge of <strong>Git, GitHub, Hostinger hosting, domain management, Vercel, and CI/CD</strong>.
        </p>

        <p className="about-inline-style-004">
          My goal is to continuously improve my development skills, collaborate with experienced developers, and build <strong>scalable, high-performance web applications</strong> that solve real-world problems. I'm currently looking for <strong>internship and entry-level Full Stack Developer opportunities</strong> where I can contribute, learn, and grow as a developer.
        </p>

        {/* --- Education Section --- */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }} className="about-inline-style-006">
          <h3 className="about-inline-style-007">Education</h3>
          <div className="about-inline-style-008">
            {/* --- Education Card 1 --- */}
            <motion.div whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(0,255,200,0.15)" }} transition={{ duration: 0.3 }} className="about-inline-style-009">
              <FaUniversity size={40} color="var(--accent)" />
              <div>
                <h4 className="about-inline-style-010">Bachelor of Arts (BA)</h4>
                <p className="about-inline-style-011"><strong>IGNOU (Indira Gandhi National Open University)</strong> — New Delhi</p>
                <p className="about-inline-style-012">2nd Year (Pursuing)</p>
                <p className="about-inline-style-012">2025 – 2028</p>
              </div>
            </motion.div>

            {/* --- Education Card 2 --- */}
            <motion.div whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(0,255,200,0.15)" }} transition={{ duration: 0.3 }} className="about-inline-style-009">
              <FaGraduationCap size={38} color="var(--accent)" />
              <div>
                <h4 className="about-inline-style-010">Higher Secondary Education (12th Grade)</h4>
                <p className="about-inline-style-011"><strong>GOVT BOYS SR SEC SCHOOL DEOLI</strong> — Sangam Vihar, New Delhi</p>
                <p className="about-inline-style-012">CBSE Board</p>
                <p className="about-inline-style-012">Completed in 2023</p>
              </div>
            </motion.div>

            {/* --- Education Card 3 --- */}
            <motion.div whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(0,255,200,0.15)" }} transition={{ duration: 0.3 }} className="about-inline-style-009">
              <FaSchool size={36} color="var(--accent)" />
              <div>
                <h4 className="about-inline-style-010">Secondary Education (10th Grade)</h4>
                <p className="about-inline-style-011"><strong>Jagriti Public School</strong> — New Delhi</p>
                <p className="about-inline-style-012">CBSE Board</p>
                <p className="about-inline-style-012">Completed in 2020</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutMe;
