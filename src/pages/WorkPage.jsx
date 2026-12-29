import { MapPin, Calendar } from 'lucide-react'

const experiences = [
    {
        company: 'Inunity Pvt Ltd',
        role: 'Software Engineer',
        duration: 'May 2025 – Present',
        location: 'Mangalore, India · On-site',
        type: 'Full-time',
        description: 'Building and maintaining full-stack features for InUnity’s ERP and LMS platforms.',
        tech: ['Go', 'PostgreSQL', 'TypeScript', 'React', 'ERP', 'LMS'],
        achievements: [
            'Build and maintain full-stack features: backend services in Go and PostgreSQL, and front-end interfaces in TypeScript with Vite.',
            'Own features end to end from API design through deployment, partnering with a cross-functional engineering team.',
            'Diagnose and resolve production issues, improving service reliability and performance.',
        ],
    },
    {
        company: 'InUnity Private Limited — Innovation for Community',
        role: 'Software Developer Intern',
        duration: 'Feb 2025 – Apr 2025',
        location: 'Mangalore, India · Hybrid',
        type: 'Internship',
        description: 'Contributed to backend development and delivery of production-ready code.',
        tech: ['Go', 'Backend', 'API Development', 'Code Review'],
        achievements: [
            'Built backend components in Go, taking features from specification to production-ready code under senior engineering guidance.',
            'Resolved bugs and delivered feature enhancements that earned a full-time offer as a Software Developer.',
        ],
    },
    {
        company: 'Heraizen',
        role: 'UI Developer Intern',
        duration: 'Jan 2025 – Feb 2025',
        location: 'Bangalore, India · Remote',
        type: 'Internship',
        description: 'Developed responsive user interfaces from design mockups.',
        tech: ['JavaScript', 'Angular', 'Responsive UI', 'Cross-browser'],
        achievements: [
            'Translated design mockups into responsive, cross-browser UI components using JavaScript and Angular.',
            'Partnered with design and engineering to deliver the handoff from mockup to shipped interface.',
        ],
    },
]

export default function WorkPage() {
    return (
        <div className="px-4 pt-6 pb-6 fade-in-up">
            {/* Header */}
            <div className="mb-6">
                <span className="section-label">Selected Works</span>
                <div className="h-px bg-bg-border mt-3" />
            </div>

            <div className="space-y-6">
                {experiences.map((exp, idx) => (
                    <div key={idx} className="project-card relative overflow-hidden">
                        {/* Corner accent */}
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent-primary via-progress-fill to-transparent opacity-80" />

                        <div className="pl-3">
                            {/* Role & Company */}
                            <div className="flex items-start justify-between mb-1">
                                <div>
                                    <h3 className="font-sans text-sm font-semibold text-text-primary">{exp.role}</h3>
                                    <p className="font-sans text-xs text-accent-primary">{exp.company}</p>
                                </div>
                                <span className="text-[9px] font-sans border border-bg-border text-text-muted px-2 py-0.5 rounded tracking-wider">
                                    {exp.type}
                                </span>
                            </div>

                            {/* Meta info */}
                            <div className="flex flex-wrap gap-3 mt-2 mb-3">
                                <span className="flex items-center gap-1 font-sans text-[10px] text-text-muted">
                                    <Calendar size={9} />
                                    {exp.duration}
                                </span>
                                <span className="flex items-center gap-1 font-sans text-[10px] text-text-muted">
                                    <MapPin size={9} />
                                    {exp.location}
                                </span>
                            </div>

                            {/* Description */}
                            <p className="font-sans text-xs text-text-secondary mb-3 leading-relaxed">
                                {exp.description}
                            </p>

                            {/* Achievements */}
                            <div className="mb-3 space-y-1.5">
                                <span className="font-sans text-[10px] text-text-muted tracking-wider">IMPACT</span>
                                {exp.achievements.map((ach, i) => (
                                    <div key={i} className="flex gap-2">
                                        <span className="text-accent-primary text-xs mt-0.5 flex-shrink-0">›</span>
                                        <p className="font-sans text-xs text-text-secondary leading-relaxed">{ach}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Tech stack */}
                            <div className="flex flex-wrap gap-1.5">
                                {exp.tech.map((t) => (
                                    <span key={t} className="tech-pill">{t}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Divider */}
            <div className="glow-line my-8" />

            {/* Education */}
            <div className="mb-4">
                <span className="section-label">Education</span>
            </div>
            <div className="project-card relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent-primary via-progress-fill to-transparent opacity-80" />
                <div className="pl-3">
                    <h3 className="font-sans text-sm font-semibold text-text-primary">
                        B.Tech, Computer Science & Engineering — CGPA 9.28/10
                    </h3>
                    <p className="font-sans text-xs text-accent-primary mb-1">Srinivas University Institute of Engineering and Technology · Mukkā, Mangalore</p>
                    <span className="flex items-center gap-1 font-sans text-[10px] text-text-muted">
                        <Calendar size={9} />
                        2021 – 2025
                    </span>
                    <p className="font-sans text-xs text-text-secondary mt-2">
                    Pre-University: 82% (2019 – 2021) · Hindu PU College, Shirva, Udupi<br />
                    SSLC: 83.5% (2018 – 2019) · Mahalakshmi English Medium School, Uchila, Udupi
                    </p>
                </div>
            </div>
        </div>
    )
}
