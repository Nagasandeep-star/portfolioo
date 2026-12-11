import { GraduationCap, Award, BookOpen, Target, Calendar, MapPin, Code } from 'lucide-react'

const education = [
  {
    degree: 'B.Tech in Information Technology',
    institution: "Vignan's Lara Institute of Technology and Science",
    location: 'Vadlamudi, Guntur, Andhra Pradesh',
    period: '2023 – 2027',
    cgpa: '8.3',
    description: 'Pursuing Bachelor of Technology in Information Technology with focus on software development, data structures, algorithms, database systems, and emerging technologies.',
    highlights: [
      'Relevant Coursework: Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, Software Engineering, Web Technologies',
      'Active participant in coding competitions and hackathons',
      'Member of technical clubs and developer community',
      'Projects: Full-stack applications, AI/ML implementations, Automation tools',
    ],
  },
]

const achievements = [
  {
    icon: Award,
    title: 'Academic Excellence',
    description: 'Maintained consistent academic performance with 8.3 CGPA throughout the program.',
  },
  {
    icon: Target,
    title: 'Project Development',
    description: 'Successfully built 4+ full-stack and AI/ML projects demonstrating practical application of theoretical knowledge.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    description: 'Actively learning emerging technologies including AI/ML, NLP, Cloud Computing, and System Design.',
  },
  {
    icon: Code,
    title: 'Open Source Contribution',
    description: 'Contributing to open-source projects and maintaining public repositories on GitHub.',
  },
]

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 lg:py-32"
      aria-labelledby="education-title"
    >
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 id="education-title" className="section-title">
            Education & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="section-subtitle">
            My academic journey and key accomplishments that shaped my development career.
          </p>
        </div>

        <div className="max-w-3xl mx-auto mb-16">
          {education.map((edu, index) => (
            <div
              key={index}
              className="relative"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative pl-8 lg:pl-12">
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-primary-500/20 lg:left-4" aria-hidden="true" />
                <div className="relative card-hover">
                  <div className="card relative">
                    <div className="absolute -left-3 lg:-left-7 top-6 w-6 h-6 lg:w-8 lg:h-8 bg-primary-500 rounded-full border-4 border-dark-950 flex items-center justify-center z-10" aria-hidden="true">
                      <GraduationCap className="w-3 h-3 lg:w-4 lg:h-4 text-dark-950" aria-hidden="true" />
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 lg:w-14 lg:h-14 bg-primary-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="w-6 h-6 lg:w-7 lg:h-7 text-primary-400" aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <h3 className="text-xl lg:text-2xl font-bold text-dark-50">{edu.degree}</h3>
                          <span className="badge badge-primary">{edu.cgpa} CGPA</span>
                        </div>
                        <p className="text-lg text-primary-400 font-medium mb-2">{edu.institution}</p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-dark-400 mb-4">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" aria-hidden="true" />
                            {edu.period}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-4 h-4" aria-hidden="true" />
                            {edu.location}
                          </span>
                        </div>
                        <p className="text-dark-300 leading-relaxed mb-6">{edu.description}</p>

                        <div className="space-y-3">
                          {edu.highlights.map((highlight, hIndex) => (
                            <div key={hIndex} className="flex items-start gap-3 p-3 bg-dark-950/50 rounded-lg border border-dark-700">
                              <BookOpen className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                              <p className="text-sm text-dark-300 leading-relaxed">{highlight}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.title}
              className="card-hover"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="card h-full text-center">
                <div className="w-14 h-14 bg-primary-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-7 h-7 text-primary-400" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-dark-50 mb-2">{achievement.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{achievement.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}