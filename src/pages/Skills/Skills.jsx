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
  { name: "Swiper", logo: "https://cdn.simpleicons.org/swiper/0080FF" },
  { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "Socket.IO", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg" },
  { name: "MUI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg" },
  { name: "Postman", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
  { name: "Vercel", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
  { name: "PHP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  { name: "jQuery", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg" },
  { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg" },
  { name: "NPM", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg" },
  { name: "Apache", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apache/apache-original.svg" },
  { name: "SQLite", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg" },
  { name: "Linux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
  // { name: "Hosting", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apache/apache-original.svg" },
  { name: "Hostinger", logo: "https://cdn.simpleicons.org/hostinger/673DE6" },
  { name: "SEO", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },

];

const DARK_LOGO_SKILLS = new Set(["Express", "GitHub", "Socket.IO", "Vercel", "Next.js", "Router"]);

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

    const GAP = 12;
    const PAD = 6;
    let rafId = null;
    let lastWidth = 0;
    let lastHeight = 0;
    let bubbles = [];
    let lastTime = 0;

    const clampPos = (b, maxX, maxY) => {
      if (b.x < PAD) b.x = PAD;
      else if (b.x > maxX) b.x = maxX;
      if (b.y < PAD) b.y = PAD;
      else if (b.y > maxY) b.y = maxY;
    };

    const normalizeSpeed = (b, minSpd, maxSpd) => {
      const spd = Math.hypot(b.vx, b.vy);
      if (spd < 0.001) {
        const angle = Math.random() * Math.PI * 2;
        b.vx = Math.cos(angle) * minSpd;
        b.vy = Math.sin(angle) * minSpd;
      } else if (spd < minSpd) {
        const scale = minSpd / spd;
        b.vx *= scale;
        b.vy *= scale;
      } else if (spd > maxSpd) {
        const scale = maxSpd / spd;
        b.vx *= scale;
        b.vy *= scale;
      }
    };

    const initBubbles = () => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) return;
      if (Math.abs(width - lastWidth) < 2 && Math.abs(height - lastHeight) < 2) {
        return;
      }
      lastWidth = width;
      lastHeight = height;

      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }

      const circles = Array.from(stage.querySelectorAll(".skill-circle"));
      const placed = [];

      const isValidPlacement = (cx, cy, r) =>
        placed.every((p) => {
          const dx = cx - (p.x + p.r);
          const dy = cy - (p.y + p.r);
          const minDist = r + p.r + GAP;
          return dx * dx + dy * dy > minDist * minDist;
        });

      const baseSpeed = width < 500 ? 22 : 34;

      bubbles = circles.map((circle) => {
        const size = circle.offsetWidth || 56;
        const r = size / 2;
        const maxX = Math.max(PAD, width - size - PAD);
        const maxY = Math.max(PAD, height - size - PAD);

        let chosenX = null;
        let chosenY = null;

        for (let t = 0; t < 400; t++) {
          const x = PAD + Math.random() * Math.max(0, maxX - PAD);
          const y = PAD + Math.random() * Math.max(0, maxY - PAD);
          if (isValidPlacement(x + r, y + r, r)) {
            chosenX = x;
            chosenY = y;
            break;
          }
        }

        if (chosenX === null) {
          const step = Math.max(10, Math.floor((size + GAP) / 4));
          const candidates = [];
          for (let gx = PAD; gx <= maxX; gx += step) {
            for (let gy = PAD; gy <= maxY; gy += step) {
              candidates.push([gx, gy]);
            }
          }
          for (let i = candidates.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
          }
          for (const [gx, gy] of candidates) {
            if (isValidPlacement(gx + r, gy + r, r)) {
              chosenX = gx;
              chosenY = gy;
              break;
            }
          }
        }

        if (chosenX === null) {
          chosenX = PAD + Math.random() * Math.max(0, maxX - PAD);
          chosenY = PAD + Math.random() * Math.max(0, maxY - PAD);
        }

        const angle = Math.random() * Math.PI * 2;
        const speed = baseSpeed * (0.75 + Math.random() * 0.5);
        const bubble = {
          el: circle,
          x: chosenX,
          y: chosenY,
          r,
          size,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
        };
        placed.push(bubble);
        return bubble;
      });

      for (let iter = 0; iter < 40; iter++) {
        let moved = false;
        for (let i = 0; i < bubbles.length; i++) {
          const a = bubbles[i];
          const maxXa = Math.max(PAD, width - a.size - PAD);
          const maxYa = Math.max(PAD, height - a.size - PAD);
          for (let j = i + 1; j < bubbles.length; j++) {
            const b = bubbles[j];
            const maxXb = Math.max(PAD, width - b.size - PAD);
            const maxYb = Math.max(PAD, height - b.size - PAD);
            const dx = (b.x + b.r) - (a.x + a.r);
            const dy = (b.y + b.r) - (a.y + a.r);
            const minDist = a.r + b.r + GAP + 0.5;
            const distSq = dx * dx + dy * dy;
            if (distSq < minDist * minDist) {
              const dist = Math.sqrt(distSq);
              const nx = dist > 0.0001 ? dx / dist : 1;
              const ny = dist > 0.0001 ? dy / dist : 0;
              const push = (minDist - dist) * 0.5;
              a.x -= nx * push;
              a.y -= ny * push;
              b.x += nx * push;
              b.y += ny * push;
              clampPos(a, maxXa, maxYa);
              clampPos(b, maxXb, maxYb);
              moved = true;
            }
          }
        }
        if (!moved) break;
      }

      bubbles.forEach((b) => {
        b.el.style.left = `${b.x.toFixed(2)}px`;
        b.el.style.top = `${b.y.toFixed(2)}px`;
      });

      lastTime = performance.now();

      const stepFrame = (now) => {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        const curW = stage.clientWidth;
        const curH = stage.clientHeight;
        const minSpd = curW < 500 ? 18 : 26;
        const maxSpd = curW < 500 ? 36 : 52;

        for (let i = 0; i < bubbles.length; i++) {
          const b = bubbles[i];
          const maxX = Math.max(PAD, curW - b.size - PAD);
          const maxY = Math.max(PAD, curH - b.size - PAD);

          b.x += b.vx * dt;
          b.y += b.vy * dt;

          if (b.x < PAD) {
            b.x = PAD;
            b.vx = Math.abs(b.vx);
          } else if (b.x > maxX) {
            b.x = maxX;
            b.vx = -Math.abs(b.vx);
          }

          if (b.y < PAD) {
            b.y = PAD;
            b.vy = Math.abs(b.vy);
          } else if (b.y > maxY) {
            b.y = maxY;
            b.vy = -Math.abs(b.vy);
          }
        }

        for (let pass = 0; pass < 2; pass++) {
          for (let i = 0; i < bubbles.length; i++) {
            const a = bubbles[i];
            const maxXa = Math.max(PAD, curW - a.size - PAD);
            const maxYa = Math.max(PAD, curH - a.size - PAD);

            for (let j = i + 1; j < bubbles.length; j++) {
              const b = bubbles[j];
              const maxXb = Math.max(PAD, curW - b.size - PAD);
              const maxYb = Math.max(PAD, curH - b.size - PAD);

              const dx = (b.x + b.r) - (a.x + a.r);
              const dy = (b.y + b.r) - (a.y + a.r);
              const minDist = a.r + b.r + GAP;
              const distSq = dx * dx + dy * dy;

              if (distSq < minDist * minDist) {
                const dist = Math.sqrt(distSq);
                const nx = dist > 0.0001 ? dx / dist : 1;
                const ny = dist > 0.0001 ? dy / dist : 0;
                const overlap = minDist - dist;
                const push = overlap * 0.5;

                a.x -= nx * push;
                a.y -= ny * push;
                b.x += nx * push;
                b.y += ny * push;

                clampPos(a, maxXa, maxYa);
                clampPos(b, maxXb, maxYb);

                if (pass === 0) {
                  const rvx = b.vx - a.vx;
                  const rvy = b.vy - a.vy;
                  const velAlongNormal = rvx * nx + rvy * ny;
                  if (velAlongNormal < 0) {
                    a.vx += velAlongNormal * nx;
                    a.vy += velAlongNormal * ny;
                    b.vx -= velAlongNormal * nx;
                    b.vy -= velAlongNormal * ny;
                    normalizeSpeed(a, minSpd, maxSpd);
                    normalizeSpeed(b, minSpd, maxSpd);
                  }
                }
              }
            }
          }
        }

        for (let i = 0; i < bubbles.length; i++) {
          const b = bubbles[i];
          b.el.style.left = `${b.x.toFixed(2)}px`;
          b.el.style.top = `${b.y.toFixed(2)}px`;
        }

        rafId = requestAnimationFrame(stepFrame);
      };

      rafId = requestAnimationFrame(stepFrame);
    };

    initBubbles();

    const observer = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(() => initBubbles())
      : null;
    if (observer) {
      observer.observe(stage);
    }

    return () => {
      if (observer) observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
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
            <motion.img src={s.logo} alt={s.name} width={50} height={50} loading="lazy" decoding="async" className={DARK_LOGO_SKILLS.has(s.name) ? "skills-inline-style-003 skill-logo-badge" : "skills-inline-style-003"} whileHover={{ filter: "drop-shadow(0 0 12px rgba(0,255,255,0.9)) brightness(1.6)", rotate: [0, 6, -6, 0], transition: { duration: 0.5 } }} />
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
