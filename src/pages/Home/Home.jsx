// Old: import React from 'react'
// Added: Hooks and Skeleton.css for profile photo loading skeleton
import React, { useEffect, useRef, useState } from 'react'
import '../../components/Skeleton/Skeleton.css'
import { motion } from 'framer-motion'
import "./Home.css"

const PROFESSIONS = ['Full Stack Developer', 'Web Application Architect', 'Digital Solutions Developer', 'Software Developer', 'Database & Backend Developer', 'MERN Stack Engineer']

const QUICK_LINKS = [
  { img: '/github.png', title: 'GitHub', link: 'https://github.com/salmanabbas07' },
  { img: '/linkedin.png', title: 'LinkedIn', link: 'https://www.linkedin.com/in/salman-abbas-3090413a8/' },
  { img: '/gmail.png', title: 'Email', link: 'mailto:abbassalman813@gmail.com' },
  { img: '/whatsapp.png', title: 'WhatsApp', link: 'https://wa.me/+919310661019' },
]

const INFO_CARDS = [
  { label: '📍 Location', value: 'Delhi, India' },
  { label: '💼 Expertise', value: 'Full-Stack Development' },
  { label: '📧 Contact', value: 'abbassalman813@gmail.com' },
]

export default function Home() {
  // Added: State and ref to show skeleton until profile photo loads (including cached images)
  const [photoLoaded, setPhotoLoaded] = useState(false)
  const photoRef = useRef(null)

  useEffect(() => {
    if (photoRef.current && photoRef.current.complete && photoRef.current.naturalWidth > 0) {
      setPhotoLoaded(true)
    }
  }, [])

  return (
    <section className="home-section">
      {/* Top Section: Photo + Info */}
      <div className="home-top">
        {/* Left: Glowing Photo */}
        <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="photo-container">
          <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 25, repeat: Infinity, ease: 'linear' }} className="photo-ring" />
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="photo-frame">
            {/* Added: Circular shimmer skeleton while profile photo loads */}
            {!photoLoaded && <div className="skeleton photo-skeleton" aria-hidden="true" />}
            <picture className="profile-picture">
              <source srcSet="/dp.webp" type="image/webp" />
              {/* Old img without skeleton:
              <motion.img src="/dp.jpeg" alt="Profile Photo" width={563} height={700} fetchPriority="high" decoding="async" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1 }} className="profile-photo" />
              */}
              {/* Added: Profile photo with onLoad/onError handlers to hide skeleton */}
              <motion.img
                ref={photoRef}
                src="/dp.jpeg"
                alt="Profile Photo"
                width={563}
                height={700}
                fetchPriority="high"
                decoding="async"
                onLoad={() => setPhotoLoaded(true)}
                onError={() => setPhotoLoaded(true)}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: photoLoaded ? 1 : 0.8, opacity: photoLoaded ? 1 : 0 }}
                transition={{ duration: 0.8 }}
                className="profile-photo"
              />
            </picture>
          </motion.div>
        </motion.div>
        {/* Right: Info Section */}
        <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="home-info">
          <h1 className="home-title">
            Hi, I’m{' '}
            <motion.span animate={{ backgroundPositionX: ['0%', '200%'] }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} className="home-name">
              SALMAN ABBAS
            </motion.span>
          </h1>
          {/* Typing Animated Text */}
          <p className="typing-effect"><span>WEB DEVELOPMENT |</span> <span>MERN STACK DEVELOPER |</span> <span>UI DEVELOPMENT </span></p>
          {/* Profession Tags */}
          <motion.div className="profession-tags">
            {PROFESSIONS.map((role) => (
              <motion.div key={role} whileHover={{ scale: 1.05, background: 'linear-gradient(90deg,var(--accent),var(--accent-2))' }} transition={{ type: 'spring', stiffness: 200 }} className="profession-tag">
                {role}
              </motion.div>
            ))}
          </motion.div>
          {/* Info Cards */}
          <motion.div className="info-cards">
            {INFO_CARDS.map((info) => (
              <motion.div key={info.label} whileHover={{ y: -4, scale: 1.05 }} transition={{ type: 'spring', stiffness: 250 }} className="info-card">
                <strong>{info.label}</strong>
                <p>{info.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
      {/* Bottom Quick Links */}
      <motion.div className="quick-links">
        <h2 className="quick-links-title">Connect with me</h2>
        <div className="quick-links-list">
          {QUICK_LINKS.map((item) => (
            <motion.a key={item.title} href={item.link} title={item.title} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.15, rotate: 5 }} transition={{ type: 'spring', stiffness: 250 }}>
              <motion.img src={item.img} alt={item.title} width={50} height={50} decoding="async" whileHover={{ filter: 'drop-shadow(0 0 15px var(--accent)) brightness(1.2)' }} className="quick-link-img" />
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
