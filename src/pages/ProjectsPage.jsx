import { useState } from 'react'
import { ExternalLink, GitBranch } from 'lucide-react'

const projects = [
    {
        id: 1,
        title: 'JLT Holidays // Travel Booking Platform',
        subtitle: 'Holiday Packages · Travel Booking',
        tag: 'LIVE',
        problem:
            'Travelers need a clear way to explore holiday packages and complete booking requests, while the team needs tools to manage packages and bookings.',
        solution:
            'Developed and deployed a travel booking website with holiday packages and booking flows, backed by REST APIs and a management dashboard.',
        impact:
            'The production site presents holiday packages and supports customer booking flows, with admin tools for package and booking management.',
        tech: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
        role: 'FULL-STACK',
        github: null,
        live: 'https://jilitholidays.com/',
    },
    {
        id: 2,
        title: 'General Store // E-Commerce Website',
        subtitle: 'MERN Stack · Online Store',
        tag: 'LIVE',
        problem:
            'A general store needs an online shopping experience for browsing products, managing a cart, checking out, and tracking orders.',
        solution:
            'Developed and deployed an e-commerce website with product catalog, shopping cart, checkout, user authentication, payment integration, and an admin dashboard.',
        impact:
            'The production store supports the customer purchase flow and provides inventory management and order tracking for administrators.',
        tech: ['MongoDB', 'Express', 'React', 'Node.js'],
        role: 'FULL-STACK',
        github: null,
        live: 'https://srinidhi.store/',
    },
]

export default function ProjectsPage() {
    const [expanded, setExpanded] = useState(null)

    return (
        <div className="px-4 pt-6 pb-6 fade-in-up">
            {/* Header */}
            <div className="mb-6">
                <span className="section-label">Selected Works</span>
                <div className="h-px bg-bg-border mt-3" />
            </div>

            <div className="space-y-4">
                {projects.map((project) => (
                    <div key={project.id} className="project-card">
                        {/* Project header */}
                        <div className="flex items-start justify-between mb-1">
                            <div>
                                <h3 className="font-sans text-xs font-semibold text-text-primary leading-snug">
                                    {project.title}
                                </h3>
                                <p className="font-sans text-[10px] text-text-muted mt-0.5">{project.subtitle}</p>
                            </div>
                            <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                                <span className="font-sans text-[9px] border border-accent-primary text-accent-primary px-1.5 py-0.5 rounded tracking-wider">
                                    {project.tag}
                                </span>
                            </div>
                        </div>

                        {/* Role badge */}
                        <div className="mb-3">
                            <span className="font-sans text-[9px] text-text-muted tracking-widest border border-bg-border px-2 py-0.5 rounded">
                                ROLE: {project.role}
                            </span>
                        </div>

                        {/* Problem Statement */}
                        <div className="mb-3">
                            <span className="font-sans text-[9px] tracking-widest text-text-muted block mb-1">
                                PROBLEM STATEMENT
                            </span>
                            <p className="font-sans text-xs text-text-secondary leading-relaxed">
                                {project.problem}
                            </p>
                        </div>

                        {/* Solution */}
                        <div className="mb-3">
                            <span className="font-sans text-[9px] tracking-widest text-text-muted block mb-1">
                                MY SOLUTION
                            </span>
                            <p className="font-sans text-xs text-text-secondary leading-relaxed">
                                {project.solution}
                            </p>
                        </div>

                        {/* Impact section */}
                        {expanded === project.id && (
                            <div className="mb-3">
                                <span className="font-sans text-[9px] tracking-widest text-text-muted block mb-1">
                                    ROLE & IMPACT
                                </span>
                                <p className="font-sans text-xs text-text-secondary leading-relaxed">
                                    {project.impact}
                                </p>
                            </div>
                        )}

                        {/* Tech tags row */}
                        <div className="flex flex-wrap gap-1.5 mb-3">
                            {project.tech.map((t) => (
                                <span key={t} className="tech-pill">{t}</span>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between">
                            <button
                                onClick={() => setExpanded(expanded === project.id ? null : project.id)}
                                className="font-sans text-[10px] text-accent-primary hover:text-text-primary transition-colors flex items-center gap-1 tracking-wider"
                            >
                                {expanded === project.id ? '← COLLAPSE' : 'VIEW MORE →'}
                            </button>
                            <div className="flex gap-3">
                                {project.github && project.github !== '#' && <a href={project.github} aria-label={`View ${project.title} source code`} target="_blank" rel="noreferrer" className="text-text-muted hover:text-text-primary transition-colors">
                                    <GitBranch size={13} />
                                </a>}
                                {project.live && (
                                    <a href={project.live} aria-label={`Visit ${project.title}`} target="_blank" rel="noreferrer" className="text-text-muted hover:text-text-primary transition-colors">
                                        <ExternalLink size={13} />
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
