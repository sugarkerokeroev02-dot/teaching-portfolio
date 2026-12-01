import { useEffect } from 'react'
import { motion } from 'motion/react'
import Navbar from './components/Navbar'
import SectionHeading from './components/SectionHeading'
import ActivityCard from './components/ActivityCard'
import { activities, contents, references } from './data/portfolio'
import { initScrollAnimations } from './animations/scrollAnimations'

export default function App() {
  useEffect(() => initScrollAnimations(), [])

  return (
    <>
      <Navbar />
      <main id="top">
        <section className="hero">
          <div className="hero-grid" />
          <div className="hero-content">
            <div className="hero-eyebrow"><span className="live-dot" /> ACADEMIC PORTFOLIO <span>2026 / 2027</span></div>
            <h1><span className="line-mask"><span className="hero-word">Teaching</span></span><span className="line-mask accent-line"><span className="hero-word">English<span className="accent-dot">.</span></span></span><span className="line-mask"><span className="hero-word">with purpose.</span></span></h1>
            <div className="hero-bottom">
              <p className="hero-description">A reflective collection of teaching beliefs, classroom observations and learning experiences.</p>
              <a className="circle-link" href="#introduction" aria-label="Explore portfolio">↓</a>
              <div className="hero-side-note">LANGUAGE<br/>LEARNING<br/>IN MOTION</div>
            </div>
          </div>
          <div className="hero-index">01 — 05 <span>SCROLL TO EXPLORE</span></div>
          <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
        </section>

        <section className="toc-section" aria-label="Table of contents">
          <div className="toc-label">ON THIS PAGE <span>CONTENTS / 05</span></div>
          <div className="toc-list">
            {contents.map((item) => (
              <motion.a whileHover={{ x: 7 }} key={item.id} href={`#${item.id}`} className="toc-link">
                <span className="toc-number">{item.number}</span><span>{item.label}</span><span className="toc-arrow">↗</span>
              </motion.a>
            ))}
          </div>
        </section>

        <section id="introduction" className="content-section intro-section">
          <SectionHeading index="01" eyebrow="THE BEGINNING" title="Introduction" intro="The purpose behind the practice." />
          <div className="two-column">
            <p className="large-copy">Teaching a language is more than presenting vocabulary and grammar. It is creating conditions in which learners can <em>communicate, participate and make meaning.</em></p>
            <div className="body-copy">
              <p>This portfolio brings together a rationale for the learning activities, a personal philosophy of teaching, classroom observation reflections and a collection of lesson ideas.</p>
              <p>Its central aim is to connect pedagogical decisions with learners’ needs, classroom interaction and purposeful language use.</p>
              <div className="note-line"><span>NOTE / 01</span><p>Replace this introductory draft with your one-page rationale, supported by the current literature and course readings.</p></div>
            </div>
          </div>
        </section>

        <section id="philosophy" className="content-section philosophy-section">
          <SectionHeading index="02" eyebrow="WHAT GUIDES THE PRACTICE" title="Philosophy of teaching" intro="Beliefs become meaningful when they shape what happens in the classroom." />
          <div className="belief-grid">
            {[
              ['01','Learner-centred','Learners need opportunities to make choices, connect learning with experience and take an active role.'],
              ['02','Communication first','Language develops through meaningful interaction, negotiation of meaning and purposeful tasks.'],
              ['03','Inclusive by design','Materials and instructions should offer different ways to participate and demonstrate learning.'],
              ['04','Reflection matters','Observation, feedback and reflection help teachers adapt practice to real classroom contexts.'],
            ].map(([n, title, text]) => <article className="belief-card reveal" key={n}><span>{n} / PRINCIPLE</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <p className="editorial-note">These are starting points for a personal statement, not quotations from the assigned readings. Connect and substantiate each belief with your course literature, including Sayani and Boye where relevant.</p>
        </section>

        <section id="observation" className="content-section observation-section">
          <SectionHeading index="03" eyebrow="LEARNING FROM THE CLASSROOM" title="Class observation report" intro="Noticing classroom practices, interpreting decisions and reflecting on possibilities." />
          <div className="observation-panel">
            <div className="observation-number">FIELD<br/>NOTES<br/><strong>03</strong></div>
            <div className="observation-main">
              <div className="observation-tag">OBSERVATION / REFLECTION</div>
              <h3>From what I notice<br/>to what I understand.</h3>
              <p>Use this section to document the observed context, lesson aims, teacher and learner roles, classroom interaction, materials, assessment and your critical reflection.</p>
              <div className="observation-prompts">
                <div><span>01</span><b>Context</b><small>School, grade, group and lesson focus.</small></div>
                <div><span>02</span><b>Evidence</b><small>Specific events and classroom examples.</small></div>
                <div><span>03</span><b>Reflection</b><small>What worked, what could change and why.</small></div>
              </div>
            </div>
          </div>
          <p className="editorial-note">This is a structured placeholder. Add your actual observation report; do not present invented classroom events as field evidence.</p>
        </section>

        <section id="activities" className="content-section activities-section">
          <SectionHeading index="04" eyebrow="DESIGNED FOR LEARNING" title="Activities" intro="Ten adaptable activity concepts across language skills, interaction and classroom purposes. Select a card to see its outline." />
          <div className="activity-summary"><span>10 ACTIVITIES</span><span>VARIED SKILLS</span><span>ADAPTABLE MATERIALS</span></div>
          <div className="activities-grid">{activities.map((activity) => <ActivityCard key={activity.number} activity={activity} />)}</div>
          <div className="materials-callout"><span>↳ MATERIALS CHECKLIST</span><p>For the final portfolio, attach the actual flashcards, worksheets, pictures, links to videos or apps, assessment tools and any adapted source references for each lesson plan.</p></div>
        </section>

        <section id="references" className="content-section references-section">
          <SectionHeading index="05" eyebrow="SOURCES & INFLUENCES" title="References" intro="A transparent record of the literature and materials that inform this portfolio." />
          <div className="references-list">{references.map((reference, i) => <div className="reference-item" key={i}><span>0{i + 1}</span><p>{reference}</p></div>)}</div>
          <div className="apa-note">REFERENCE STYLE <strong>APA / 7TH EDITION</strong></div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top"><span>TEACHING PORTFOLIO</span><a href="#top">BACK TO TOP ↑</a></div>
        <p className="footer-title">Teach with <em>intention.</em></p>
        <div className="footer-bottom"><span>ENGLISH LANGUAGE EDUCATION</span><span>DESIGNED AS A LIVING DOCUMENT · 2026</span><span>© PORTFOLIO</span></div>
      </footer>
      <motion.a initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="back-to-top" href="#top" aria-label="Back to top">↑</motion.a>
    </>
  )
}