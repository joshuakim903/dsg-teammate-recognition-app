'use client'

import { useState, useEffect, useCallback } from 'react'
import { QRCodeSVG } from 'qrcode.react'

const CATEGORIES: Record<string, { icon: string; label: string; color: string }> = {
  ABOVE_BEYOND:   { icon: '🏆', label: 'Above & Beyond',  color: '#f59e0b' },
  TEAM_PLAYER:    { icon: '🤝', label: 'Team Player',      color: '#3b82f6' },
  PROBLEM_SOLVER: { icon: '💡', label: 'Problem Solver',   color: '#8b5cf6' },
  DSG_VALUES:     { icon: '❤️',  label: 'DSG Values',       color: '#ec4899' },
  CUSTOMER_FIRST: { icon: '🚀', label: 'Customer First',   color: '#006554' },
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  return hrs < 24 ? `${hrs}h ago` : `${Math.floor(hrs / 24)}d ago`
}

function useClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function TVPage() {
  const [kudos, setKudos] = useState<any[]>([])
  const [leaderboard, setLeaderboard] = useState<any[]>([])
  const [activeIdx, setActiveIdx] = useState(0)
  const [visible, setVisible] = useState(true)
  const [origin, setOrigin] = useState('')
  const clock = useClock()

  useEffect(() => { setOrigin(window.location.origin) }, [])

  const load = useCallback(async () => {
    try {
      const [kr, lr] = await Promise.all([
        fetch('/api/kudos?limit=20'),
        fetch('/api/leaderboard'),
      ])
      setKudos(await kr.json())
      setLeaderboard(await lr.json())
    } catch {}
  }, [])

  useEffect(() => { load() }, [load])
  useEffect(() => {
    const id = setInterval(load, 5000)
    return () => clearInterval(id)
  }, [load])

  // Cycle featured card every 6s with a fade transition
  useEffect(() => {
    if (kudos.length === 0) return
    const id = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setActiveIdx(i => (i + 1) % Math.min(kudos.length, 8))
        setVisible(true)
      }, 400)
    }, 6000)
    return () => clearInterval(id)
  }, [kudos.length])

  const featured = kudos[activeIdx]
  const cat = featured ? CATEGORIES[featured.category] : null
  const weekLabel = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  // Ticker text: all kudos flattened into one string
  const tickerItems = kudos.map((k: any) => {
    const c = CATEGORIES[k.category]
    const giver = k.giver ? `${k.giver.firstName} ${k.giver.lastInitial}.` : 'Someone'
    const rec = k.recipient ? `${k.recipient.firstName} ${k.recipient.lastInitial}.` : 'a teammate'
    return `${c?.icon ?? '🏅'}  ${giver} recognized ${rec} for ${c?.label ?? k.category}  ·  `
  }).join('     ')

  return (
    <div className="w-screen h-screen bg-[#f5f5f5] flex flex-col overflow-hidden" style={{ fontFamily: 'var(--font-geist-sans), Arial, sans-serif' }}>

      {/* ── HEADER ── */}
      <header className="bg-[#006554] flex items-center justify-between px-8 py-3 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="border-2 border-white px-2.5 py-1">
            <span className="text-white font-black text-2xl leading-none tracking-tight" style={{ fontFamily: 'var(--font-anton), Impact, sans-serif' }}>DICK&apos;S</span>
          </div>
          <div>
            <p className="text-white font-bold text-sm uppercase tracking-widest leading-none">Sporting Goods</p>
            <p className="text-green-200 text-xs uppercase tracking-widest leading-none">Team Recognition</p>
          </div>
        </div>
        <div className="text-center">
          <p className="text-gray-900 font-bold text-lg uppercase tracking-widest">🏅 Kudos Wall</p>
          <p className="text-green-200 text-xs">{weekLabel}</p>
        </div>
        <div className="text-right">
          <p className="text-gray-900 font-bold text-2xl tabular-nums">{clock}</p>
          <p className="text-green-200 text-xs uppercase tracking-wider">Live</p>
        </div>
      </header>

      {/* ── MAIN ── */}
      <div className="flex-1 flex overflow-hidden">

        {/* Featured kudos — left */}
        <div className="flex-1 flex flex-col items-center justify-center px-12 py-8">
          {!featured ? (
            <div className="text-center text-gray-600">
              <p className="text-6xl mb-4">🏆</p>
              <p className="text-2xl font-bold">No kudos yet</p>
              <p className="text-gray-500 mt-2">Be the first to recognize a teammate!</p>
            </div>
          ) : (
            <div
              className="w-full max-w-2xl transition-opacity duration-400"
              style={{ opacity: visible ? 1 : 0 }}
            >
              {featured.isSpotlighted && (
                <p className="text-yellow-400 text-sm font-bold uppercase tracking-widest text-center mb-4">
                  ⭐ Manager Spotlight
                </p>
              )}

              {/* Category badge */}
              <div className="flex justify-center mb-6">
                <div
                  className="flex items-center gap-3 px-6 py-2 rounded-full text-white font-bold uppercase tracking-widest text-sm"
                  style={{ backgroundColor: cat?.color ?? '#006554' }}
                >
                  <span className="text-2xl">{cat?.icon}</span>
                  {cat?.label}
                </div>
              </div>

              {/* Names */}
              <div className="text-center mb-6">
                <p className="text-gray-500 text-lg uppercase tracking-widest mb-1">Recognized</p>
                <p className="text-gray-900 font-black text-6xl leading-tight" style={{ fontFamily: 'var(--font-anton), Impact, sans-serif' }}>
                  {featured.recipient ? `${featured.recipient.firstName} ${featured.recipient.lastInitial}.` : 'A Teammate'}
                </p>
                <p className="text-gray-500 text-base mt-2">
                  {featured.recipient?.department && (
                    <span className="text-[#006554] font-semibold">{featured.recipient.department}</span>
                  )}
                </p>
                <p className="text-gray-400 text-sm mt-2 uppercase tracking-wider">
                  by {featured.giver ? `${featured.giver.firstName} ${featured.giver.lastInitial}.` : 'Anonymous'}
                  <span className="mx-2">·</span>
                  {timeAgo(featured.createdAt)}
                </p>
              </div>

              {/* Message */}
              {featured.message && (
                <div className="border border-gray-200 rounded-2xl px-8 py-5 text-center max-w-lg mx-auto">
                  <p className="text-gray-700 text-xl italic leading-relaxed">
                    &ldquo;{featured.message}&rdquo;
                  </p>
                </div>
              )}

              {/* Dot nav */}
              <div className="flex justify-center gap-2 mt-8">
                {kudos.slice(0, 8).map((_: any, i: number) => (
                  <button
                    key={i}
                    onClick={() => { setVisible(false); setTimeout(() => { setActiveIdx(i); setVisible(true) }, 300) }}
                    className="w-2 h-2 rounded-full transition-all"
                    style={{ backgroundColor: i === activeIdx ? '#006554' : '#333' }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── SIDEBAR ── */}
        <aside className="w-72 bg-white border-l border-gray-200 flex flex-col flex-shrink-0">

          {/* Leaderboard */}
          <div className="flex-1 p-6">
            <h2 className="text-[#006554] text-xs font-bold uppercase tracking-widest mb-5">
              🏆 This Week&apos;s Top 5
            </h2>
            <div className="space-y-4">
              {leaderboard.length === 0 && (
                <p className="text-gray-400 text-sm">No data yet this week</p>
              )}
              {leaderboard.slice(0, 5).map((entry: any) => (
                <div key={entry.rank} className="flex items-center gap-3">
                  <span className={`text-xl font-black w-7 text-center leading-none ${entry.rank === 1 ? 'text-yellow-400' : entry.rank === 2 ? 'text-gray-300' : entry.rank === 3 ? 'text-amber-600' : 'text-gray-600'}`}
                    style={{ fontFamily: 'var(--font-anton), Impact, sans-serif' }}>
                    {entry.rank}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-900 font-semibold text-sm truncate">
                      {entry.teammate ? `${entry.teammate.firstName} ${entry.teammate.lastInitial}.` : '?'}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="h-1.5 bg-[#006554] rounded-full" style={{ width: `${Math.min(entry.count * 10, 80)}px` }} />
                      <span className="text-gray-500 text-xs">{entry.count} kudos</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* QR Code */}
          <div className="p-6 border-t border-gray-200 text-center">
            <p className="text-[#006554] text-xs font-bold uppercase tracking-widest mb-3">📱 Give Kudos</p>
            <div className="bg-white p-2 inline-block mb-2">
              <QRCodeSVG
                value={origin ? `${origin}/give` : 'http://localhost:3000/give'}
                size={100}
                fgColor="#000000"
              />
            </div>
            <p className="text-gray-400 text-xs">Scan to recognize a teammate</p>
          </div>
        </aside>
      </div>

      {/* ── TICKER ── */}
      <div className="bg-[#006554] flex-shrink-0 overflow-hidden flex items-center" style={{ height: '48px' }}>
        {tickerItems ? (
          <div className="flex items-center whitespace-nowrap" style={{ animation: 'ticker 90s linear infinite' }}>
            <span className="text-white text-sm font-medium px-4">{tickerItems}{tickerItems}</span>
          </div>
        ) : (
          <p className="text-green-200 text-sm px-6">Recognizing great teammates every day at DICK&apos;S Sporting Goods</p>
        )}
      </div>

      <style>{`
        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .duration-400 { transition-duration: 400ms; }
      `}</style>
    </div>
  )
}
