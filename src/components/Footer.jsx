import { Github, Linkedin, Mail, ArrowUp, Code, Heart } from 'lucide-react'
import { scrollToSection } from '../utils/scroll'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-900/50 border-t border-dark-700" role="contentinfo">
      <div className="section-container py-12 lg:py-16">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-1">
            <a href="#home" className="text-xl font-bold text-dark-50 hover:text-primary-400 transition-colors inline-block mb-4">
              Naga Sandeep
            </a>
            <p className="text-dark-400 text-sm leading-relaxed mb-6 max-w-xs">
              Aspiring Software Developer passionate about building real-world applications with modern technologies.
              Full-stack development, AI/ML enthusiast, and continuous learner.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/Nagasandeep-star"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-400 hover:text-primary-400 transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com/in/thiruveedula-naga-sandeep"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-400 hover:text-primary-400 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="mailto:nagasandeep@example.com"
                className="text-dark-400 hover:text-primary-400 transition-colors duration-200"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-sm font-semibold text-dark-50 uppercase tracking-wider mb-4">Quick Links</h4>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact'].map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollToSection(`#${link.toLowerCase()}`)}
                      className="text-dark-400 hover:text-primary-400 transition-colors duration-200 text-sm font-medium flex items-center gap-2"
                    >
                      <Code className="w-4 h-4" aria-hidden="true" />
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-sm font-semibold text-dark-50 uppercase tracking-wider mb-4">Connect</h4>
            <p className="text-dark-400 text-sm leading-relaxed mb-6">
              Always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <a
              href="mailto:nagasandeep@example.com"
              className="btn-primary inline-flex items-center gap-2 w-fit"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Let's Talk
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-dark-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-dark-500 text-sm">
              © {currentYear} Thiruveedula Naga Sandeep. All rights reserved.
            </p>
            <p className="text-dark-500 text-sm flex items-center gap-2">
              Built with
              <Code className="w-4 h-4" aria-hidden="true" />
              React, Vite & Tailwind CSS
              <Heart className="w-4 h-4 text-red-500" aria-hidden="true" />
            </p>
            <button
              onClick={() => scrollToSection('#home')}
              className="btn-ghost p-2 rounded-full hover:bg-dark-800"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}