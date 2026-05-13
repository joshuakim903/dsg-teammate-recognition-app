'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const CATEGORIES = [
  { id: 'ABOVE_BEYOND',   icon: '🏆', label: 'Above & Beyond' },
  { id: 'TEAM_PLAYER',    icon: '🤝', label: 'Team Player' },
  { id: 'PROBLEM_SOLVER', icon: '💡', label: 'Problem Solver' },
  { id: 'DSG_VALUES',     icon: '❤️',  label: 'DSG Values' },
  { id: 'CUSTOMER_FIRST', icon: '🚀', label: 'Customer First' },
]

interface Teammate {
  id: string
  firstName: string
  lastInitial: string
  department: string
  kudosReceived: number
  badges: { badgeType: string }[]
}

function Avatar({ tm }: { tm: Teammate }) {
  return (
    <div className="w-8 h-8 rounded-full bg-[#006554] flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
      {tm.firstName[0]}{tm.lastInitial}
    </div>
  )
}

function SearchField({
  label, placeholder, selected, onSelect, onClear, exclude,
}: {
  label: string
  placeholder: string
  selected: Teammate | null
  onSelect: (tm: Teammate) => void
  onClear: () => void
  exclude?: string
}) {
  const [q, setQ] = useState('')
  const [results, setResults] = useState<Teammate[]>([])
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => {
    if (!q.trim()) { setResults([]); return }
    fetch(`/api/teammates?q=${encodeURIComponent(q)}`)
      .then(r => r.json())
      .then(data => setResults(data.filter((t: Teammate) => t.id !== exclude)))
  }, [q, exclude])

  if (selected) {
    return (
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#006554] mb-1">{label}</p>
        <div className="flex items-center gap-3 bg-[#006554]/10 border border-[#006554]/30 rounded-lg px-3 py-2">
          <Avatar tm={selected} />
          <span className="text-gray-900 font-semibold text-sm">{selected.firstName} {selected.lastInitial}.</span>
          <span className="text-gray-500 text-xs">{selected.department}</span>
          <button onClick={onClear} className="ml-auto text-gray-400 hover:text-gray-700 text-lg leading-none">&times;</button>
        </div>
      </div>
    )
  }

  return (
    <div ref={ref} className="relative">
      <p className="text-xs font-bold uppercase tracking-widest text-[#006554] mb-1">{label}</p>
      <input
        value={q}
        onChange={e => { setQ(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-[#006554] bg-white"
      />
      {open && results.length > 0 && (
        <div className="absolute z-10 top-full mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {results.map(tm => (
            <button
              key={tm.id}
              onMouseDown={() => { onSelect(tm); setQ(''); setOpen(false) }}
              className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 text-left"
            >
              <Avatar tm={tm} />
              <div>
                <p className="text-gray-900 font-medium text-sm">{tm.firstName} {tm.lastInitial}.</p>
                <p className="text-gray-500 text-xs">{tm.department} · {tm.kudosReceived} kudos</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function GivePage() {
  const router = useRouter()
  const [giver, setGiver] = useState<Teammate | null>(null)
  const [recipient, setRecipient] = useState<Teammate | null>(null)
  const [category, setCategory] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [submitResult, setSubmitResult] = useState<any>(null)
  const [error, setError] = useState('')
  const [countdown, setCountdown] = useState(5)

  useEffect(() => {
    if (!done) return
    const interval = setInterval(() => {
      setCountdown(c => { if (c <= 1) { router.push('/'); return 0 } return c - 1 })
    }, 1000)
    return () => clearInterval(interval)
  }, [done, router])

  async function handleSubmit() {
    if (!recipient || !category) return
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/kudos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ giverId: giver?.id ?? null, recipientId: recipient.id, category, message }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error ?? 'Something went wrong'); return }
      setSubmitResult(data)
      setDone(true)
    } finally {
      setSubmitting(false)
    }
  }

  const confettiColors = ['#006554', '#f59e0b', '#00836b', '#fbbf24', '#ffffff']
  const confettiPieces = done
    ? Array.from({ length: 28 }, (_, i) => ({
        id: i,
        color: confettiColors[i % confettiColors.length],
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 1.5}s`,
        duration: `${2 + Math.random() * 2}s`,
        size: `${6 + Math.random() * 8}px`,
      }))
    : []

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col">
      <header className="bg-[#006554] px-6 py-3 flex items-center justify-between">
        <Link href="/" className="text-green-200 hover:text-white text-xs uppercase tracking-wider transition-colors">
          ← Kudos Wall
        </Link>
        <div className="flex items-center gap-2">
          <div className="border-2 border-white px-2 py-0.5">
            <span className="font-display text-white text-base leading-none">DICK&apos;S</span>
          </div>
          <span className="text-white text-xs font-bold uppercase tracking-wider">Kudos</span>
        </div>
        <div className="w-24" />
      </header>

      <main className="flex-1 flex items-start justify-center pt-8 px-4 pb-8">
        <div className="w-full max-w-md">

          {/* SUCCESS */}
          {done && submitResult && (
            <div className="animate-fade-in text-center">
              {confettiPieces.map(p => (
                <div key={p.id} className="confetti-piece rounded-sm"
                  style={{ left: p.left, top: '-20px', width: p.size, height: p.size, backgroundColor: p.color, animationDuration: p.duration, animationDelay: p.delay }}
                />
              ))}
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <div className="text-5xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Kudos Sent!</h2>
                <p className="text-gray-600 mb-1">
                  {CATEGORIES.find(c => c.id === submitResult.category)?.icon}{' '}
                  <span className="font-semibold text-gray-900">{CATEGORIES.find(c => c.id === submitResult.category)?.label}</span>
                </p>
                <p className="text-gray-600 text-sm mb-4">
                  for <span className="font-semibold text-gray-900">{submitResult.recipient?.firstName} {submitResult.recipient?.lastInitial}.</span>
                </p>
                {submitResult.message && <p className="text-gray-500 italic text-sm mb-4">"{submitResult.message}"</p>}
                <div className="bg-[#006554]/10 rounded-xl px-4 py-3 inline-block">
                  <p className="text-[#006554] font-bold text-lg">+10 points earned 🌟</p>
                </div>
                <p className="text-gray-400 text-xs mt-6">Returning to home in {countdown}s...</p>
              </div>
            </div>
          )}

          {/* FORM */}
          {!done && (
            <div className="animate-fade-in bg-white rounded-2xl shadow-sm p-6 space-y-5">
              <h1 className="text-xl font-bold text-gray-900">Give a Teammate Kudos</h1>

              <SearchField
                label="Your name (optional)"
                placeholder="Search your name..."
                selected={giver}
                onSelect={setGiver}
                onClear={() => setGiver(null)}
                exclude={recipient?.id}
              />

              <SearchField
                label="Recognizing *"
                placeholder="Search teammate name..."
                selected={recipient}
                onSelect={setRecipient}
                onClear={() => setRecipient(null)}
                exclude={giver?.id}
              />

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#006554] mb-2">Category *</p>
                <div className="grid grid-cols-5 gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setCategory(cat.id === category ? '' : cat.id)}
                      className={`flex flex-col items-center gap-1 p-2 rounded-lg border-2 transition-all text-center ${
                        category === cat.id
                          ? 'border-[#006554] bg-[#006554]/10'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <span className="text-xl">{cat.icon}</span>
                      <span className="text-gray-700 text-xs leading-tight">{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#006554] mb-1">Message (optional)</p>
                <textarea
                  value={message}
                  onChange={e => setMessage(e.target.value.slice(0, 140))}
                  placeholder="Tell them why they're awesome..."
                  rows={2}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 placeholder-gray-400 text-sm resize-none focus:outline-none focus:border-[#006554]"
                />
                <p className="text-xs text-gray-400 text-right">{message.length}/140</p>
              </div>

              {error && <p className="text-red-600 text-sm text-center">{error}</p>}

              <button
                onClick={handleSubmit}
                disabled={!recipient || !category || submitting}
                className="w-full bg-[#006554] hover:bg-[#004d3e] disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg text-sm uppercase tracking-wider transition-colors"
              >
                {submitting ? 'Sending...' : 'Send Kudos 🎉'}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
