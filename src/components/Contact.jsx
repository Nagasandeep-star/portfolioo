import { useState } from 'react'
import { Mail, Linkedin, Github, Send, CheckCircle, AlertCircle, Loader2, MapPin, Phone } from 'lucide-react'

const formFields = [
  {
    name: 'name',
    label: 'Full Name',
    type: 'text',
    placeholder: 'Your name',
    required: true,
    icon: 'user',
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'your@email.com',
    required: true,
    icon: 'mail',
  },
  {
    name: 'subject',
    label: 'Subject',
    type: 'text',
    placeholder: 'Project inquiry, collaboration, etc.',
    required: true,
    icon: 'tag',
  },
  {
    name: 'message',
    label: 'Message',
    type: 'textarea',
    placeholder: 'Tell me about your project or how I can help...',
    required: true,
    rows: 5,
    icon: 'message',
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle, submitting, success, error
  const [submitMessage, setSubmitMessage] = useState('')

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    else if (formData.message.trim().length < 20) newErrors.message = 'Message must be at least 20 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setStatus('submitting')
    setSubmitMessage('')

    try {
      // Simulate form submission - replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // In production, you would send to a backend service like:
      // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })
      // Or use a service like Formspree, EmailJS, Netlify Forms, etc.

      setStatus('success')
      setSubmitMessage('Thank you for your message! I\'ll get back to you soon.')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setStatus('error')
      setSubmitMessage('Something went wrong. Please try again or contact me directly.')
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'nagasandeep@example.com',
      description: 'Feel free to reach out anytime',
      href: 'mailto:nagasandeep@example.com',
    },
    {
      icon: Linkedin,
      title: 'LinkedIn',
      value: 'linkedin.com/in/thiruveedula-naga-sandeep',
      description: 'Connect with me professionally',
      href: 'https://linkedin.com/in/thiruveedula-naga-sandeep',
    },
    {
      icon: Github,
      title: 'GitHub',
      value: 'github.com/Nagasandeep-star',
      description: 'Check out my code and projects',
      href: 'https://github.com/Nagasandeep-star',
    },
  ]

  return (
    <section
      id="contact"
      className="py-20 lg:py-32 bg-dark-900/30"
      aria-labelledby="contact-title"
    >
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 id="contact-title" className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((item, index) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="card h-full text-center">
                <div className="w-14 h-14 bg-primary-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-primary-400" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-dark-50 mb-1">{item.title}</h3>
                <p className="text-primary-400 text-sm font-medium mb-2">{item.value}</p>
                <p className="text-dark-500 text-xs">{item.description}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="card">
            <h3 className="text-xl font-semibold text-dark-50 mb-6 text-center">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {formFields.map((field) => (
                <div key={field.name}>
                  <label htmlFor={field.name} className="label">
                    {field.label} <span className="text-primary-400" aria-hidden="true">*</span>
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      id={field.name}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      rows={field.rows}
                      placeholder={field.placeholder}
                      required={field.required}
                      className={`input-field ${errors[field.name] ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : ''}`}
                      aria-invalid={errors[field.name] ? 'true' : 'false'}
                      aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                    />
                  ) : (
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required={field.required}
                      className={`input-field ${errors[field.name] ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : ''}`}
                      aria-invalid={errors[field.name] ? 'true' : 'false'}
                      aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                    />
                  )}
                  {errors[field.name] && (
                    <p id={`${field.name}-error`} className="mt-1.5 text-sm text-red-400 flex items-center gap-1" role="alert">
                      <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-primary w-full group"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </>
                )}
              </button>

              {(status === 'success' || status === 'error') && (
                <div
                  className={`flex items-center gap-2 p-4 rounded-lg ${
                    status === 'success'
                      ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                      : 'bg-red-500/10 border border-red-500/20 text-red-400'
                  }`}
                  role="alert"
                >
                  {status === 'success' ? (
                    <CheckCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                  )}
                  <p className="text-sm">{submitMessage}</p>
                </div>
              )}

              <p className="text-center text-sm text-dark-500">
                By submitting this form, you agree to receive a response via email.
              </p>
            </form>
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="glass-dark inline-flex items-center gap-4 px-8 py-4 rounded-xl">
            <div className="flex items-center gap-2 text-dark-400">
              <Mail className="w-5 h-5" aria-hidden="true" />
              <span className="text-sm">Prefer email?</span>
            </div>
            <a
              href="mailto:nagasandeep@example.com"
              className="link font-medium"
            >
              nagasandeep@example.com
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}