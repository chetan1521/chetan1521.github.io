import { useState } from 'react'
import { certifications, facts, moreWork, openSource, profile, roles, skills, squad, work } from './data'
import '@fontsource-variable/hanken-grotesk/wght.css'
import './index.css'

const nav = [
  ['Work', '#work'],
  ['Open source', '#open-source'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
]

const mail = `mailto:${profile.email}`

function Out({ href, children, className = 'link' }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}

function Stack({ items }: { items: string[] }) {
  return <p className="stack">{items.join(', ')}</p>
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="wrap header-row">
        <a href="#top" className="brand">{profile.name}</a>
        <button className="menu-button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero wrap" id="top">
      <h1>I build data and AI systems that hold up in production.</h1>
      <p className="lead">
        I’m Chetan, a software engineer at Spire.AI in Bangalore. I turn loosely defined business problems into data
        pipelines, AI agents and applications that enterprise teams use.
      </p>
      <div className="actions">
        <a href="#work" className="button primary">See my work</a>
        <Out href={profile.github} className="button">GitHub</Out>
        <Out href={profile.linkedin} className="button">LinkedIn</Out>
      </div>
      <dl className="facts">
        {facts.map(f => (
          <div key={f.value}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function WorkSection() {
  return (
    <section id="work" className="section wrap">
      <div className="section-head">
        <h2>Work at Spire.AI</h2>
        <p>Products and services I’ve built or worked on for enterprise and consumer users.</p>
      </div>
      {work.map(w => (
        <article key={w.title} className="case">
          <div className="case-title">
            <h3>{w.title}</h3>
            <p>{w.kind}</p>
          </div>
          <div className="case-body">
            <p className="case-problem">{w.problem}</p>
            <ul>{w.points.map(p => <li key={p}>{p}</li>)}</ul>
            <Stack items={w.stack} />
          </div>
        </article>
      ))}
      <div className="more">
        {moreWork.map(m => (
          <article key={m.title}>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function OpenSource() {
  return (
    <section id="open-source" className="section wrap">
      <div className="section-head">
        <h2>Open source and personal projects</h2>
        <p>Code you can read and run.</p>
      </div>

      <article className="feature">
        <div className="feature-intro">
          <h3>Revenue Multi-Agent Squad on Databricks</h3>
          <p>
            When source data changes without warning, a revenue report can be wrong and still look fine. Here, three AI
            agents build and check a monthly report, but ordinary code decides whether it gets published.
          </p>
        </div>
        <div className="flow" role="group" aria-label="How the pipeline works">
          <ol>
            {squad.steps.map(s => (
              <li key={s.name}>
                <strong>{s.name}</strong>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>
          <div className="outcomes">
            <p><strong>All 15 checks pass</strong> The report is published.</p>
            <p><strong>A check fails</strong> The builder gets feedback and retries, up to 3 attempts.</p>
            <p><strong>Still not safe</strong> It refuses to publish and says why.</p>
          </div>
        </div>
        <div className="feature-foot">
          <ul>{squad.results.map(r => <li key={r}>{r}</li>)}</ul>
          <div>
            <Stack items={squad.stack} />
            <Out href={squad.repo} className="button primary">View the code</Out>
          </div>
        </div>
      </article>

      <div className="repos">
        {openSource.map(p => (
          <article key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <p className="repo-links">
              {p.links.map(l => <Out key={l.url} href={l.url}>{l.label}<span className="sr-only"> for {p.title}</span></Out>)}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section wrap">
      <div className="section-head">
        <h2>Experience</h2>
        <p>Three roles at Spire Technologies and Solutions (Spire.AI), Bangalore.</p>
      </div>
      {roles.map(r => (
        <article key={r.title} className="case role">
          <p className="period">{r.period}</p>
          <div className="case-body">
            <h3>{r.title}</h3>
            <ul>{r.points.map(p => <li key={p}>{p}</li>)}</ul>
          </div>
        </article>
      ))}
      <article className="case role">
        <p className="period">2019 – 2023</p>
        <div className="case-body">
          <h3>B.E. in Electrical and Electronics Engineering</h3>
          <p>MVJ College of Engineering, Bangalore</p>
        </div>
      </article>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section wrap">
      <div className="section-head"><h2>Skills and certifications</h2></div>
      <dl className="skills">
        {skills.map(([label, list]) => (
          <div key={label}><dt>{label}</dt><dd>{list}</dd></div>
        ))}
        <div>
          <dt>Certifications</dt>
          <dd>
            <ul className="certs">
              {certifications.map(c => <li key={c.url}><Out href={c.url}>{c.name}</Out>, {c.by}</li>)}
            </ul>
          </dd>
        </div>
        <div><dt>Award</dt><dd>Spot Award at Spire.AI for contributions to AI automation in production</dd></div>
      </dl>
    </section>
  )
}

function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>Let’s talk</h2>
        <p className="lead">I’m open to forward deployed, software and AI engineering roles, remote or in Bangalore.</p>
        <a href={mail} className="email">{profile.email}</a>
        <p className="contact-links">
          <a href={profile.phoneHref} className="link">{profile.phone}</a>
          <Out href={profile.linkedin}>LinkedIn</Out>
          <Out href={profile.github}>GitHub</Out>
        </p>
        <p className="copyright">© 2026 {profile.name}</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a href="#work" className="skip">Skip to my work</a>
      <Header />
      <main>
        <Hero />
        <WorkSection />
        <OpenSource />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </>
  )
}
