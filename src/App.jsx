import { useEffect, useState } from 'react'
import { profile, about, stats, skills, projects, education, certification, leadership, learning, goal } from './data.js'

const links = ['about', 'learning', 'skills', 'projects', 'education', 'contact']

function Section({ id, label, title, children }) {
  return (
    <section id={id} className="section reveal">
      <p className="label">{label}</p>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

const List = ({ items }) => <ul className="points">{items.map((p) => <li key={p}>{p}</li>)}</ul>

export default function App() {
  const [open, setOpen] = useState(false)

  // Scroll karne par sections fade-in hote hain
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.remove('hidden')
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.08 })
    els.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('hidden')
        io.observe(el)
      }
    })
    return () => io.disconnect()
  }, [])

  const socials = [
    ['GitHub', profile.github],
    ['LinkedIn', profile.linkedin],
    ['LeetCode', profile.leetcode],
  ].filter(([, url]) => url)

  return (
    <>
      <header className="nav">
        <a href="#home" className="logo">BKD<span>.</span></a>
        <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav className={open ? 'open' : ''}>
          {links.map((l) => <a key={l} href={`#${l}`} onClick={() => setOpen(false)}>{l}</a>)}
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div>
            <p className="badge">Open to Full Stack Developer internships</p>
            <h1>Badal Kumar <em>Deo</em></h1>
            <p className="role">{profile.role} · Computer Science (AI)</p>
            <p className="tagline">{profile.tagline}</p>
            <div className="actions">
              <a className="btn gold" href="#projects">View projects</a>
              <a className="btn" href="#contact">Contact me</a>
              {profile.resume && <a className="btn" href={profile.resume} download>Download resume</a>}
            </div>
            <div className="socials">
              {socials.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer">{n} ↗</a>)}
            </div>
          </div>
          <div className="monogram" aria-hidden="true"><span>BKD</span></div>
        </section>

        <Section id="about" label="About" title="Who I am">
          <div className="about">
            <div>{about.map((p) => <p key={p}>{p}</p>)}</div>
            <div className="stats">
              {stats.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
            </div>
          </div>
        </Section>

        <Section id="learning" label="Learning" title="Frontend, Backend & Full Stack">
          <div className="grid">
            {learning.map((c, i) => (
              <article className="card" key={c.title}>
                <span className="num">0{i + 1}</span>
                <h3>{c.title}</h3>
                <p className="by">{c.text}</p>
                <List items={c.items} />
              </article>
            ))}
          </div>
          <div className="card goal">
            <p className="label">Future goal</p>
            <h3>{goal.title}</h3>
            <p className="by">{goal.text}</p>
            <div className="grid steps">
              {goal.steps.map((s) => (
                <div key={s.title}><strong>{s.title}</strong><p>{s.text}</p></div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="skills" label="Skills" title="What I work with">
          <div className="grid">
            {skills.map((g) => (
              <article className="card" key={g.title}>
                <h3>{g.title}</h3>
                <div className="chips">{g.items.map((i) => <span key={i}>{i}</span>)}</div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" label="Projects" title="Selected work">
          <div className="grid">
            {projects.map((p) => (
              <article className="card project" key={p.title}>
                <div className="row">
                  <h3>{p.title}</h3>
                  {p.status && <span className="status">{p.status}</span>}
                </div>
                <p>{p.summary}</p>
                <List items={p.points} />
                <div className="chips">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                {p.link && <a className="more" href={p.link} target="_blank" rel="noreferrer">View project ↗</a>}
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" label="Journey" title="Education & experience">
          <div className="timeline">
            {education.map((e) => (
              <div className="item" key={e.title}>
                <span className="time">{e.time}</span>
                <h3>{e.title}</h3>
                <p>{e.place} · {e.note}</p>
              </div>
            ))}
          </div>
          <div className="grid two">
            {[['Certification', certification], ['Leadership', leadership]].map(([k, c]) => (
              <article className="card" key={k}>
                <p className="label">{k}</p>
                <h3>{c.title}</h3>
                <p className="by">{c.by}</p>
                <List items={c.points} />
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" label="Contact" title="Let's work together">
          <div className="contact card">
            <p>Have an internship opportunity or a project in mind? I would be glad to hear from you.</p>
            <div className="actions">
              <a className="btn gold" href={`mailto:${profile.email}`}>{profile.email}</a>
              <a className="btn" href={`tel:+91${profile.phone}`}>+91 {profile.phone}</a>
            </div>
          </div>
        </Section>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  )
}
