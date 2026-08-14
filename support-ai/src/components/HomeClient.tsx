'use client'
import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from "motion/react"
import axios from 'axios'
import { useRouter } from 'next/navigation'

function HomeClient({ email }: { email: string }) {
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const popupRef = useRef<HTMLDivElement>(null)
  const navigate = useRouter()
  const firstLetter = email ? email[0].toUpperCase() : ""

  const handleLogin = () => {
    setLoading(true)
    window.location.href = "/api/auth/login"
  }

  const handleLogOut = async () => {
    try {
      await axios.get("/api/auth/logout")
      window.location.href = "/"
    } catch (e) { console.log(e) }
  }

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(e.target as Node))
        setOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  const features = [
    { label: "01", title: "Embed", desc: "Single script tag. Works on any HTML page, no build step needed." },
    { label: "02", title: "Configure", desc: "Set your business name, email, and knowledge from the dashboard." },
    { label: "03", title: "Respond", desc: "AI answers only from your knowledge. No hallucinations, no off-topic replies." },
    { label: "04", title: "Scale", desc: "Handle thousands of conversations simultaneously, zero extra cost." },
  ]

  return (
    <div className='min-h-screen bg-[#0c0c0c] text-white font-mono overflow-x-hidden'>

      {/* Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className='fixed top-0 left-0 w-full z-50 border-b border-white/10'
        style={{ background: 'rgba(10,10,10,0.92)', backdropFilter: 'blur(20px)' }}
      >
        <div className='max-w-6xl mx-auto px-6 h-16 flex items-center justify-between'>

          {/* Logo */}
          <div className='flex items-center gap-2.5'>
            <div className='w-6 h-6 rounded border border-white/20 flex items-center justify-center'>
              <span className='text-[10px] font-bold text-white'>S</span>
            </div>
            <span className='text-sm font-semibold text-white tracking-wide'>Support<span className='text-zinc-500'>.ai</span></span>
          </div>

          {/* Links */}
          <div className='hidden md:flex items-center gap-1'>
            {["Features", "How", "Embed"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className='px-4 py-1.5 rounded text-xs text-zinc-400 hover:text-white hover:bg-white/6 transition-all tracking-widest uppercase'
              >
                {link}
              </a>
            ))}
          </div>

          {/* Auth */}
          {email ? (
            <div className='relative' ref={popupRef}>
              <button
                onClick={() => setOpen(!open)}
                className='w-8 h-8 rounded border border-white/20 bg-white/5 flex items-center justify-center text-xs font-bold text-white hover:bg-white/10 hover:border-white/40 transition'
              >{firstLetter}</button>
              <AnimatePresence>
                {open && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className='absolute right-0 mt-2 w-44 bg-[#111] border border-white/10 rounded-lg overflow-hidden shadow-2xl'
                  >
                    <div className='px-4 py-2.5 border-b border-white/5'>
                      <p className='text-[10px] text-zinc-600 truncate uppercase tracking-widest'>Account</p>
                    </div>
                    <button className='w-full text-left px-4 py-2.5 text-xs text-zinc-300 hover:bg-white/5 transition' onClick={() => navigate.push("/dashboard")}>Dashboard</button>
                    <button className='w-full text-left px-4 py-2.5 text-xs text-red-500 hover:bg-white/5 transition' onClick={handleLogOut}>Logout</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              disabled={loading}
              className='flex items-center gap-2 px-4 py-1.5 bg-white text-black text-xs font-bold tracking-widest uppercase rounded hover:bg-zinc-200 transition disabled:opacity-40'
            >
              {loading ? "..." : "Login →"}
            </button>
          )}
        </div>
      </motion.nav>

      {/* Hero */}
      <section className='pt-36 pb-24 px-6 border-b border-white/8'>
        <div className='max-w-6xl mx-auto'>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className='text-xs text-zinc-600 tracking-widest uppercase mb-10'
          >
            ... / About product ...
          </motion.p>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-16 items-end'>
            {/* Left — Big type */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1 className='text-[72px] md:text-[96px] font-bold leading-[0.9] tracking-tighter text-white' style={{ fontFamily: 'inherit' }}>
                AI<br />Support
              </h1>
              <p className='mt-8 text-xs text-zinc-500 leading-relaxed max-w-xs tracking-wide'>
                The task is to <em className='text-white not-italic'>embed intelligent customer support</em> into
                any website. Instant, accurate, and fully controlled by you.
              </p>
            </motion.div>

            {/* Right — Chat card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className='border border-white/10 rounded-lg overflow-hidden bg-[#111]'>
                <div className='border-b border-white/8 px-4 py-3 flex items-center justify-between'>
                  <span className='text-[10px] text-zinc-500 tracking-widest uppercase'>Live Preview</span>
                  <div className='flex gap-1.5'>
                    <span className='w-2 h-2 rounded-full bg-white/10' />
                    <span className='w-2 h-2 rounded-full bg-white/10' />
                    <span className='w-2 h-2 rounded-full bg-white/20' />
                  </div>
                </div>
                <div className='p-4 space-y-3'>
                  {[
                    { from: 'user', text: 'Do you offer refunds?' },
                    { from: 'ai', text: 'Yes — full refund within 30 days, no questions asked.' },
                    { from: 'user', text: 'What are shipping times?' },
                    { from: 'ai', text: 'Standard 5–7 days. Express available for $9.99.' },
                  ].map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 + i * 0.35 }}
                      className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <span className={`text-xs px-3 py-2 rounded max-w-[80%] leading-relaxed ${
                        m.from === 'user'
                          ? 'bg-white text-black'
                          : 'bg-white/8 text-zinc-300 border border-white/8'
                      }`}>
                        {m.text}
                      </span>
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.2 }}
                    className='flex gap-1 pl-1'
                  >
                    {[0,1,2].map(i => (
                      <motion.span
                        key={i}
                        className='w-1 h-1 rounded-full bg-zinc-600'
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                      />
                    ))}
                  </motion.div>
                </div>
              </div>

              <div className='mt-6 flex gap-3'>
                {email ? (
                  <button
                    onClick={() => navigate.push("/dashboard")}
                    className='flex items-center gap-2 px-5 py-2.5 bg-white text-black text-xs font-bold tracking-widest uppercase rounded hover:bg-zinc-200 transition'
                  >
                    Dashboard →
                  </button>
                ) : (
                  <button
                    onClick={handleLogin}
                    disabled={loading}
                    className='flex items-center gap-2 px-5 py-2.5 bg-white text-black text-xs font-bold tracking-widest uppercase rounded hover:bg-zinc-200 transition disabled:opacity-40'
                  >
                    {loading ? "..." : "Get Started →"}
                  </button>
                )}
                <a
                  href="#how"
                  className='px-5 py-2.5 border border-white/15 text-xs text-zinc-400 tracking-widest uppercase rounded hover:border-white/40 hover:text-zinc-200 transition'
                >
                  Learn More
                </a>
              </div>
            </motion.div>
          </div>

          {/* Big tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className='mt-20 overflow-hidden'
          >
            <p className='text-[60px] md:text-[120px] font-bold text-white/5 tracking-tighter leading-none select-none whitespace-nowrap'>
              Customer Support
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className='py-24 px-6 border-b border-white/8'>
        <div className='max-w-6xl mx-auto'>
          <p className='text-xs text-zinc-600 tracking-widest uppercase mb-16'>... / Features ...</p>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-px bg-white/8'>
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className='bg-[#0c0c0c] p-10 hover:bg-[#111] transition-colors'
              >
                <span className='text-[10px] text-zinc-600 tracking-widest'>{f.label}</span>
                <h3 className='mt-4 text-2xl font-bold tracking-tight'>{f.title}</h3>
                <p className='mt-3 text-xs text-zinc-500 leading-relaxed max-w-xs'>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works — timeline style */}
      <section id="how" className='py-24 px-6 border-b border-white/8'>
        <div className='max-w-6xl mx-auto'>
          <p className='text-xs text-zinc-600 tracking-widest uppercase mb-16'>... / How it works ...</p>

          <div className='space-y-0'>
            {[
              { year: "Step 01", role: "Sign Up", detail: "Create an account using Google or email via Scalekit auth." },
              { year: "Step 02", role: "Configure", detail: "Add business info and knowledge to your dashboard." },
              { year: "Step 03", role: "Embed", detail: "Paste one script tag into any website." },
              { year: "Step 04", role: "Done", detail: "Your AI support bot is live. Zero maintenance." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className='flex items-center justify-between border-t border-white/8 py-6 group cursor-default hover:bg-white/2 px-2 transition-colors'
              >
                <div className='flex items-center gap-12'>
                  <span className='text-xs text-zinc-600 w-16 shrink-0'>{item.year}</span>
                  <span className='text-lg font-bold tracking-tight'>{item.role}</span>
                </div>
                <span className='text-xs text-zinc-500 max-w-xs text-right hidden md:block'>{item.detail}</span>
                <span className='text-zinc-700 group-hover:text-white transition text-lg ml-6'>→</span>
              </motion.div>
            ))}
            <div className='border-t border-white/8' />
          </div>
        </div>
      </section>

      {/* Embed section */}
      <section id="embed" className='py-24 px-6 border-b border-white/8'>
        <div className='max-w-6xl mx-auto'>
          <p className='text-xs text-zinc-600 tracking-widest uppercase mb-16'>... / Embed ...</p>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-16 items-center'>
            <div>
              <h2 className='text-4xl md:text-5xl font-bold tracking-tight leading-tight'>
                One line.<br />Any site.
              </h2>
              <p className='mt-6 text-xs text-zinc-500 leading-relaxed max-w-sm'>
                No npm. No frameworks. No build pipeline.
                Works on plain HTML, WordPress, Webflow — anything with a{' '}
                <code className='text-zinc-300'>&lt;body&gt;</code> tag.
              </p>
            </div>

            <div className='bg-[#111] border border-white/8 rounded-lg overflow-hidden'>
              <div className='flex items-center gap-2 px-4 py-3 border-b border-white/8'>
                <div className='flex gap-1.5'>
                  <span className='w-2.5 h-2.5 rounded-full bg-white/10' />
                  <span className='w-2.5 h-2.5 rounded-full bg-white/10' />
                  <span className='w-2.5 h-2.5 rounded-full bg-white/15' />
                </div>
                <span className='text-[10px] text-zinc-600 ml-2 tracking-widest'>index.html</span>
              </div>
              <div className='p-6'>
                <pre className='text-xs text-zinc-400 leading-loose overflow-x-auto whitespace-pre-wrap'>
{`<script
  src="https://your-app.vercel.app/chatBot.js"
  data-owner-id="your_owner_id"
  data-api-url="https://your-app.vercel.app/api/chat"
></script>`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className='py-32 px-6'>
        <div className='max-w-6xl mx-auto text-center'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className='text-xs text-zinc-600 tracking-widest uppercase mb-8'>... / Get started ...</p>
            <h2 className='text-[60px] md:text-[100px] font-bold tracking-tighter leading-none mb-12'>
              Start Now
            </h2>
            {email ? (
              <button
                onClick={() => navigate.push("/dashboard")}
                className='px-8 py-3 bg-white text-black text-xs font-bold tracking-widest uppercase rounded hover:bg-zinc-200 transition'
              >
                Open Dashboard →
              </button>
            ) : (
              <button
                onClick={handleLogin}
                disabled={loading}
                className='px-8 py-3 bg-white text-black text-xs font-bold tracking-widest uppercase rounded hover:bg-zinc-200 transition disabled:opacity-40'
              >
                {loading ? "..." : "Create Free Account →"}
              </button>
            )}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className='border-t border-white/8 py-8 px-6'>
        <div className='max-w-6xl mx-auto flex items-center justify-between'>
          <span className='text-xs text-zinc-600 tracking-widest uppercase'>Support.ai</span>
          <span className='text-xs text-zinc-700'>&copy; {new Date().getFullYear()}</span>
          <div className='flex gap-8 text-[10px] text-zinc-600 tracking-widest uppercase'>
            <a href="#features" className='hover:text-zinc-400 transition'>Features</a>
            <a href="#how" className='hover:text-zinc-400 transition'>How</a>
            <a href="#embed" className='hover:text-zinc-400 transition'>Embed</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomeClient
