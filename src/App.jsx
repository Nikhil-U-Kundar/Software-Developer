/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUp, ArrowUpRight, GitBranch, Link, Mail, Menu, X } from 'lucide-react'
import { chapters, portfolio } from './data/portfolio'

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' })

function useActiveChapter() {
    const [active, setActive] = useState(0)
    useEffect(() => {
        const nodes = chapters.map(({ id }) => document.getElementById(id)).filter(Boolean)
        if (!nodes.length) return undefined
        let frame = 0
        const update = () => {
            if (frame) return
            frame = window.requestAnimationFrame(() => {
                frame = 0
                const readingLine = window.innerHeight * 0.38
                let current = 0
                nodes.forEach((node, index) => {
                    if (node.getBoundingClientRect().top <= readingLine) current = index
                })
                const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
                setActive(atBottom ? nodes.length - 1 : current)
            })
        }
        update()
        window.addEventListener('scroll', update, { passive: true })
        window.addEventListener('resize', update)
        return () => {
            window.removeEventListener('scroll', update)
            window.removeEventListener('resize', update)
            if (frame) window.cancelAnimationFrame(frame)
        }
    }, [])
    return active
}
function useChapterReveals() {
    useEffect(() => {
        const sections = document.querySelectorAll('.story-section')
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-in-view')
                    observer.unobserve(entry.target)
                }
            })
        }, { rootMargin: '0px 0px -12% 0px', threshold: 0 })
        sections.forEach((section) => observer.observe(section))
        return () => observer.disconnect()
    }, [])
}

function Navigation({ active }) {
    const [open, setOpen] = useState(false)
    const links = <>
        {chapters.map((chapter, index) => (
            <button key={chapter.id} type="button" onClick={() => { scrollTo(chapter.id); setOpen(false) }} className={`chapter-link ${active === index ? 'is-active' : ''}`} aria-current={active === index ? 'location' : undefined}>
                <span>{String(index + 1).padStart(2, '0')}</span><b>{chapter.label}</b>
            </button>
        ))}
    </>
    const topLinks = [
        { label: 'About', id: 'home' },
        { label: 'Projects', id: 'projects' },
        { label: 'GitHub', id: 'github' },
        { label: 'Experience', id: 'work' },
        { label: 'Contact', id: 'contact' },
    ]
    return <>
        <header className="topbar">
            <a className="wordmark" href="#home" onClick={(event) => { event.preventDefault(); scrollTo('home') }} aria-label="Nikhil U Kundar, beginning">NUK<span>.</span></a>
            <span className="topbar-divider" />
            <span className="topbar-note"><strong>Nikhil U Kundar</strong><i /> Software Developer Portfolio</span>
            <nav className="topbar-links" aria-label="Main navigation">{topLinks.map(({ label, id }) => id === 'github'
                ? <a key={id} href={portfolio.github} target="_blank" rel="noreferrer">{label}</a>
                : <button key={id} type="button" onClick={() => scrollTo(id)}>{label}</button>)}</nav>
            <button className="mobile-menu-button" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close chapter navigation' : 'Open chapter navigation'} aria-expanded={open}>{open ? <X size={19} /> : <Menu size={19} />}</button>
        </header>
        <div className="chapter-strip" aria-label="Current story chapter">
            <span className="chapter-strip-count">{String(active + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}</span>
            <i className="chapter-strip-divider" />
            <strong>{chapters[active]?.label}</strong>
            <button type="button" className="chapter-strip-menu" onClick={() => setOpen((value) => !value)} aria-expanded={open}>Chapters <span>⌄</span></button>
            <div className="chapter-strip-progress" aria-hidden="true">{chapters.map((chapter, index) => <i key={chapter.id} className={index === active ? 'is-current' : ''} />)}</div>
        </div>
        <nav className={`chapter-nav ${open ? 'nav-open' : ''}`} aria-label="Story chapters">{links}</nav>
        {open && <button className="nav-scrim" aria-label="Close navigation" onClick={() => setOpen(false)} />}
    </>
}

function Hero() {
    return <section id="home" className="story-section hero-section">
        <img className="hero-workspace-art" src="/images/developer-workspace.png" alt="A warm developer desk with a laptop displaying the JILIT Holidays website" fetchPriority="high" />
        <div className="hero-main-row">
            <div className="hero-copy reveal">
                <p className="hero-greeting">Hi, I’m <i /></p>
                <h1>Nikhil U Kundar<span className="name-period">.</span></h1>
                <p className="hero-role">Software <em>Developer</em></p>
                <p className="hero-storyline">Every line of code has a <em>story.</em></p>
                <span className="hero-rule" />
                <p className="hero-intro">I build thoughtful interfaces, dependable systems<br className="desktop-break" /> and real-world digital experiences.</p>
                <div className="hero-actions"><button className="primary-action" onClick={() => scrollTo('projects')}>Explore my work <ArrowRight size={17} /></button><button className="text-action" onClick={() => scrollTo('origin')}>Follow my journey <ArrowRight size={16} /></button></div>
            </div>
        </div>
    </section>
}

function OriginChapter() {
    return <section id="origin" className="story-section content-section origin-section">
        <div className="chapter-kicker"><span>CHAPTER 02</span><i /> WHERE IT ALL BEGAN</div>
        <div className="chapter-grid"><div><p className="eyebrow">THE FIRST CURIOSITY</p><h2>From the classroom<br />to <em>the command line.</em></h2></div>
            <div className="story-prose"><p>My journey into software development began with a Computer Science & Engineering degree at Srinivas University Institute of Engineering and Technology in Mangalore.</p><p>Learning programming gave me a way to turn curiosity into something useful: understand a problem, break it down, and build a solution one step at a time.</p><p>That foundation carried me from college into my first UI internship—and soon after, into backend work where my code could support real products and real teams.</p></div></div>
        <div className="education-list">{portfolio.education.map((item, index) => <article className="education-item" key={item.title}><span className="timeline-index">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div><span className="education-date">{item.dates}</span></article>)}</div>
    </section>
}

function SkillsChapter() {
    const groups = [...new Set(portfolio.skills.map((skill) => skill.group))]
    return <section id="skills" className="story-section content-section skills-section">
        <div className="chapter-kicker"><span>CHAPTER 03</span><i /> FROM LEARNING TO BUILDING</div>
        <div className="chapter-heading"><p className="eyebrow">TOOLS BECOME CAPABILITIES</p><h2>What I learned,<br />I put to <em>work.</em></h2><p className="heading-aside">Every technology here is tied to a role, project, or practice—not a score on a chart.</p></div>
        <div className="skill-story-grid">{groups.map((group, index) => <article className="skill-story-card" key={group}><span className="skill-card-index">0{index + 1}</span><h3>{group}</h3><p>{group === 'Frontend' ? 'Interfaces shaped from responsive mockups to production features.' : group === 'Backend' ? 'Services and APIs built to carry features end to end.' : group === 'Data' ? 'Structured data behind dependable product workflows.' : group === 'Systems' ? 'Connecting product needs to clear API and database design.' : 'The everyday practice of shipping and collaborating.'}</p><div className="skill-tags">{portfolio.skills.filter((skill) => skill.group === group).map((skill) => <span key={skill.name} title={skill.status}>{skill.name}</span>)}</div></article>)}</div>
        <p className="chapter-footnote">Built through ERP and LMS work, production deployments, internships, and team collaboration.</p>
    </section>
}

function WorkChapter() {
    return <section id="work" className="story-section content-section work-section">
        <div className="chapter-kicker"><span>CHAPTER 04</span><i /> ENTERING THE PROFESSIONAL WORLD</div>
        <div className="chapter-heading"><p className="eyebrow">THREE ROLES · ONE CONTINUOUS THREAD</p><h2>Each chapter brought<br />me <em>closer to the work.</em></h2></div>
        <div className="career-timeline">{portfolio.experiences.map((experience, index) => <article className="career-entry" key={experience.role}><div className="career-marker"><span>0{index + 1}</span><i /></div><div className="career-content"><div className="career-meta"><span>{experience.dates}</span><span>{experience.kind}</span></div><h3>{experience.role}</h3><p className="career-company">{experience.company}</p><p className="career-location">{experience.place}</p><p className="career-story">{experience.story}</p><ul>{experience.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><div className="skill-tags">{experience.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></article>)}</div>
    </section>
}

function ProjectsChapter() {
    return <section id="projects" className="story-section content-section projects-section">
        <div className="chapter-kicker"><span>CHAPTER 05</span><i /> IDEAS TURNED INTO REALITY</div>
        <div className="chapter-heading"><p className="eyebrow">BUILT FOR PEOPLE, SHIPPED INTO THE WORLD</p><h2>Software leaves<br />the screen. <em>It helps.</em></h2></div>
        <div className="project-exhibition">{portfolio.projects.map((project, index) => <article className="project-exhibit" key={project.id}><a className={`project-art project-art-${index + 1}`} href={project.live} target="_blank" rel="noreferrer" aria-label={`Open the live ${project.title} website`}><div className="art-frame"><div className="art-browser"><span /><span /><span /><i>LIVE PRODUCT / 0{index + 1}</i></div><img className="project-screenshot" src={project.image} alt={`${project.title} website screenshot`} loading="lazy" decoding="async" /></div><div className="art-caption"><span>PRODUCTION WEBSITE</span><span>0{index + 1} — 02</span></div></a><div className="project-copy"><p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p className="project-description">{project.description.map(line => <span key={line}>{line} </span>)}</p><div className="skill-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><a href={project.live} target="_blank" rel="noreferrer" className="project-link">Visit live project <ArrowUpRight size={15} /></a></div></article>)}</div>

    </section>
}

function MilestonesChapter() {
    return <section id="milestones" className="story-section content-section milestone-section">
        <div className="chapter-kicker"><span>CHAPTER 06</span><i /> MOMENTS THAT SHAPED ME</div>
        <div className="chapter-heading"><p className="eyebrow">RECOGNITION, RESPONSIBILITY, AND SHARED LEARNING</p><h2>Progress is made<br />of <em>small moments.</em></h2></div>
        <div className="milestone-gallery">{portfolio.achievements.map((achievement, index) => <article className="milestone-card" key={achievement}><span className="milestone-number">0{index + 1}</span><div className="milestone-symbol">{index === 0 ? 'C' : index === 1 ? '↗' : '✳'}</div><p className="eyebrow">{index === 0 ? 'TEACHING' : index === 1 ? 'COMMUNICATION' : 'RECOGNITION'}</p><h3>{achievement}</h3><span className="milestone-rule" /></article>)}</div>
        <p className="chapter-footnote">These milestones are drawn from my resume. No certificates or awards are implied beyond what is listed there.</p>
    </section>
}

function LearningChapter() {
    return <section id="learning" className="story-section content-section learning-section">
        <div className="chapter-kicker"><span>CHAPTER 07</span><i /> A DEVELOPER WHO KEEPS LEARNING</div>
        <div className="chapter-heading"><p className="eyebrow">THE ROADMAP IS HONEST</p><h2>Keep the foundations.<br />Stay open to <em>what’s next.</em></h2><p className="heading-aside">My resume doesn’t name a specific AI course or next framework, so this chapter shows what the evidence supports and leaves the next destination open.</p></div>
        <div className="learning-path"><article><span className="learning-state">LEARNED & PRACTICED</span><h3>Foundations in use</h3><p>Computer science education, programming, responsive interface development, backend services, relational data, REST APIs, and collaborative delivery.</p><div className="skill-tags"><span>Go</span><span>TypeScript</span><span>JavaScript</span><span>React</span><span>PostgreSQL</span><span>Angular</span></div></article><div className="path-connector"><i /></div><article><span className="learning-state">CURRENT PRACTICE</span><h3>Learn by owning the work</h3><p>Continuing to grow through end-to-end ERP and LMS features, API and database design, deployment, and production problem-solving at InUnity.</p><div className="skill-tags"><span>End-to-end features</span><span>Reliability</span><span>Team collaboration</span></div></article><div className="path-connector future"><i /></div><article className="future-card"><span className="learning-state">WHAT’S NEXT</span><h3>Open by design</h3><p>Curiosity is part of the job. I’m open to the next problem, tool, and idea that helps me build better software.</p></article></div>
    </section>
}

function ContactChapter() {
    return <section id="contact" className="story-section content-section contact-section">
        <div className="chapter-kicker"><span>CHAPTER 08</span><i /> THE STORY CONTINUES</div>
        <div className="contact-main"><p className="eyebrow">A GOOD ENDING IS A BEGINNING</p><h2>The best part of my journey<br />is that I’m <em>still building it.</em></h2><p className="contact-intro">If you’re building something useful and thoughtful, I’d be glad to hear what comes next.</p><a className="primary-action contact-email" href={`mailto:${portfolio.email}`}>Start a conversation <Mail size={16} /></a></div>
        <div className="contact-links"><a href={`mailto:${portfolio.email}`}><Mail size={16} /><span><small>EMAIL</small>{portfolio.email}</span><ArrowUpRight size={14} /></a><a href={portfolio.linkedin} target="_blank" rel="noreferrer"><Link size={16} /><span><small>LINKEDIN</small>Professional profile</span><ArrowUpRight size={14} /></a><a href={portfolio.github} target="_blank" rel="noreferrer"><GitBranch size={16} /><span><small>GITHUB</small>Public repositories</span><ArrowUpRight size={14} /></a></div>
        <footer className="story-footer"><a href="#home" onClick={(event) => { event.preventDefault(); scrollTo('home') }}>NUK<span>·</span></a><span>Made with care in Mangalore, India.</span></footer>
    </section>
}

export default function App() {
    const active = useActiveChapter()
    useChapterReveals()
    return <div className="story-app"><Navigation active={active} /><main className="story-main"><Hero /><OriginChapter /><SkillsChapter /><WorkChapter /><ProjectsChapter /><MilestonesChapter /><LearningChapter /><ContactChapter /></main>
        {chapters[active].id === 'contact' && <button type="button" className="back-to-top" aria-label="Back to top" onClick={() => scrollTo('home')}>
            <ArrowUp size={22} aria-hidden="true" />
        </button>}
        <div className="scroll-progress" style={{ transform: `scaleY(${(active + 1) / chapters.length})` }} aria-hidden="true" /></div>
}
