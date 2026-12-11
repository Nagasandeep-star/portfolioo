import { useState, useEffect } from 'react'
import { Menu, X, Download, Github, Linkedin } from 'lucide-react'
import { scrollToSection } from '../utils/scroll'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ scrolled }) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    )

    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const handleNavClick = (href) => {
    setIsOpen(false)
    scrollToSection(href)
  }

  const handleResumeDownload = () => {
    const link = document.createElement('a')
    link.href = '/resume.pdf'
    link.download = 'Thiruveedula_Naga_Sandeep_Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-950/80 backdrop-blur-md border-b border-dark-700 shadow-lg'
          : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a
            href="#home"
            className="text-xl font-bold text-dark-50 hover:text-primary-400 transition-colors"
            aria-label="Go to homepage"
          >
            Naga Sandeep
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(item.href)
                }}
                className={`relative text-sm font-medium transition-colors duration-200 ${
                  activeSection === item.href.replace('#', '')
                    ? 'text-primary-400'
                    : 'text-dark-300 hover:text-primary-400'
                }`}
              >
                {item.label}
                {activeSection === item.href.replace('#', '') && (
                  <span
                    className="absolute bottom-[-6px] left-0 right-0 h-0.5 bg-primary-400 rounded-full"
                    aria-hidden="true"
                  />
                )}
              </a>
            ))}
            <button
              onClick={handleResumeDownload}
              className="btn-primary group"
              aria-label="Download resume"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Resume
            </button>
          </div>

          <div className="flex items-center gap-4 lg:hidden">
            <button
              onClick={handleResumeDownload}
              className="btn-ghost p-2"
              aria-label="Download resume"
            >
              <Download className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="btn-ghost p-2"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden py-4 border-t border-dark-700 animate-slide-down">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.href)
                  }}
                  className={`text-base font-medium transition-colors duration-200 px-2 py-1 ${
                    activeSection === item.href.replace('#', '')
                      ? 'text-primary-400'
                      : 'text-dark-300 hover:text-primary-400'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={handleResumeDownload}
                className="btn-primary w-full mt-2"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download Resume
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}