import React, { useRef } from 'react'
import './banner.css'

export default function CourseBanner() {
  const preview = useRef(null)

  return (
    <section className="course" id="home" aria-labelledby="course-title">
      <header className="course-header">
        <a className="course-brand" href="#home"><span aria-hidden="true">D</span> DesignPro</a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#course-title">Course</a>
          <a href="#workspace">Workspace</a>
        </nav>
        <a className="course-primary" href="#workspace">Get Started</a>
      </header>
      <div className="course-hero">
        <div className="course-copy">
          <span className="course-badge">Online Course</span>
          <h1 id="course-title">Learn <span>UI &amp; UX</span><br /> Design</h1>
          <p>Build real-world design skills, create stunning user experiences, and grow your career in UI/UX.</p>
          <div className="course-actions">
            <a className="course-primary" href="#workspace">Start Practicing</a>
            <button className="course-secondary" type="button" onClick={() => preview.current.showModal()}>
              <span aria-hidden="true">▷</span> Course Preview
            </button>
          </div>
          <ul className="course-benefits">
            <li><span aria-hidden="true">✓</span> Design exercises</li>
            <li><span aria-hidden="true">✓</span> Interface prototyping</li>
            <li><span aria-hidden="true">✓</span> Portfolio practice</li>
          </ul>
        </div>
        <div className="course-art" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}course-devices.png`} alt="" />
        </div>
      </div>
      <dialog className="course-preview" ref={preview} aria-labelledby="preview-title">
        <h2 id="preview-title">Course Preview</h2>
        <p>Start with a simple redesign. Sketch a user flow, turn it into a wireframe, and build a clickable prototype.</p>
        <form method="dialog">
          <button className="course-secondary" autoFocus>Close</button>
        </form>
      </dialog>
    </section>
  )
}
