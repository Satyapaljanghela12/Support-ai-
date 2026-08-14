'use client'
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from "motion/react"
import { useRouter } from 'next/navigation'
import axios from 'axios'

function DashboardClient({ ownerId }: { ownerId: string }) {
  const navigate = useRouter()
  const [businessName, setBusinessName] = useState("")
  const [supportEmail, setSupportEmail] = useState("")
  const [knowledge, setKnowledge] = useState("")
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleSettings = async () => {
    setLoading(true)
    try {
      await axios.post("/api/settings", { ownerId, businessName, supportEmail, knowledge })
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (ownerId) {
      const handleGetDetails = async () => {
        try {
          const result = await axios.post("/api/settings/get", { ownerId })
          setBusinessName(result.data?.businessName || "")
          setSupportEmail(result.data?.supportEmail || "")
          setKnowledge(result.data?.knowledge || "")
        } catch (error) {
          console.log(error)
        } finally {
          setFetching(false)
        }
      }
      handleGetDetails()
    }
  }, [ownerId])

  const embedCode = `<script
  src="${typeof window !== 'undefined' ? window.location.origin : ''}/chatBot.js"
  data-owner-id="${ownerId}"
  data-api-url="${typeof window !== 'undefined' ? window.location.origin : ''}/api/chat"
></script>`

  const handleCopy = () => {
    navigator.clipboard.writeText(embedCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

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

          <span className='text-xs text-zinc-600 tracking-widest uppercase hidden md:block'>... / Dashboard ...</span>

          <button
            onClick={() => navigate.push("/embed")}
            className='flex items-center gap-2 px-4 py-1.5 border border-white/15 rounded text-xs text-zinc-400 hover:text-white hover:border-white/40 transition tracking-widest uppercase'
          >
            Embed →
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
          <p className='text-xs text-zinc-600 tracking-widest uppercase mb-4'>... / Chatbot Settings ...</p>
          <h1 className='text-5xl md:text-6xl font-bold tracking-tighter leading-none'>Configure</h1>
          <p className='mt-4 text-xs text-zinc-500 max-w-md leading-relaxed'>
            Manage your AI chatbot's knowledge and business details. Changes take effect immediately.
          </p>
        </motion.div>

        {fetching ? (
          <div className='flex items-center gap-3 text-xs text-zinc-600'>
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1 }}
            >
              ●
            </motion.span>
            Loading settings...
          </div>
        ) : (
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/8'>

            {/* Left col — Business details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className='lg:col-span-2 bg-[#0c0c0c] p-10'
            >
              {/* Section label */}
              <p className='text-[10px] text-zinc-600 tracking-widest uppercase mb-8'>01 / Business Details</p>

              <div className='space-y-6 mb-12'>
                <div>
                  <label className='text-[10px] text-zinc-500 tracking-widest uppercase block mb-2'>Business Name</label>
                  <input
                    type="text"
                    className='w-full bg-transparent border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-zinc-700 focus:outline-none focus:border-white/30 transition'
                    placeholder='e.g. Acme Store'
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                  />
                </div>
                <div>
                  <label className='text-[10px] text-zinc-500 tracking-widest uppercase block mb-2'>Support Email</label>
                  <input
                    type="text"
                    className='w-full bg-transparent border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-zinc-700 focus:outline-none focus:border-white/30 transition'
                    placeholder='support@yourbusiness.com'
                    value={supportEmail}
                    onChange={(e) => setSupportEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Knowledge base */}
              <p className='text-[10px] text-zinc-600 tracking-widest uppercase mb-2'>02 / Knowledge Base</p>
              <p className='text-xs text-zinc-600 mb-4 leading-relaxed'>
                Add FAQs, policies, delivery info, pricing — anything the bot should know.
              </p>
              <textarea
                className='w-full h-56 bg-transparent border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-zinc-700 focus:outline-none focus:border-white/30 transition resize-none leading-relaxed'
                placeholder={`• Refund policy: 30-day returns\n• Delivery: 3–5 working days\n• COD available\n• Support hours: 9am–6pm Mon–Sat`}
                value={knowledge}
                onChange={(e) => setKnowledge(e.target.value)}
              />

              {/* Save */}
              <div className='mt-8 flex items-center gap-6'>
                <button
                  disabled={loading}
                  onClick={handleSettings}
                  className='px-6 py-2.5 bg-white text-black text-xs font-bold tracking-widest uppercase rounded hover:bg-zinc-200 transition disabled:opacity-40'
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>

                <AnimatePresence>
                  {saved && (
                    <motion.span
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className='text-xs text-green-500 tracking-widest uppercase'
                    >
                      ✓ Saved
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Right col — Info + Embed */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className='bg-[#0c0c0c] p-10 flex flex-col gap-10'
            >
              {/* Owner ID */}
              <div>
                <p className='text-[10px] text-zinc-600 tracking-widest uppercase mb-4'>Owner ID</p>
                <div className='border border-white/8 rounded p-3'>
                  <p className='text-[11px] text-zinc-400 break-all leading-relaxed'>{ownerId}</p>
                </div>
                <p className='mt-2 text-[10px] text-zinc-600 leading-relaxed'>
                  Use this ID in your embed script to connect the chatbot to your account.
                </p>
              </div>

              {/* Status */}
              <div>
                <p className='text-[10px] text-zinc-600 tracking-widest uppercase mb-4'>Status</p>
                <div className='space-y-3'>
                  {[
                    { label: "Business Name", value: businessName },
                    { label: "Support Email", value: supportEmail },
                    { label: "Knowledge Base", value: knowledge },
                  ].map((item) => (
                    <div key={item.label} className='flex items-center justify-between border-b border-white/5 pb-3'>
                      <span className='text-[10px] text-zinc-600 tracking-widest uppercase'>{item.label}</span>
                      <span className={`text-[10px] tracking-widest uppercase ${item.value ? 'text-green-500' : 'text-zinc-700'}`}>
                        {item.value ? '● Set' : '○ Empty'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick embed */}
              <div>
                <p className='text-[10px] text-zinc-600 tracking-widest uppercase mb-4'>Quick Embed</p>
                <div className='bg-[#111] border border-white/8 rounded p-4'>
                  <pre className='text-[10px] text-zinc-500 leading-loose whitespace-pre-wrap break-all'>{embedCode}</pre>
                </div>
                <button
                  onClick={handleCopy}
                  className='mt-3 w-full py-2 border border-white/10 rounded text-[10px] tracking-widest uppercase text-zinc-500 hover:text-white hover:border-white/30 transition'
                >
                  {copied ? '✓ Copied' : 'Copy Embed Code'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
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

export default DashboardClient
