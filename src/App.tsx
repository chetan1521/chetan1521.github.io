import { useState } from 'react'
import { certifications, evals, facts, harness, moreWork, openSource, profile, rag, roles, skills, squad, work } from './data'
import '@fontsource-variable/hanken-grotesk/wght.css'
import DataStream from './DataStream'
import CountUp from './CountUp'
import { useScrollMotion } from './useScrollMotion'
import './index.css'

const nav = [
  ['Work', '#work'],
  ['RAG', '#rag'],
  ['Evals', '#evals'],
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

function ThemeButton() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  function toggle() {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#f6f8f7' : '#0e1311')
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked. The switch still works for this visit.
    }
    setDark(!dark)
  }
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  return (
    <button className="theme" onClick={toggle} aria-label={label} title={label}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
        )}
      </svg>
    </button>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="wrap header-row">
        <a href="#top" className="brand">{profile.name}</a>
        <div className="header-end">
          <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
            {nav.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
          </nav>
          <ThemeButton />
          <button className="menu-button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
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
      <DataStream />
      <dl className="facts">
        {facts.map(f => (
          <div key={f.value}>
            <dt>{f.label}</dt>
            <dd><CountUp text={f.value} /></dd>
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

function Rag() {
  return (
    <section id="rag" className="section wrap">
      <div className="section-head">
        <h2>RAG over 10 million documents</h2>
        <p>
          A production system at Spire.AI that answers questions from more than 10 million documents in under 2 seconds,
          and shows where each answer came from.
        </p>
      </div>
      <div className="flow rag-flow" role="group" aria-label="How a question is answered">
        <i className="packet" aria-hidden="true" />
        <ol>
          {rag.steps.map(s => (
            <li key={s.name}><strong>{s.name}</strong><span>{s.text}</span></li>
          ))}
        </ol>
      </div>
      <div className="trio">
        {rag.decisions.map(d => (
          <article key={d.title}><h3>{d.title}</h3><p>{d.text}</p></article>
        ))}
      </div>
      <p className="stack rag-stack">{rag.stack.join(', ')}</p>
      <article className="case">
        <div className="case-title">
          <h3>grounded-rag-mcp</h3>
          <p>My open-source RAG package</p>
        </div>
        <div className="case-body">
          <p className="case-problem">
            Gives any AI app that supports MCP cited answers from your own documents. Published in Python and TypeScript.
          </p>
          <ul>{rag.package.points.map(p => <li key={p}>{p}</li>)}</ul>
          <p className="repo-links">{rag.package.links.map(l => <Out key={l.url} href={l.url}>{l.label}</Out>)}</p>
        </div>
      </article>
    </section>
  )
}

function Evals() {
  return (
    <section id="evals" className="section evals">
      <div className="wrap">
        <div className="section-head">
          <h2>Evals and agent harness</h2>
          <p>
            An AI agent is only useful if you can trust it. Evals measure how often it is right. The harness is the code
            around it that stops a mistake from reaching anyone.
          </p>
        </div>
        <div className="scores">
          {evals.map(e => (
            <article key={e.title}>
              <p className="score">{e.score}</p>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
            </article>
          ))}
        </div>
        <div className="controls">
          <div>
            <h3>What my harnesses do</h3>
            <p>Patterns I’ve used in OpenKnowra Studio, the Conversational Data Agent and the Databricks project.</p>
          </div>
          <dl>
            {harness.map(h => (
              <div key={h.title}><dt>{h.title}</dt><dd>{h.text}</dd></div>
            ))}
          </dl>
        </div>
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
          <div className="track">
            <i className="packet" aria-hidden="true" />
            <ol>
              {squad.steps.map(s => (
                <li key={s.name}>
                  <strong>{s.name}</strong>
                  <span>{s.text}</span>
                </li>
              ))}
            </ol>
          </div>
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
  useScrollMotion()
  return (
    <>
      <a href="#work" className="skip">Skip to my work</a>
      <Header />
      <main>
        <Hero />
        <WorkSection />
        <Rag />
        <Evals />
        <OpenSource />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </>
  )
}
