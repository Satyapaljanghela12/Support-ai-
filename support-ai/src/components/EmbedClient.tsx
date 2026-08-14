'use client'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { motion, AnimatePresence } from "motion/react"

function EmbedClient({ ownerId }: { ownerId: string }) {
  const navigate = useRouter()
  const [copied, setCopied] = useState(false)

  const appUrl = typeof window !== 'undefined' ? window.location.origin : ''

  const embedCode = `<script
  src="${appUrl}/chatBot.js"
  data-owner-id="${ownerId}"
  data-api-url="${appUrl}/api/chat"
></script>`

  const copyCode = () => {
    navigator.clipboard.writeText(embedCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const steps = [
    { n: "01", text: `Copy the embed script above` },
    { n: "02", text: `Paste it before the closing </body> tag` },
    { n: "03", text: `Reload your website — the chatbot is live` },
  ]

  return (
    <div className='min-h-screen bg-[#0c0c0c] text-white font-mono'>

      {/* Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className='fixed top-0 left-0 w-full z-50 border-b border-white/10'
        style={{ background: 'rgba(10,10,10,0.92)', backdropFilter: 'blur(20px)' }}
      >
        <div className='max-w-6xl mx-auto px-6 h-16 flex items-center justify-between'>
          <button
            onClick={() => navigate.push("/")}
            className='flex items-center gap-2.5 hover:opacity-70 transition'
          >
            <div className='w-6 h-6 rounded border border-white/20 flex items-center justify-center'>
              <span className='text-[10px] font-bold text-white'>S</span>
            </div>
            <span className='text-sm font-semibold text-white tracking-wide'>Support<span className='text-zinc-500'>.ai</span></span>
          </button>

          <span className='text-xs text-zinc-600 tracking-widest uppercase hidden md:block'>... / Embed ...</span>

          <button
            onClick={() => navigate.push("/dashboard")}
            className='flex items-center gap-2 px-4 py-1.5 border border-white/15 rounded text-xs text-zinc-400 hover:text-white hover:border-white/40 transition tracking-widest uppercase'
          >
            ← Dashboard
          </button>
        </div>
      </motion.nav>

      {/* Main */}
      <div className='max-w-6xl mx-auto px-6 pt-32 pb-20'>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className='mb-16'
        >
          <p className='text-xs text-zinc-600 tracking-widest uppercase mb-4'>... / Embed Chatbot ...</p>
          <h1 className='text-5xl md:text-6xl font-bold tracking-tighter leading-none'>Embed</h1>
          <p className='mt-4 text-xs text-zinc-500 max-w-md leading-relaxed'>
            Copy the script below and paste it before the{' '}
            <code className='text-zinc-300'>&lt;/body&gt;</code> tag of any website.
          </p>
        </motion.div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/8'>

          {/* Left — Code + Steps */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className='lg:col-span-2 bg-[#0c0c0c] p-10'
          >
            <p className='text-[10px] text-zinc-600 tracking-widest uppercase mb-6'>01 / Script Tag</p>

            {/* Code block */}
            <div className='bg-[#111] border border-white/8 rounded-lg overflow-hidden mb-10'>
              <div className='flex items-center justify-between px-4 py-3 border-b border-white/8'>
                <div className='flex items-center gap-2'>
                  <span className='w-2.5 h-2.5 rounded-full bg-white/10' />
                  <span className='w-2.5 h-2.5 rounded-full bg-white/10' />
                  <span className='w-2.5 h-2.5 rounded-full bg-white/15' />
                  <span className='ml-2 text-[10px] text-zinc-600 tracking-widest'>index.html</span>
                </div>
                <button
                  onClick={copyCode}
                  className='flex items-center gap-1.5 px-3 py-1 border border-white/10 rounded text-[10px] tracking-widest uppercase text-zinc-500 hover:text-white hover:border-white/30 transition'
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className='text-green-500'
                      >
                        ✓ Copied
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        Copy
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
              <div className='p-6'>
                <pre className='text-xs text-zinc-400 leading-loose overflow-x-auto whitespace-pre-wrap'>
                  <span className='text-zinc-600'>&lt;</span>
                  <span className='text-zinc-300'>script</span>
                  {'\n  '}
                  <span className='text-zinc-500'>src</span>
                  <span className='text-zinc-600'>=</span>
                  <span className='text-zinc-400'>"{appUrl}/chatBot.js"</span>
                  {'\n  '}
                  <span className='text-zinc-500'>data-owner-id</span>
                  <span className='text-zinc-600'>=</span>
                  <span className='text-zinc-400'>"{ownerId}"</span>
                  {'\n  '}
                  <span className='text-zinc-500'>data-api-url</span>
                  <span className='text-zinc-600'>=</span>
                  <span className='text-zinc-400'>"{appUrl}/api/chat"</span>
                  {'\n'}
                  <span className='text-zinc-600'>&gt;&lt;/</span>
                  <span className='text-zinc-300'>script</span>
                  <span className='text-zinc-600'>&gt;</span>
                </pre>
              </div>
            </div>

            {/* Steps */}
            <p className='text-[10px] text-zinc-600 tracking-widest uppercase mb-6'>02 / Instructions</p>
            <div className='space-y-0'>
              {steps.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className='flex items-center gap-8 border-t border-white/8 py-5 hover:bg-white/2 transition-colors px-2'
                >
                  <span className='text-xs text-zinc-700 w-6 shrink-0'>{s.n}</span>
                  <span className='text-sm text-zinc-300'>{s.text}</span>
                </motion.div>
              ))}
              <div className='border-t border-white/8' />
            </div>
          </motion.div>

          {/* Right — Preview */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className='bg-[#0c0c0c] p-10 flex flex-col'
          >
            <p className='text-[10px] text-zinc-600 tracking-widest uppercase mb-6'>03 / Live Preview</p>
            <p className='text-xs text-zinc-600 mb-6 leading-relaxed'>
              This is how the chatbot appears on your website.
            </p>

            {/* Browser mockup */}
            <div className='border border-white/8 rounded-lg overflow-hidden flex-1 flex flex-col'>
              {/* Browser bar */}
              <div className='flex items-center gap-2 px-4 py-3 border-b border-white/8 bg-[#111]'>
                <span className='w-2 h-2 rounded-full bg-white/10' />
                <span className='w-2 h-2 rounded-full bg-white/10' />
                <span className='w-2 h-2 rounded-full bg-white/15' />
                <div className='ml-3 flex-1 bg-white/5 rounded px-3 py-1'>
                  <span className='text-[10px] text-zinc-600'>your-website.com</span>
                </div>
              </div>

              {/* Page content */}
              <div className='relative flex-1 min-h-64 p-5 bg-[#0e0e0e]'>
                {/* Fake page lines */}
                <div className='space-y-2 mb-4'>
                  <div className='h-2 bg-white/5 rounded w-3/4' />
                  <div className='h-2 bg-white/5 rounded w-1/2' />
                  <div className='h-2 bg-white/5 rounded w-2/3' />
                </div>
                <div className='grid grid-cols-2 gap-2 mb-4'>
                  <div className='h-12 bg-white/3 rounded border border-white/5' />
                  <div className='h-12 bg-white/3 rounded border border-white/5' />
                </div>
                <div className='space-y-1.5'>
                  <div className='h-1.5 bg-white/4 rounded w-full' />
                  <div className='h-1.5 bg-white/4 rounded w-5/6' />
                  <div className='h-1.5 bg-white/4 rounded w-3/4' />
                </div>

                {/* Chatbox */}
                <div className='absolute bottom-14 right-3 w-44 bg-[#111] border border-white/10 rounded-lg overflow-hidden shadow-2xl'>
                  <div className='bg-white/5 border-b border-white/8 px-3 py-2 flex justify-between items-center'>
                    <span className='text-[10px] text-zinc-300 tracking-widest uppercase'>Support</span>
                    <span className='text-[10px] text-zinc-600'>╳</span>
                  </div>
                  <div className='p-2.5 space-y-2'>
                    <div className='bg-white/8 text-zinc-300 text-[9px] px-2.5 py-1.5 rounded leading-relaxed'>
                      Hi! How can I help?
                    </div>
                    <div className='bg-white text-black text-[9px] px-2.5 py-1.5 rounded ml-auto w-fit leading-relaxed'>
                      Return policy?
                    </div>
                    <div className='bg-white/8 text-zinc-300 text-[9px] px-2.5 py-1.5 rounded leading-relaxed'>
                      30-day hassle-free returns.
                    </div>
                  </div>
                </div>

                {/* FAB */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className='absolute bottom-4 right-4 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg cursor-pointer text-sm'
                >
                  🗨️
                </motion.div>
              </div>
            </div>

            {/* Owner ID */}
            <div className='mt-6 border border-white/8 rounded p-4'>
              <p className='text-[10px] text-zinc-600 tracking-widest uppercase mb-2'>Your Owner ID</p>
              <p className='text-[10px] text-zinc-400 break-all leading-relaxed'>{ownerId}</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className='border-t border-white/8 py-8 px-6'>
        <div className='max-w-6xl mx-auto flex items-center justify-between'>
          <span className='text-xs text-zinc-700 tracking-widest uppercase'>Support.ai</span>
          <span className='text-xs text-zinc-700'>&copy; {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  )
}

export default EmbedClient
