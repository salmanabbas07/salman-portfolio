import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./Skills.css";

const SKILLS = [
  { name: "Vite", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vite/vite-original.svg" },
  { name: "Tailwind", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Node JS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Redux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
  { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "VS Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  { name: "Express", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  { name: "Bootstrap", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Router", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/reactrouter/reactrouter-original.svg" },
  { name: "Swiper", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swiper/swiper-original.svg" },
  { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "Socket.IO", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg" },
  { name: "MUI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg" },
  { name: "Postman", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
  { name: "Vercel", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },

];

const ROWS = [
  [
    {
      title: "Frontend Development",
      items: [
        "HTML5 & CSS3",
        "JavaScript (ES6+)",
        "TypeScript",
        "React.js & Next.js (Basic)",
        "Redux Toolkit",
        "Tailwind CSS & Bootstrap",
        "Material UI (MUI)",
        "Framer Motion",]
    },


    {
      title: "Backend Development",
      items: [
        "Node.js & Express.js",
        "RESTful API Development",
        "Authentication (JWT & OAuth)",
        "Real-Time with Socket.IO",
        "API Optimization & Caching",
        "Middleware & Error Handling",]
    },

    {
      title: "Databases & Storage",
      items: [
        "MongoDB & Mongoose ODM",
        "SQL / MySQL (Basics)",
        "Database Schema Modeling",
        "Query Optimization & Indexing",
        "Aggregation Pipelines",]
    },
  ],
  [
    {
      title: "DevOps & Tools",
      items: ["Git (Version Control)",
        "GitHub (Collaboration & PRs)",
        "Postman (API Testing)",
        "Vite (Build Tool)",
        "Vercel & Netlify Deployment",],
    },

    {
      title: "IDE & Platforms",
      items: ["VS Code",
        "Antigravity IDE",
        "Chrome DevTools",
        "npm / pnpm / yarn",],
    },

    {
      title: "Core Concepts",
      items: [
        "React Hooks & State Architecture",
        "Component Lifecycle & Memoization",
        "Asynchronous JS & Event Loop",
        "MVC Architecture Pattern",
        "Web Performance & Lazy Loading",
        "Responsive & Mobile-First Design",
      ],
    },


    {
      title: "Soft Skills & Work Ethics",
      items: [
        "Problem Solving & Analytical Thinking",
        "Team Collaboration & Code Reviews",
        "Effective Communication",
        "Fast Learner & Adaptability",
        "Clean Code & DRY Principles",
      ],
    },


    
  ],
];

export default function Skills() {
  const stageRef = useRef();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let animations = [];
    let lastWidth = 0;
    let lastHeight = 0;

    const layoutOrbs = () => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      if (Math.abs(rect.width - lastWidth) < 2 && Math.abs(rect.height - lastHeight) < 2) {
        return;
      }
      lastWidth = rect.width;
      lastHeight = rect.height;

      animations.forEach((anim) => anim.cancel());
      animations = [];

      const circles = Array.from(stage.querySelectorAll(".skill-circle"));
      const pad = 8;
      const gap = rect.width < 500 ? 6 : rect.width < 768 ? 14 : 32;
      const placed = [];

      const isOverlapping = (x, y, size) =>
        placed.some((p) => {
          const dx = p.x - x;
          const dy = p.y - y;
          return Math.sqrt(dx * dx + dy * dy) < p.size / 2 + size / 2 + gap;
        });

      circles.forEach((circle) => {
        const size = circle.offsetWidth || 68;
        const maxX = Math.max(pad, rect.width - size - pad);
        const maxY = Math.max(pad, rect.height - size - pad);
        let x = pad;
        let y = pad;
        let tries = 0;
        do {
          x = pad + Math.random() * Math.max(0, maxX - pad);
          y = pad + Math.random() * Math.max(0, maxY - pad);
          tries++;
        } while (isOverlapping(x, y, size) && tries < 150);

        placed.push({ x, y, size });
        circle.style.left = `${x}px`;
        circle.style.top = `${y}px`;

        const driftRange = rect.width < 500 ? 18 : 40;
        const rawDx = (Math.random() - 0.5) * 2 * driftRange;
        const rawDy = (Math.random() - 0.5) * 2 * driftRange;
        const dx = Math.max(pad - x, Math.min(maxX - x, rawDx));
        const dy = Math.max(pad - y, Math.min(maxY - y, rawDy));

        const anim = circle.animate(
          [{ transform: "translate(0, 0)" }, { transform: `translate(${dx}px, ${dy}px)` }],
          {
            duration: 5000 + Math.random() * 2000,
            direction: "alternate",
            iterations: Infinity,
            easing: "ease-in-out",
          }
        );
        animations.push(anim);
      });
    };

    layoutOrbs();

    const observer = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(() => layoutOrbs())
      : null;
    if (observer) {
      observer.observe(stage);
    }

    return () => {
      if (observer) observer.disconnect();
      animations.forEach((anim) => anim.cancel());
    };
  }, []);

  return (
    <section className="skills-container" id="skills">
      {/* Header */}
      <motion.div
        className="skills-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-5xl text-cyan-400 font-semibold mb-3">My Skills</h2>
        <div className="w-28 h-[2px] bg-cyan-400 mx-auto mb-6"></div>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          ✨ Technical expertise blended with creativity — explore my core competencies below.
        </p>
      </motion.div>

      {/* Floating Orbs with page-load + hover highlight animation */}
      <motion.div className="skills-stage relative mx-auto mb-20 skills-inline-style-001" ref={stageRef} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: "easeOut" }}>
        {SKILLS.map((s, i) => (
          <motion.div key={s.name} className="skill-circle skills-inline-style-002" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08, duration: 0.6, ease: "easeOut" }} whileHover={{ scale: 1.3, boxShadow: "0 0 35px 10px rgba(0,255,255,0.6)", background: "rgba(0,255,255,0.12)" }}>
            <motion.img src={s.logo} alt={s.name} width={50} height={50} loading="lazy" decoding="async" className="skills-inline-style-003" whileHover={{ filter: "drop-shadow(0 0 12px rgba(0,255,255,0.9)) brightness(1.6)", rotate: [0, 6, -6, 0], transition: { duration: 0.5 } }} />
            <span className="skills-inline-style-004">{s.name}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Skills Table (Text Section) */}
      <div className="skills-table">
        {ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="skills-row">
            {row.map((col, colIndex) => (
              <motion.div
                key={col.title}
                className="skill-box"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                transition={{
                  duration: 0.6,
                  delay: (rowIndex + colIndex) * 0.1,
                }}
              >
                <h3>{col.title}</h3>
                <ul>
                  {col.items.map((item, i) => (
                    <motion.li key={i} whileHover={{ x: 6, color: "#00ffc8" }}>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
