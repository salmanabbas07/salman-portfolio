import React from 'react'
import './Skeleton.css'

// Helper: jitni baar box/card repeat karna ho uske liye simple function
const repeat = (count) => Array.from({ length: count })

// 1. HOME PAGE SKELETON (Left me gol photo + right me naam/tags/cards + neeche 4 icons)
export function HomeSkeleton() {
  return (
    <section className="sk-home-section" aria-busy="true" aria-label="Loading home page">
      <div className="sk-home-top">
        {/* Profile photo ke liye gol skeleton */}
        <div className="skeleton sk-home-photo" aria-hidden="true" />

        {/* Right side naam, bio tags aur info cards ka skeleton */}
        <div className="sk-home-info" aria-hidden="true">
          <div className="skeleton sk-home-heading" />
          <div className="skeleton sk-home-typing" />

          {/* 6 profession pills */}
          <div className="sk-home-tags">
            {repeat(6).map((_, i) => (
              <div key={i} className="skeleton sk-home-tag" />
            ))}
          </div>

          {/* 3 info cards */}
          <div className="sk-home-cards">
            {repeat(3).map((_, i) => (
              <div key={i} className="skeleton sk-home-card" />
            ))}
          </div>
        </div>
      </div>

      {/* Neeche Connect with me wale 4 gol icons */}
      <div className="sk-home-quick" aria-hidden="true">
        <div className="skeleton sk-home-quick-title" />
        <div className="sk-home-quick-icons">
          {repeat(4).map((_, i) => (
            <div key={i} className="skeleton sk-circle-50" />
          ))}
        </div>
      </div>
    </section>
  )
}

// 2. PROJECTS PAGE SKELETON (Heading + 6 project cards 16:9 image ke sath)
export function ProjectsSkeleton() {
  return (
    <section className="container" aria-busy="true" aria-label="Loading projects">
      <div className="card page-skeleton-card">
        <div className="skeleton sk-title" aria-hidden="true" />
        <div className="skeleton sk-subtitle" aria-hidden="true" />

        <div className="projects-grid">
          {repeat(6).map((_, i) => (
            <div key={i} className="page-skeleton-item" aria-hidden="true">
              <div className="skeleton page-skeleton-thumb" />
              <div className="skeleton sk-line" style={{ width: '70%', height: 20 }} />
              <div className="skeleton sk-line" style={{ width: '95%' }} />
              <div className="skeleton sk-line" style={{ width: '60%' }} />
              <div className="sk-project-tags">
                <div className="skeleton sk-project-tag" />
                <div className="skeleton sk-project-tag" />
                <div className="skeleton sk-project-tag" />
              </div>
              <div className="sk-project-btns">
                <div className="skeleton sk-btn-sm" />
                <div className="skeleton sk-btn-sm" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// 3. SKILLS PAGE SKELETON (Header + floating orbs box + 3 skill category boxes)
export function SkillsSkeleton() {
  return (
    <section className="sk-skills-wrap" aria-busy="true" aria-label="Loading skills">
      {/* Upar ka title aur subtitle */}
      <div className="sk-skills-header" aria-hidden="true">
        <div className="skeleton sk-title" />
        <div className="skeleton sk-skills-divider" />
        <div className="skeleton sk-subtitle" />
      </div>

      {/* Beech wala bada stage box jisme gol skill orbs hote hain */}
      <div className="sk-skills-stage" aria-hidden="true">
        {repeat(14).map((_, i) => (
          <div key={i} className="skeleton sk-skill-orb" />
        ))}
      </div>

      {/* Neeche 3 skill boxes (Frontend, Backend, Databases) */}
      <div className="sk-skills-row" aria-hidden="true">
        {repeat(3).map((_, i) => (
          <div key={i} className="sk-skill-box">
            <div className="skeleton sk-line" style={{ width: '65%', height: 20 }} />
            <div className="skeleton sk-line" style={{ width: '85%' }} />
            <div className="skeleton sk-line" style={{ width: '75%' }} />
            <div className="skeleton sk-line" style={{ width: '90%' }} />
            <div className="skeleton sk-line" style={{ width: '70%' }} />
          </div>
        ))}
      </div>
    </section>
  )
}

// 4. CERTIFICATES PAGE SKELETON (Heading + 2 tabs + 160px certificate cards)
export function CertificatesSkeleton() {
  return (
    <section className="container" aria-busy="true" aria-label="Loading certificates">
      <div className="sk-cert-panel">
        <div className="skeleton sk-title" aria-hidden="true" />
        <div className="skeleton sk-subtitle" aria-hidden="true" />

        {/* Tech / Others wale 2 tab buttons */}
        <div className="sk-cert-tabs" aria-hidden="true">
          <div className="skeleton sk-cert-tab" />
          <div className="skeleton sk-cert-tab" />
        </div>

        {/* Certificate cards grid */}
        <div className="sk-cert-grid" aria-hidden="true">
          {repeat(4).map((_, i) => (
            <div key={i} className="sk-cert-card">
              <div className="skeleton sk-cert-img" />
              <div className="skeleton sk-line" style={{ width: '75%', height: 18 }} />
              <div className="skeleton sk-line" style={{ width: '55%' }} />
              <div className="skeleton sk-btn-sm" style={{ marginTop: 4 }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// 5. RESUME PAGE SKELETON (Header + summary box + education box + skill pills)
export function ResumeSkeleton() {
  return (
    <section className="container" aria-busy="true" aria-label="Loading resume">
      <div className="sk-resume-panel">
        <div className="skeleton sk-title" aria-hidden="true" />
        <div className="skeleton sk-subtitle" aria-hidden="true" />

        {/* Profile info + Professional summary box */}
        <div className="sk-resume-top" aria-hidden="true">
          <div className="sk-resume-left">
            <div className="skeleton sk-line" style={{ width: '65%', height: 24 }} />
            <div className="skeleton sk-line" style={{ width: '85%' }} />
            <div className="skeleton sk-line" style={{ width: '60%' }} />
            <div className="skeleton sk-line" style={{ width: '80%' }} />
          </div>
          <div className="skeleton sk-resume-summary" />
        </div>

        {/* Education section box */}
        <div className="sk-resume-box" aria-hidden="true">
          <div className="skeleton sk-line" style={{ width: '160px', height: 22 }} />
          <div className="skeleton sk-line" style={{ width: '80%' }} />
          <div className="skeleton sk-line" style={{ width: '70%' }} />
          <div className="skeleton sk-line" style={{ width: '65%' }} />
        </div>

        {/* Skills pills section */}
        <div className="sk-resume-pills" aria-hidden="true">
          {repeat(10).map((_, i) => (
            <div key={i} className="skeleton sk-resume-pill" />
          ))}
        </div>
      </div>
    </section>
  )
}

// 6. ABOUT PAGE SKELETON (Heading + 4 paragraphs + 3 education cards)
export function AboutSkeleton() {
  return (
    <section className="sk-about-wrap" aria-busy="true" aria-label="Loading about page">
      <div className="sk-about-panel" aria-hidden="true">
        <div className="skeleton sk-title" />
        <div className="skeleton sk-line" style={{ width: '96%' }} />
        <div className="skeleton sk-line" style={{ width: '90%' }} />
        <div className="skeleton sk-line" style={{ width: '94%' }} />
        <div className="skeleton sk-line" style={{ width: '75%' }} />

        <div className="skeleton sk-title" style={{ width: 170, marginTop: 18 }} />

        {/* 3 Education cards (left icon + right text lines) */}
        <div className="sk-about-edu-list">
          {repeat(3).map((_, i) => (
            <div key={i} className="sk-about-edu-card">
              <div className="skeleton sk-about-icon" />
              <div className="sk-about-edu-lines">
                <div className="skeleton sk-line" style={{ width: '45%', height: 20 }} />
                <div className="skeleton sk-line" style={{ width: '75%' }} />
                <div className="skeleton sk-line" style={{ width: '35%' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// 7. CONTACT PAGE SKELETON (Center title + 4 social circles + form inputs)
export function ContactSkeleton() {
  return (
    <section className="sk-contact-wrap" aria-busy="true" aria-label="Loading contact page">
      <div className="skeleton sk-title" style={{ width: 320 }} aria-hidden="true" />
      <div className="skeleton sk-subtitle" style={{ width: 420 }} aria-hidden="true" />

      {/* 4 social icons */}
      <div className="sk-contact-links" aria-hidden="true">
        {repeat(4).map((_, i) => (
          <div key={i} className="skeleton sk-circle-60" />
        ))}
      </div>

      {/* Contact form (3 inputs + 1 textarea + 1 submit button) */}
      <div className="sk-contact-form" aria-hidden="true">
        <div className="skeleton sk-input" />
        <div className="skeleton sk-input" />
        <div className="skeleton sk-input" />
        <div className="skeleton sk-textarea" />
        <div className="skeleton sk-submit-btn" />
      </div>
    </section>
  )
}

/* Old single PageSkeleton fallback:
export default function PageSkeleton() {
  return <ProjectsSkeleton />
}
*/
// Default export (fallback ke liye)
export default ProjectsSkeleton
