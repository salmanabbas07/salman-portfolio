import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'

const Main = lazy(() => import('./pages/Main/Main'))
const Projects = lazy(() => import('./pages/Projects/Projects'))
const SkillNetwork = lazy(() => import('./pages/Skills/Skills'))
const Certificates = lazy(() => import('./pages/Certificates/Certificates'))
const Resume = lazy(() => import('./pages/Resume/Resume'))
const About = lazy(() => import('./pages/About/About'))
const Contact = lazy(() => import('./pages/Contact/Contact'))
const NotFound = lazy(() => import('./pages/NotFound/NotFound'))

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="app-main">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/home" element={<Main />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<SkillNetwork />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} — Salman Abbas. All Rights Reserved.
      </footer>
    </div>
  )
}
