import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import ImageWithSkeleton from '../../components/Skeleton/ImageWithSkeleton'
import './Projects.css'

const PROJECTS = [

  {
    title: '🏗️ Williams Constructions Website',
    desc: 'A modern construction company website showcasing building services, completed projects, company information, and appointment booking functionality.',
    ss: '/project/const_img.webp',
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'PHP', 'PHPMailer'],
    live: 'https://williamsconstruction.si/',
    code: 'https://github.com/salmanabbas07/Williams_Constructions'
  },


  {
    title: '🧹 Williams Cleaning Website',
    desc: 'A responsive cleaning business website featuring housekeeping services, cleaning solutions, appointment requests, and contact forms.',
    ss: '/project/clean_img.webp',
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'PHP', 'PHPMailer'],
    live: 'https://www.williamscleaning.si/',
    code: 'https://github.com/salmanabbas07/Williams_Cleaning'
  },
  {
    title: '🩺 Healthcare Website',
    desc: 'Modern responsive healthcare website built with HTML, CSS, Bootstrap, JavaScript, and React for seamless patient experience.',
    ss: '/project/healthcare_img.webp',
    width: 1280,
    height: 714,
    tech: ['Bootstrap', 'React', "CSS"],
    live: 'https://healthcare-frontend-website.vercel.app/',
    code: 'https://github.com/salmanabbas07/Healthcare_Frontend_website'
  },

    {
    title: '🛒 ElectraX',
    desc: 'A full-stack MERN e-commerce platform built to simulate a real-world online shopping experience, featuring dynamic product listings, search filters, and responsive design.',
    ss: '/project/ElectraX_img.webp',
    width: 1280,
    height: 714,
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    live: 'https://electra-x-three.vercel.app/',
    code: 'https://github.com/salmanabbas07/ElectraX'
  },


  {
    title: '💬 Real-Time Chat App',
    desc: 'A full-stack real-time messaging application built with Socket.IO. Features include instant messaging, live typing indicators, global chat rooms, and persistent message history using SQLite.',
    ss: '/project/chat_img.webp',
    width: 1280,
    height: 714,
    tech: ['React.js', 'Node.js', 'Express.js', 'Socket.IO', 'SQLite'],
    live: 'https://react-socketio-chat.vercel.app/',
    code: 'https://github.com/salmanabbas07/react-socketio-chat'
  },

    {
    title: '💼 Portfolio Website',
    desc: 'A modern and responsive portfolio built with React and Framer Motion, showcasing projects, skills, and achievements with smooth animations and interactive UI.',
    ss: '/project/portfolio.webp',
    width: 1280,
    height: 720,
    tech: ['React', 'Framer Motion', 'Tailwind CSS'],
    live: 'https://salman-portfolio-three.vercel.app/',
    code: 'https://github.com/salmanabbas07/salman-portfolio'
  },


  {
    title: '📝 Contact Management System',
    desc: 'Interactive TODO web application built with HTML, CSS, and JavaScript featuring user-friendly interface and responsive design.',
    ss: '/project/one.webp',
    width: 1280,
    height: 600,
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://contact-management-system-iota-tawny.vercel.app/',
    code: 'https://github.com/salmanabbas07/contact-management-system'
  },
  {
    title: '📇 Info Card Generator',
    desc: 'Interactive address card maker with modern design, copy-to-clipboard, download PDF, and responsive preview using Javascript.',
    ss: '/project/maker-card.webp',
    width: 996,
    height: 560,
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://card-maker-inky.vercel.app/',
    code: 'https://github.com/salmanabbas07/card-maker'
  },


  {
    title: '🧮 Calculator',
    desc: 'A simple and responsive calculator built with HTML, JavaScript, and Custom CSS. It performs basic arithmetic operations with a clean interface and smooth user experience.',
    ss: '/project/calcc.webp',
    width: 1280,
    height: 720,
    tech: ['HTML', 'JavaScript', 'Custom CSS'],
    live: 'https://calculator-kappa-ten-51.vercel.app/',
    code: 'https://github.com/salmanabbas07/Calculator'
  },








]

export default function Projects() {
  return (
    <motion.section className="container" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} id="projects">
      <div className="card projects-inline-style-001">
        <motion.h2 className="text-4xl font-semibold text-cyan-400 mb-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          🚀 Projects
        </motion.h2>
        <p className="text-gray-400 mb-10">A collection of my major works and projects.</p>
        <div className="projects-grid projects-inline-style-002">
          {PROJECTS.map((p, idx) => (
            <motion.div key={p.title} className="project-card projects-inline-style-003" initial={{ opacity: 0, y: 20, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.4, delay: idx * 0.15 }} whileHover={{ scale: 1.03 }} viewport={{ once: true }}>

              <motion.div className="ss projects-inline-style-004" whileHover={{ scale: 1.05 }}>
                {/* <img src={p.ss} alt={p.title} width={p.width} height={p.height} loading="lazy" decoding="async" className="projects-inline-style-005" /> */}

                <ImageWithSkeleton
                  src={p.ss}
                  alt={p.title}
                  width={p.width}
                  height={p.height}
                  loading="lazy"
                  decoding="async"
                  wrapperClassName="projects-skeleton-wrap"
                  className="projects-inline-style-005"
                />

              </motion.div>
              
              <div className="projects-inline-style-006">
                <h3 className="projects-inline-style-007">{p.title}</h3>
                <p className="projects-inline-style-008">{p.desc}</p>
                <div className="projects-inline-style-009">
                  {p.tech.map((t) => (
                    <span key={t} className="projects-inline-style-010">{t}</span>
                  ))}
                </div>
                <div className="projects-inline-style-011">
                  <motion.a href={p.code} target="_blank" rel="noreferrer" className="btn projects-inline-style-012" whileHover={{ scale: 1.08 }}>
                    <Github size={14} /> Code
                  </motion.a>
                  <motion.a href={p.live} target="_blank" rel="noreferrer" className="btn projects-inline-style-013" whileHover={{ scale: 1.08 }}>
                    <ExternalLink size={14} /> Live
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
