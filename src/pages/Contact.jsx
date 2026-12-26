import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react'
import { SITE_INFO } from '../data/siteData'
import { SplitHeading, RevealBlock } from '../components/Motion'
import Footer from '../components/Footer'

export default function Contact() {
  const location = useLocation()
  const prefilled = location.state?.selectedSubject || ''

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: prefilled || 'Website Development',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  // Routes inquiry directly to gswebit23@gmail.com via mailto & shows confirmation
  const handleSubmit = (e) => {
    e.preventDefault()
    const mailSubject = encodeURIComponent(`[GS Web IT] ${form.subject} — ${form.name}`)
    const mailBody = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nTopic: ${form.subject}\n\nMessage:\n${form.message}`
    )
    window.location.href = `mailto:${SITE_INFO.routeEmail}?subject=${mailSubject}&body=${mailBody}`
    setSubmitted(true)
  }

  return (
    <div>
      <section className="relative pt-16 sm:pt-24 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="orb w-[28rem] h-[28rem] -top-20 left-1/3 bg-[#1f4fd1]/12 dark:bg-[#3b82f6]/18" aria-hidden="true" />
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <RevealBlock immediate delay={0.05}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f4fd1] dark:text-[#60a5fa] mb-4">
                Contact
              </p>
            </RevealBlock>
            <SplitHeading
              as="h1"
              immediate
              delay={0.12}
              className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
            >
              Let's build your next website.
            </SplitHeading>
            <RevealBlock immediate delay={0.25}>
              <p className="mt-4 text-lg text-[#6e6e73] dark:text-zinc-400 leading-relaxed">
                Reach out directly at{' '}
                <a
                  href={`mailto:${SITE_INFO.routeEmail}?subject=GS%20Web%20IT%20Inquiry`}
                  className="text-[#1f4fd1] dark:text-[#60a5fa] font-semibold hover:underline"
                >
                  {SITE_INFO.displayEmail}
                </a>{' '}
                or share your project details below.
              </p>
            </RevealBlock>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Card */}
            <RevealBlock className="lg:col-span-5 glass-card rounded-[2rem] p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                  Direct studio contact
                </h2>
                <p className="mt-2 text-sm text-[#6e6e73] dark:text-zinc-400 leading-relaxed">
                  You speak directly with the GS Web IT team—honest guidance, clear pricing, and fast responses.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-black/8 dark:border-white/10">
                <a
                  href={`mailto:${SITE_INFO.routeEmail}?subject=GS%20Web%20IT%20Inquiry`}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-black/[0.025] dark:bg-white/[0.05] hover:bg-[#1f4fd1]/8 dark:hover:bg-[#3b82f6]/15 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#1f4fd1]/10 dark:bg-[#3b82f6]/20 text-[#1f4fd1] dark:text-[#60a5fa] flex items-center justify-center shrink-0">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6e6e73] dark:text-zinc-400">Support Email</p>
                    <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white">
                      {SITE_INFO.displayEmail}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-black/[0.025] dark:bg-white/[0.05]">
                  <div className="w-10 h-10 rounded-xl bg-[#1f4fd1]/10 dark:bg-[#3b82f6]/20 text-[#1f4fd1] dark:text-[#60a5fa] flex items-center justify-center shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6e6e73] dark:text-zinc-400">Phone</p>
                    <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white">
                      {SITE_INFO.phones.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-black/[0.025] dark:bg-white/[0.05]">
                  <div className="w-10 h-10 rounded-xl bg-[#c2410c]/10 dark:bg-[#f97316]/20 text-[#c2410c] dark:text-[#fb923c] flex items-center justify-center shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6e6e73] dark:text-zinc-400">Studio Location</p>
                    <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white">
                      {SITE_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </RevealBlock>

            {/* Right Glassmorphic Contact Form */}
            <RevealBlock delay={0.12} className="lg:col-span-7 glass-card rounded-[2rem] p-8 sm:p-10">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-semibold text-[#1d1d1f] dark:text-white">
                    Opening your email draft
                  </h3>
                  <p className="text-sm text-[#6e6e73] dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
                    Your inquiry is routed to our inbox at{' '}
                    <span className="font-semibold text-[#1d1d1f] dark:text-white">{SITE_INFO.routeEmail}</span>.
                    You can also reach us anytime via{' '}
                    <span className="font-semibold text-[#1f4fd1] dark:text-[#60a5fa]">{SITE_INFO.displayEmail}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 inline-flex items-center px-5 py-2.5 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-sm font-medium text-[#1d1d1f] dark:text-white cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-[#1d1d1f] dark:text-zinc-200 mb-2">
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full rounded-2xl px-4 py-3 text-sm bg-white/80 dark:bg-white/[0.06] text-[#1d1d1f] dark:text-white placeholder:text-[#6e6e73] dark:placeholder:text-zinc-500 border border-black/10 dark:border-white/12 focus:border-[#1f4fd1] dark:focus:border-[#60a5fa] focus:ring-2 focus:ring-[#1f4fd1]/15 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#1d1d1f] dark:text-zinc-200 mb-2">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full rounded-2xl px-4 py-3 text-sm bg-white/80 dark:bg-white/[0.06] text-[#1d1d1f] dark:text-white placeholder:text-[#6e6e73] dark:placeholder:text-zinc-500 border border-black/10 dark:border-white/12 focus:border-[#1f4fd1] dark:focus:border-[#60a5fa] focus:ring-2 focus:ring-[#1f4fd1]/15 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-semibold text-[#1d1d1f] dark:text-zinc-200 mb-2">
                      Topic / Template / Plan
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="e.g. Vilux Web Design, Customize Template"
                      className="w-full rounded-2xl px-4 py-3 text-sm bg-white/80 dark:bg-white/[0.06] text-[#1d1d1f] dark:text-white placeholder:text-[#6e6e73] dark:placeholder:text-zinc-500 border border-black/10 dark:border-white/12 focus:border-[#1f4fd1] dark:focus:border-[#60a5fa] focus:ring-2 focus:ring-[#1f4fd1]/15 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-[#1d1d1f] dark:text-zinc-200 mb-2">
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your goals, timeline, or preferred style..."
                      className="w-full rounded-2xl px-4 py-3 text-sm bg-white/80 dark:bg-white/[0.06] text-[#1d1d1f] dark:text-white placeholder:text-[#6e6e73] dark:placeholder:text-zinc-500 border border-black/10 dark:border-white/12 focus:border-[#1f4fd1] dark:focus:border-[#60a5fa] focus:ring-2 focus:ring-[#1f4fd1]/15 outline-none transition-all resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-sheen w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1d1f] dark:bg-white hover:bg-[#1f4fd1] dark:hover:bg-[#3b82f6] text-white dark:text-[#111114] dark:hover:text-white py-3.5 px-6 text-sm font-semibold shadow-lg transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                  >
                    Send message
                    <Send className="w-4 h-4" />
                  </button>
                  <p className="text-[11px] text-center text-[#6e6e73] dark:text-zinc-400">
                    Inquiries submitted here are routed securely to {SITE_INFO.routeEmail}.
                  </p>
                </form>
              )}
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Contact Page Rule: Global Footer ONLY (NO CTA section) */}
      <Footer />
    </div>
  )
}
