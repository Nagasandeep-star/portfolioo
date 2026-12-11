
import { useState, useEffect } from 'react'
import { Github, Linkedin, Mail, ArrowRight, Brain, Zap, Globe } from 'lucide-react'
import { scrollToSection } from '../utils/scroll'

const typingTexts = [
  'Full-Stack Developer',
  'Software Developer',
  'React Developer',
  'AI/ML Enthusiast',
]

export default function Hero() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const currentText = typingTexts[currentTextIndex]
    let timeout

    if (isDeleting) {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(currentText.slice(0, displayText.length - 1))
        }, 50)
      } else {
        setIsDeleting(false)
        setCurrentTextIndex((prev) => (prev + 1) % typingTexts.length)
      }
    } else {
      if (displayText.length < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentText.slice(0, displayText.length + 1))
        }, 100)
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true)
        }, 2000)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentTextIndex, mounted])

  const handleCTAClick = (href) => {
    scrollToSection(href)
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 lg:pt-20"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-purple-500/10" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-500/5 via-transparent to-transparent" aria-hidden="true" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} aria-hidden="true" />

      <div className="section-container relative z-10 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="animate-slide-up">
            <p className="text-primary-400 text-sm sm:text-base font-medium mb-4 animate-fade-in">
              Hi, I'm <span className="text-dark-50 font-semibold">Naga Sandeep</span>
            </p>

            <h1
              id="hero-title"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark-50 leading-tight mb-6 animate-slide-up"
              style={{ animationDelay: '100ms' }}
            >
              Aspiring <span className="gradient-text">Software Developer</span>
            </h1>

            <p className="text-lg sm:text-xl text-dark-400 mb-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
              Information Technology Student at Vignan's Lara Institute of Technology and Science
            </p>

            <div className="h-10 mb-8 animate-slide-up" style={{ animationDelay: '300ms' }}>
              <span className="text-lg sm:text-xl font-medium text-dark-300">
                {mounted ? displayText : 'Full-Stack Developer'}
                <span className="relative ml-1 inline-block w-0.5 h-6 bg-primary-400 animate-blink" aria-hidden="true" />
              </span>
            </div>

            <p className="text-dark-300 max-w-xl mb-8 animate-slide-up" style={{ animationDelay: '400ms' }}>
              Passionate about building real-world applications with modern technologies.
              Skilled in full-stack development, problem-solving, and exploring emerging technologies
              like AI/ML and NLP to create impactful solutions.
            </p>

            <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '500ms' }}>
              <button
                onClick={() => handleCTAClick('#projects')}
                className="btn-primary group"
              >
                View Projects
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>

              <button
                onClick={() => handleCTAClick('#contact')}
                className="btn-secondary"
              >
                Contact Me
              </button>
            </div>

            <div className="flex items-center gap-6 mt-10 animate-slide-up" style={{ animationDelay: '600ms' }}>
              <a
                href="https://github.com/Nagasandeep-star"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-400 hover:text-primary-400 transition-colors duration-200"
                aria-label="GitHub profile"
              >
                <Github className="w-6 h-6" aria-hidden="true" />
              </a>

              <a
                href="https://linkedin.com/in/thiruveedula-naga-sandeep"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-400 hover:text-primary-400 transition-colors duration-200"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="w-6 h-6" aria-hidden="true" />
              </a>

              <a
                href="mailto:nagasandeep@example.com"
                className="text-dark-400 hover:text-primary-400 transition-colors duration-200"
                aria-label="Email me"
              >
                <Mail className="w-6 h-6" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* RIGHT PROFILE IMAGE */}
          <div className="relative animate-slide-right" style={{ animationDelay: '200ms' }}>
            <div className="relative">

              <div className="aspect-square max-w-md mx-auto relative">

                <div
                  className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-3xl blur-2xl"
                  aria-hidden="true"
                />

                <div className="relative bg-dark-900/50 backdrop-blur-md border border-dark-700 rounded-3xl p-1 shadow-2xl">

                  <div className="bg-dark-950 rounded-2xl aspect-square flex items-center justify-center overflow-hidden">

                    <img
                      src="/profile.png"
                      alt="Thiruveedula Naga Sandeep"
                      className="w-full h-full object-cover object-top rounded-2xl hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        console.error('Profile image failed to load:', e.target.src)
                      }}
                    />

                  </div>
                </div>
              </div>

              {/* FULL STACK CARD */}
              <div className="absolute -bottom-6 -left-6 lg:-bottom-8 lg:-left-8 animate-bounce-slow" aria-hidden="true">
                <div className="glass-dark p-4 rounded-xl shadow-xl border-primary-500/20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-primary-400" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-dark-50 font-semibold">Full-Stack</p>
                      <p className="text-dark-400 text-sm">Development</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI ML CARD */}
              <div className="absolute -top-4 -right-4 lg:-top-6 lg:-right-6 animate-bounce-slow" style={{ animationDelay: '0.5s' }} aria-hidden="true">
                <div className="glass-dark p-4 rounded-xl shadow-xl border-purple-500/20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                      <Brain className="w-6 h-6 text-purple-400" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-dark-50 font-semibold">AI/ML & NLP</p>
                      <p className="text-dark-400 text-sm">Enthusiast</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WEB DEVELOPMENT CARD */}
              <div className="absolute bottom-1/2 -right-10 lg:-right-12 animate-bounce-slow" style={{ animationDelay: '1s' }} aria-hidden="true">
                <div className="glass-dark p-4 rounded-xl shadow-xl border-emerald-500/20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                      <Globe className="w-6 h-6 text-emerald-400" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-dark-50 font-semibold">Web</p>
                      <p className="text-dark-400 text-sm">Applications</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* SCROLL DOWN ICON */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg
          className="w-6 h-6 text-dark-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
