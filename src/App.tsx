import { useEffect, useState } from "react";
import { motion } from "motion/react";
import SectionHeading from "./components/SectionHeading";
import ActivityCard from "./components/ActivityCard";
import { activities, contents, references } from "./data/portfolio";
import { initScrollAnimations } from "./animations/scrollAnimations";

export default function App() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState("1zUHKMKFUsk");
  useEffect(() => initScrollAnimations(), []);

  return (
    <>
      <main id="top">
        <section className="hero">
          <div className="hero-grid" />

          <div className="hero-content">
            <h1 className="hero-title-rgb">
              <span className="line-mask">
                <span className="hero-word">TESOL</span>
              </span>
              <span className="line-mask accent-line">
                <span className="hero-word">PORTFOLIO</span>
              </span>
            </h1>

            <div className="hero-bottom">
              <a
                className="circle-link"
                href="#introduction"
                aria-label="Explore portfolio"
              >
                ↓
              </a>
            </div>

            {/* Tabla de contenidos */}
            <div className="hero-toc">
              <nav className="hero-toc-list">
                {contents.map((item) => (
                  <motion.a
                    whileHover={{ x: 8 }}
                    key={item.id}
                    href={`#${item.id}`}
                    className="hero-toc-link"
                  >
                    <span>{item.number}</span>
                    <span>{item.label}</span>
                    <span>↗</span>
                  </motion.a>
                ))}
              </nav>
            </div>
          </div>

          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
        </section>

        <section id="introduction" className="content-section intro-section">
          <SectionHeading title="Introduction to Portfolio" />

          <div className="intro-cards">
            <article className="intro-card reveal">
              <span className="intro-card-number">01 / OVERVIEW</span>
              <h3>Inside this portfolio</h3>

              <p>
                Inside this portfolio, the reader will find our group syllabus,
                the report and analysis of our classroom observation experience,
                our teaching philosophy, and ten original lesson plans with
                their complete classroom materials.
              </p>

              <p>
                Creating good English as a Foreign Language (EFL) resources
                means connecting teaching theory with clear objectives and the
                real context of the students. During the semester, designing a
                syllabus and teaching a peer micro-lesson about classroom
                materials showed important challenges for new teachers.
              </p>

              <p>
                In our first group attempts, the syllabus was too simple, lacked
                context, and did not have clear objectives connected to national
                standards like the Derechos Básicos de Aprendizaje (DBA). Also,
                during our materials micro-lesson, using real objects helped
                motivate the class, but we noticed that students still need
                clear vocabulary support and specific language models to
                participate and answer their classmates with confidence.
              </p>
            </article>

            <article className="intro-card reveal">
              <span className="intro-card-number">
                02 / PEDAGOGICAL FOUNDATIONS
              </span>
              <h3>From theory to practice</h3>

              <p>
                The organization of the ten lesson plans included in this
                portfolio is based on the lesson planning models and teaching
                approaches studied this semester. Using Harmer’s (2015) Engage,
                Study, Activate (ESA) and Presentation-Practice-Production (PPP)
                models, alongside Task-Based Learning (TBL), Communicative
                Language Teaching (CLT), and Total Physical Response (TPR),
                every lesson follows a clear order that mixes structured
                language focus with active, student-centered communication.
              </p>

              <p>
                As Richards (2015) explains, successful language learning needs
                purposeful tasks and good scaffolding so students can move
                safely from understanding the language to using it on their own.
                Therefore, the speaking and writing lessons focus on interactive
                games, real communication, and clear vocabulary help, while the
                listening and reading activities combine real-life resources and
                digital tools with traditional materials.
              </p>

              <p>
                In the end, all the materials in this portfolio are flexible,
                durable, and designed to make the English classroom both
                organized and enjoyable.
              </p>
            </article>
            <a href="#references" className="intro-references-link">
              EXPLORE THE REFERENCES
              <span>↗</span>
            </a>
          </div>
        </section>

        <section id="philosophy" className="philosophy-fullscreen">
          <div className="philosophy-background-glow" />

          <div className="philosophy-content">
            <motion.h2
              className="philosophy-title"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              Philosophy of <em>Teaching.</em>
            </motion.h2>

            <div className="philosophy-video-card">
              <div className="philosophy-video-info">
                <h3>
                  Teaching with <em>purpose.</em>
                </h3>

                <p>
                  In these videos, we share our perspectives on English language
                  teaching, highlighting meaningful communication, student
                  participation, inclusion and learning experiences connected to
                  real life.
                </p>
              </div>

              <div className="philosophy-video-grid">
                <button
                  className="philosophy-video-preview landscape-video"
                  type="button"
                  onClick={() => {
                    setActiveVideo("1zUHKMKFUsk");
                    setVideoOpen(true);
                  }}
                  aria-label="Watch teaching philosophy video"
                >
                  <img
                    src="https://img.youtube.com/vi/1zUHKMKFUsk/sddefault.jpg"
                    alt="Teaching philosophy video"
                  />
                  <span className="philosophy-play">▶</span>
                </button>

                <button
                  className="philosophy-video-preview portrait-video"
                  type="button"
                  onClick={() => {
                    setActiveVideo("iYYaLLC5w3A");
                    setVideoOpen(true);
                  }}
                  aria-label="Watch second teaching philosophy video"
                >
                  <img
                    src="https://img.youtube.com/vi/iYYaLLC5w3A/maxresdefault.jpg"
                    alt="Mobile-recorded teaching video"
                  />
                  <span className="philosophy-play">▶</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section
          id="observation"
          className="content-section observation-section"
        >
          <SectionHeading
            title="Class observation report"
            intro="Noticing classroom practices, interpreting decisions and reflecting on possibilities."
          />

          <div className="observation-media-grid">
            <div className="observation-pdf">
              <div className="observation-pdf-heading">
                <div>
                  <span>DOCUMENT / ORIGINAL REPORT</span>
                  <h3>Class Observation Form</h3>
                  <p>Full observation document · Lily and Santiago</p>
                </div>

                <a
                  href={`${import.meta.env.BASE_URL}documents/class-observation.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  OPEN PDF ↗
                </a>
              </div>

              <iframe
                src={`${import.meta.env.BASE_URL}documents/class-observation.pdf`}
                title="Class Observation Form — Lily and Santiago"
                className="observation-pdf-frame"
              />

              <a
                href={`${import.meta.env.BASE_URL}documents/class-observation.pdf`}
                download="Class-Observation-Form.pdf"
              >
                ↓ DOWNLOAD THE ORIGINAL DOCUMENT
              </a>
            </div>

            <div className="observation-video">
              <div className="observation-pdf-heading">
                <div>
                  <span>VIDEO / CLASSROOM EXPERIENCE</span>
                  <h3>Classroom Observation</h3>
                  <p>Watch the classroom observation video · Lily and Santiago</p>
                </div>
              </div>

              <button
                className="philosophy-video-preview observation-video-preview"
                type="button"
                onClick={() => {
                  setActiveVideo("DdqOHaLlimE");
                  setVideoOpen(true);
                }}
                aria-label="Watch classroom observation video"
              >
                <img
                  src="https://img.youtube.com/vi/DdqOHaLlimE/hqdefault.jpg"
                  alt="Classroom observation video preview"
                />
                <span className="philosophy-play">▶</span>
              </button>

              <button
                className="observation-video-link"
                type="button"
                onClick={() => {
                  setActiveVideo("DdqOHaLlimE");
                  setVideoOpen(true);
                }}
              >
                ▶ WATCH CLASSROOM OBSERVATION
              </button>
            </div>
          </div>
        </section>

        <section id="activities" className="content-section activities-section">
          <SectionHeading
            title="Lesson Plans"
          />
          <div className="activities-grid">
            {activities.map((activity) => (
              <ActivityCard key={activity.number} activity={activity} />
            ))}
          </div>
        </section>

        <section id="references" className="content-section references-section">
          <SectionHeading
            title="References"
          />
          <div className="references-list">
            {references.map((reference, i) => {
              const [label, url] = reference.split("|");

              return (
                <div className="reference-item" key={i}>
                  <span>{String(i + 1).padStart(2, "0")}</span>

                  {url ? (
                    <p>
                      <a href={url} target="_blank" rel="noopener noreferrer">
                        {label} ↗
                      </a>
                    </p>
                  ) : (
                    <p>{reference}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <motion.a
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="back-to-top"
        href="#top"
        aria-label="Back to top"
      >
        ↑
      </motion.a>

      {videoOpen && (
        <div className="video-modal" onClick={() => setVideoOpen(false)}>
          <button
            className="video-modal-close"
            onClick={() => setVideoOpen(false)}
            aria-label="Close video"
          >
            ×
          </button>

          <div
            className="video-modal-player"
            onClick={(event) => event.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${activeVideo}?autoplay=1`}
              title="My Teaching Philosophy"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}
