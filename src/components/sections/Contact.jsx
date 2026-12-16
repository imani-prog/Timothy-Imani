import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    const formData = new FormData(e.target)
    const accessKey = import.meta.env.WEB3FORMS_ACCESS_KEY

    if (!accessKey) {
      setStatus('error')
      return
    }

    formData.append('access_key', accessKey)

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const result = await res.json()
      if (result.success) {
        setStatus('sent')
        e.target.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="bg-white font-serif text-slate-900">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl text-orange-600 font-bold tracking-tight">Contact Me</h2>
          <p className="mt-4 text-base sm:text-lg font-semibold text-slate-600">
            Let&apos;s talk about software engineering &amp; building great products.
          </p>
        </div>

        <form onSubmit={handleSubmit} aria-busy={status === 'sending'} className="space-y-5 border border-gray-200  p-5 sm:p-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <input
                id="fullName"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="w-full rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-700 focus:border-transparent bg-white px-4 py-3 text-sm text-slate-900 transition"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-700 focus:border-transparent outline-none transition"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="mb-2 block text-sm font-medium text-slate-700">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="Project inquiry"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-700 focus:border-transparent outline-none transition"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              required
              placeholder="Tell me a little about your project..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-700 focus:border-transparent text-slate-900 outline-none transition"
            />
          </div>

          <div className="pt-2 flex flex-col items-center gap-3">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="rounded-full bg-orange-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-800 disabled:opacity-60"
            >
              {status === 'sending' ? 'SENDING...' : 'SUBMIT'}
            </button>

            {status === 'sending' && (
              <p role="status" aria-live="polite" className="text-sm text-slate-600">
                Sending your message...
              </p>
            )}
            {status === 'sent' && (
              <p role="status" aria-live="polite" className="text-sm text-green-600 font-medium">
                Message sent — I&apos;ll get back to you soon!
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="text-sm text-red-600 font-medium">
                Something went wrong. Please email me at{' '}
                <a className="underline" href="mailto:timothyimani128@gmail.com">
                  timothyimani128@gmail.com
                </a>
                .
              </p>
            )}
          </div>
        </form>

        <div className="mt-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            <a href="https://github.com/imani-prog" target="_blank" rel="noreferrer" aria-label="GitHub" className="group relative flex shrink-0 items-center justify-center p-1 transition hover:scale-105">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                alt=""
                aria-hidden="true"
                className="h-7 w-7 object-contain sm:h-9 sm:w-9"
              />
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                GitHub
              </span>
            </a>
            <a href="https://wa.me/+254743669252" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="group relative flex shrink-0 items-center justify-center p-1 transition hover:scale-105">
              <img
                src="https://cdn.simpleicons.org/whatsapp/25D366"
                alt=""
                aria-hidden="true"
                className="h-7 w-7 object-contain sm:h-9 sm:w-9"
              />
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                WhatsApp
              </span>
            </a>
            <a href="https://www.linkedin.com/in/timothy-imani-5677ba253" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="group relative flex shrink-0 items-center justify-center p-1 transition hover:scale-105">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                alt=""
                aria-hidden="true"
                className="h-7 w-7 object-contain sm:h-9 sm:w-9"
              />
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                LinkedIn
              </span>
            </a>
            <a href="https://x.com/Imani_dvp" target="_blank" rel="noreferrer" aria-label="Twitter" className="group relative flex shrink-0 items-center justify-center p-1 transition hover:scale-105">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/twitter/twitter-original.svg"
                alt=""
                aria-hidden="true"
                className="h-7 w-7 object-contain sm:h-9 sm:w-9"
              />
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                X / Twitter
              </span>
            </a>
            <a href="https://www.reddit.com/user/KindlyAd3304/" target="_blank" rel="noreferrer" aria-label="Reddit" className="group relative flex shrink-0 items-center justify-center transition hover:scale-105">
              <img
                src="https://cdn.simpleicons.org/reddit/FF4500"
                alt=""
                aria-hidden="true"
                className="h-7 w-7 object-contain sm:h-9 sm:w-9"
              />
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                Reddit
              </span>
            </a>
            <a href="https://t.me/Gladiator_CTO" target="_blank" rel="noreferrer" aria-label="Telegram" className="group relative flex shrink-0 items-center justify-center p-1 transition hover:scale-105">
              <img
                src="https://cdn.simpleicons.org/telegram/26A5E4"
                alt=""
                aria-hidden="true"
                className="h-7 w-7 object-contain sm:h-9 sm:w-9"
              />
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                Telegram
              </span>
            </a>

            <a href="https://medium.com/@timothyimani128" target="_blank" rel="noreferrer" aria-label="Medium" className="group relative flex shrink-0 items-center justify-center p-1 transition hover:scale-105">
              <img
                src="https://cdn.simpleicons.org/medium/000000"
                alt=""
                aria-hidden="true"
                className="h-7 w-7 object-contain sm:h-9 sm:w-9"
              />
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                Medium
              </span>
            </a>
          </div>
        </div>

      </div>

    </section>
  )
}