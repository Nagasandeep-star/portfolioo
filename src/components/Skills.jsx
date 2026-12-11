import { Code, Layout, Server, Database, Brain, Wrench, Github, Cpu, Globe } from 'lucide-react'

const skillsCategories = [
  {
    icon: Code,
    title: 'Programming Languages',
    color: 'primary',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'Java', level: 85 },
      { name: 'JavaScript', level: 88 },
    ],
  },
  {
    icon: Layout,
    title: 'Frontend',
    color: 'blue',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 90 },
      { name: 'Tailwind CSS', level: 88 },
    ],
  },
  {
    icon: Server,
    title: 'Backend',
    color: 'emerald',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 85 },
    ],
  },
  {
    icon: Database,
    title: 'Database',
    color: 'amber',
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'MySQL', level: 80 },
    ],
  },
  {
    icon: Brain,
    title: 'AI/ML',
    color: 'purple',
    skills: [
      { name: 'NLP', level: 80 },
      { name: 'BERT', level: 78 },
      { name: 'Machine Learning', level: 75 },
    ],
  },
  {
    icon: Wrench,
    title: 'Tools & Platforms',
    color: 'rose',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'GitHub', level: 90 },
      { name: 'VS Code', level: 95 },
    ],
  },
]

const colorClasses = {
  primary: 'text-primary-400 bg-primary-500/10 border-primary-500/20',
  blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  rose: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 lg:py-32"
      aria-labelledby="skills-title"
    >
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 id="skills-title" className="section-title">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">
            Technologies and tools I work with to build modern, scalable applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsCategories.map((category, index) => (
            <div
              key={category.title}
              className="card-hover"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="card h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClasses[category.color]}`}>
                    <category.icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-dark-50">{category.title}</h3>
                </div>
                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} style={{ animationDelay: `${skillIndex * 50}ms` }}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-dark-300">{skill.name}</span>
                        <span className="text-sm font-medium text-dark-500">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-1000 ease-out ${colorClasses[category.color].replace('text-', 'bg-').replace(' bg-', ' bg-').replace(' border-', ' ')}`}
                          style={{ width: `${skill.level}%` }}
                          role="progressbar"
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${skill.name} proficiency`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="text-xl font-semibold text-dark-50 text-center mb-8">Other Technologies & Concepts</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'REST APIs',
              'JWT Authentication',
              'Role-Based Access Control',
              'Responsive Design',
              'Git Workflow',
              'Debugging',
              'Problem Solving',
              'Agile Methodology',
              'Data Structures',
              'Algorithms',
              'OOP Concepts',
              'Software Design Patterns',
            ].map((tech) => (
              <span
                key={tech}
                className="badge badge-primary px-3 py-1 text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}