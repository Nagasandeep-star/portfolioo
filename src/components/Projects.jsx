import { Github, ExternalLink, Code, Brain, Bus, FileText, Database, Server, Globe, Cpu } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Doctor Appointment System',
    description: 'A full-stack doctor appointment booking application with user authentication, doctor management, appointment scheduling, and administration features. Built with a modern tech stack for seamless healthcare appointment management.',
    longDescription: [
      'User authentication with secure login/register system',
      'Doctor profile management and availability scheduling',
      'Real-time appointment booking and management',
      'Admin dashboard for system oversight',
      'Responsive design for all devices',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/Nagasandeep-star/doctor-appointment-system',
    liveUrl: 'https://doctor-appointment-system-azure.vercel.app',
    featured: true,
    category: 'Full-Stack',
    icons: {
      main: Code,
      tech: [Github, Database, Server, Globe],
    },
  },
  {
    id: 2,
    title: 'Emotion Detection Using NLP',
    description: 'An NLP-based emotion classification system using BERT transformer model. Analyzes text input and identifies emotions with high accuracy. Demonstrates practical application of transformer models in natural language processing.',
    longDescription: [
      'BERT-based emotion classification model',
      'Multi-class emotion detection (joy, sadness, anger, fear, surprise, etc.)',
      'Text preprocessing and tokenization pipeline',
      'Model fine-tuning on emotion datasets',
      'REST API for inference',
    ],
    techStack: ['Python', 'BERT', 'NLP', 'Machine Learning'],
    githubUrl: 'https://github.com/Nagasandeep-star/Emotion-Detection-BERT',
    liveUrl: null,
    featured: true,
    category: 'AI/ML',
    icons: {
      main: Brain,
      tech: [Github, Cpu],
    },
  },
  {
    id: 3,
    title: 'Online Bus Ticket Booking System',
    description: 'A comprehensive online bus booking application with seat selection, booking management, JWT-based authentication, and role-based access control. Features real-time seat availability and prevents duplicate bookings.',
    longDescription: [
      'Interactive seat selection with visual layout',
      'JWT-based authentication and authorization',
      'Role-based access control (Admin/User)',
      'Real-time seat availability updates',
      'Duplicate booking prevention system',
      'Booking history and management',
    ],
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    githubUrl: 'https://github.com/Nagasandeep-star/bus-ticket-booking-system',
    liveUrl: null,
    featured: false,
    category: 'Full-Stack',
    icons: {
      main: Bus,
      tech: [Github, Database, Server, Globe],
    },
  },
  {
    id: 4,
    title: 'File Automation System',
    description: 'A Python-based file management and automation tool for file operations, organization, renaming, and exception handling. Simplifies repetitive file management tasks with robust error handling.',
    longDescription: [
      'Automated file organization by type/date',
      'Batch file renaming with patterns',
      'Duplicate file detection and removal',
      'Exception handling for robust operations',
      'Configurable automation rules',
      'Cross-platform compatibility',
    ],
    techStack: ['Python'],
    githubUrl: 'https://github.com/Nagasandeep-star/file-automation-system-python',
    liveUrl: null,
    featured: false,
    category: 'Automation',
    icons: {
      main: FileText,
      tech: [Github, Cpu],
    },
  },
]

const TechIconMap = {
  'React.js': Globe,
  'Node.js': Server,
  'Express.js': Server,
  'MongoDB': Database,
  'Python': Code,
  'BERT': Brain,
  'NLP': Brain,
  'Machine Learning': Brain,
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 lg:py-32 bg-dark-900/30"
      aria-labelledby="projects-title"
    >
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 id="projects-title" className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            A selection of projects showcasing my skills in full-stack development, AI/ML, and automation.
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className={`card-hover relative ${project.featured ? 'gradient-border' : ''}`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="card">
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="badge badge-primary">{project.category}</span>
                      {project.featured && (
                        <span className="badge bg-amber-500/10 text-amber-400 border-amber-500/20">
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center">
                        <project.icons.main className="w-6 h-6 text-primary-400" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-dark-50">{project.title}</h3>
                        <p className="text-dark-400 text-sm mt-1">
                          {project.techStack.slice(0, 3).join(' · ')}{project.techStack.length > 3 ? ` +${project.techStack.length - 3} more` : ''}
                        </p>
                      </div>
                    </div>

                    <p className="text-dark-300 leading-relaxed mb-6">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-6" role="list" aria-label="Technologies used">
                      {project.techStack.map((tech) => {
                        const TechIcon = TechIconMap[tech] || Code
                        return (
                          <span
                            key={tech}
                            className="badge badge-primary flex items-center gap-1.5"
                          >
                            <TechIcon className="w-3 h-3" aria-hidden="true" />
                            {tech}
                          </span>
                        )
                      })}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary group flex items-center gap-2"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        Code
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary group flex items-center gap-2"
                          aria-label={`View ${project.title} live demo`}
                        >
                          Live Demo
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-4">
                    <div className="bg-dark-950 rounded-xl p-4 border border-dark-700">
                      <h4 className="text-sm font-semibold text-dark-50 mb-4 flex items-center gap-2">
                        <Code className="w-4 h-4 text-primary-400" aria-hidden="true" />
                        Key Features
                      </h4>
                      <ul className="space-y-3" role="list">
                        {project.longDescription.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start gap-3 text-sm text-dark-400">
                            <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0" aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href="https://github.com/Nagasandeep-star"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost group inline-flex items-center gap-2"
          >
            <Github className="w-5 h-5" aria-hidden="true" />
            View All Projects on GitHub
            <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}