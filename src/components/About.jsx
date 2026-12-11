import { Code, BookOpen, Rocket, Target } from 'lucide-react'

const aboutData = [
  {
    icon: Code,
    title: 'Full-Stack Development',
    description: 'Building scalable web applications using modern frameworks like React.js, Node.js, and Express.js with MongoDB for data persistence.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    description: 'Constantly expanding knowledge in emerging technologies, currently exploring AI/ML, NLP with BERT, and advanced backend architectures.',
  },
  {
    icon: Rocket,
    title: 'Problem Solving',
    description: 'Passionate about tackling complex challenges and transforming ideas into functional, user-centric applications with clean code.',
  },
  {
    icon: Target,
    title: 'Career Focus',
    description: 'Seeking opportunities as a Software Developer to contribute to innovative projects while growing technically and professionally.',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-20 lg:py-32 bg-dark-900/30"
      aria-labelledby="about-title"
    >
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 id="about-title" className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            Get to know more about my background, interests, and what drives me as a developer.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="card-hover">
            <div className="card">
              <p className="text-dark-300 leading-relaxed mb-6">
                I'm <strong className="text-dark-50">Thiruveedula Naga Sandeep</strong>, an aspiring Software Developer currently pursuing my
                B.Tech in Information Technology at Vignan's Lara Institute of Technology and Science (2023-2027) with a CGPA of 8.3.
              </p>
              <p className="text-dark-300 leading-relaxed mb-6">
                My journey in technology began with a curiosity about how things work behind the scenes. This led me to explore programming,
                where I discovered the joy of creating solutions that solve real problems. I specialize in full-stack development, building
                end-to-end applications from intuitive user interfaces to robust backend systems.
              </p>
              <p className="text-dark-300 leading-relaxed mb-6">
                Throughout my academic journey, I've worked on diverse projects including a Doctor Appointment System, an NLP-based Emotion
                Detection system using BERT, an Online Bus Ticket Booking platform, and a File Automation System in Python. These experiences
                have strengthened my problem-solving abilities and deepened my understanding of software architecture.
              </p>
              <p className="text-dark-300 leading-relaxed">
                I'm passionate about clean code, modern development practices, and continuous learning. When I'm not coding, I enjoy exploring
                new technologies, contributing to open-source projects, and staying updated with the latest industry trends.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {aboutData.map((item, index) => (
              <div key={item.title} className="card-hover" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="card h-full">
                  <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-primary-400" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-dark-50 mb-2">{item.title}</h3>
                  <p className="text-dark-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="card-hover">
            <div className="card text-center">
              <p className="text-3xl sm:text-4xl font-bold gradient-text">8.3</p>
              <p className="text-dark-400 mt-1">CGPA</p>
            </div>
          </div>
          <div className="card-hover">
            <div className="card text-center">
              <p className="text-3xl sm:text-4xl font-bold gradient-text">4+</p>
              <p className="text-dark-400 mt-1">Projects Built</p>
            </div>
          </div>
          <div className="card-hover">
            <div className="card text-center">
              <p className="text-3xl sm:text-4xl font-bold gradient-text">10+</p>
              <p className="text-dark-400 mt-1">Technologies</p>
            </div>
          </div>
          <div className="card-hover">
            <div className="card text-center">
              <p className="text-3xl sm:text-4xl font-bold gradient-text">2027</p>
              <p className="text-dark-400 mt-1">Graduation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}