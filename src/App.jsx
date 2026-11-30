import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
// Old import (wrong filename): import PageSkeleton from './components/Skeleton/PageSkeleton'
// Old single skeleton import: import PageSkeleton from './components/Skeleton/Skeleton'
// Added: Har page ke UI ke hisaab se alag-alag skeletons import kiye
import {
  HomeSkeleton,
  ProjectsSkeleton,
  SkillsSkeleton,
  CertificatesSkeleton,
  ResumeSkeleton,
  AboutSkeleton,
  ContactSkeleton,
} from './components/Skeleton/Skeleton'
import Navbar from './components/Navbar/Navbar'

const Main = lazy(() => import('./pages/Main/Main'))
const Projects = lazy(() => import('./pages/Projects/Projects'))
const SkillNetwork = lazy(() => import('./pages/Skills/Skills'))
const Certificates = lazy(() => import('./pages/Certificates/Certificates'))
const Resume = lazy(() => import('./pages/Resume/Resume'))
const About = lazy(() => import('./pages/About/About'))
const Contact = lazy(() => import('./pages/Contact/Contact'))
const NotFound = lazy(() => import('./pages/NotFound/NotFound'))

// Helper: har page ko uske khud ke skeleton ke sath wrap karta hai jab tak page load na ho
const withSkeleton = (Component, fallback) => (
  <Suspense fallback={fallback}>
    <Component />
  </Suspense>
)

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="app-main">
        {/* Old: <Suspense fallback={null}> */}
        {/* Old single skeleton for all routes:
        <Suspense fallback={<PageSkeleton/>}>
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
        */}

        {/* Added: Har route ke liye uske page jaisa alag skeleton */}
        <Routes>
          <Route path="/" element={withSkeleton(Main, <HomeSkeleton />)} />
          <Route path="/home" element={withSkeleton(Main, <HomeSkeleton />)} />
          <Route path="/projects" element={withSkeleton(Projects, <ProjectsSkeleton />)} />
          <Route path="/skills" element={withSkeleton(SkillNetwork, <SkillsSkeleton />)} />
          <Route path="/certificates" element={withSkeleton(Certificates, <CertificatesSkeleton />)} />
          <Route path="/resume" element={withSkeleton(Resume, <ResumeSkeleton />)} />
          <Route path="/about" element={withSkeleton(About, <AboutSkeleton />)} />
          <Route path="/contact" element={withSkeleton(Contact, <ContactSkeleton />)} />
          <Route path="*" element={withSkeleton(NotFound, <ProjectsSkeleton />)} />
        </Routes>
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} — Salman Abbas. All Rights Reserved.
      </footer>
    </div>
  )
}
