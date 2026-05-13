'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { QRCodeSVG } from 'qrcode.react'

const CATEGORIES = {
  ABOVE_BEYOND:   { icon: '🏆', label: 'Above & Beyond' },
  TEAM_PLAYER:    { icon: '🤝', label: 'Team Player' },
  PROBLEM_SOLVER: { icon: '💡', label: 'Problem Solver' },
  DSG_VALUES:     { icon: '❤️',  label: 'DSG Values' },
  CUSTOMER_FIRST: { icon: '🚀', label: 'Customer First' },
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

export default function LiveWall({ initialKudos, initialLeaderboard }: { initialKudos: any[]; initialLeaderboard: any[] }) {
  const [kudos, setKudos] = useState<any[]>(initialKudos)
  const [leaderboard, setLeaderboard] = useState<any[]>(initialLeaderboard)
  const [newKudosIds, setNewKudosIds] = useState<Set<string>>(new Set())
  const [origin, setOrigin] = useState('')

  useEffect(() => { setOrigin(window.location.origin) }, [])

  const refresh = useCallback(async () => {
    try {
      const [kudosRes, lbRes] = await Promise.all([
        fetch('/api/kudos?limit=10'),
        fetch('/api/leaderboard'),
      ])
      const newKudos: any[] = await kudosRes.json()
      const newLb: any[] = await lbRes.json()
      const currentIds = new Set(kudos.map((k: any) => k.id))
      const brandNew = newKudos.filter((k: any) => !currentIds.has(k.id)).map((k: any) => k.id)
      if (brandNew.length > 0) {
        setNewKudosIds(new Set(brandNew))
        setTimeout(() => setNewKudosIds(new Set()), 3000)
      }
      setKudos(newKudos)
      setLeaderboard(newLb)
    } catch {}
  }, [kudos])

  useEffect(() => {
    const interval = setInterval(refresh, 5000)
    return () => clearInterval(interval)
  }, [refresh])

  const weekLabel = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col">
      {/* Solid green header — keeps DSG brand prominent */}
      <header className="bg-[#006554] px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="border-2 border-white px-2 py-0.5">
            <span className="font-display text-white text-xl leading-none tracking-tight">DICK&apos;S</span>
          </div>
          <div>
            <p className="text-white text-xs font-bold uppercase tracking-widest leading-none">Sporting Goods</p>
            <p className="text-green-200 text-xs uppercase tracking-widest leading-none">Kudos Wall</p>
          </div>
          <span className="text-green-700 hidden sm:block ml-2">|</span>
          <p className="text-green-200 text-xs hidden sm:block">Week of {weekLabel}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/give" className="bg-white text-[#006554] hover:bg-green-50 font-bold px-5 py-2 text-sm uppercase tracking-wider transition-colors">
            Give Kudos 🎉
          </Link>
          <Link href="/manager" className="text-green-200 hover:text-white text-xs uppercase tracking-wider transition-colors">
            Manager
          </Link>
          <Link href="/tv" className="text-green-200 hover:text-white text-xs uppercase tracking-wider transition-colors">
            TV Display
          </Link>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Main feed */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-2xl mx-auto space-y-3">
            {kudos.length === 0 && (
              <div className="text-center py-20 text-gray-400">
                <p className="text-4xl mb-4">🏆</p>
                <p className="text-lg">No kudos yet — be the first!</p>
              </div>
            )}
            {kudos.map((k: any) => {
              const cat = CATEGORIES[k.category as keyof typeof CATEGORIES]
              const isNew = newKudosIds.has(k.id)
              return (
                <div
                  key={k.id}
                  className={`bg-white border-l-4 border-[#006554] shadow-sm p-4 transition-all ${isNew ? 'animate-flash-in' : ''} ${k.isSpotlighted ? 'ring-2 ring-yellow-400' : ''}`}
                >
                  {k.isSpotlighted && (
                    <p className="text-yellow-500 text-xs font-bold uppercase tracking-widest mb-2">⭐ Manager Spotlight</p>
                  )}
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{cat?.icon ?? '🏅'}</span>
                    <div className="flex-1 min-w-0">
                      <span className="text-[#006554] text-xs font-bold uppercase tracking-widest">{cat?.label ?? k.category}</span>
                      <p className="text-gray-800 text-sm mt-0.5">
                        <span className="font-semibold">{k.giver ? `${k.giver.firstName} ${k.giver.lastInitial}.` : 'Someone'}</span>
                        <span className="text-gray-500"> recognized </span>
                        <span className="font-semibold">{k.recipient ? `${k.recipient.firstName} ${k.recipient.lastInitial}.` : 'a teammate'}</span>
                        {k.recipient?.department && <span className="text-gray-400 text-xs ml-1">· {k.recipient.department}</span>}
                      </p>
                      {k.message && <p className="mt-1 text-gray-500 italic text-xs">"{k.message}"</p>}
                      <p className="text-xs text-gray-400 mt-1">{timeAgo(k.createdAt)}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="w-60 bg-white border-l border-gray-200 flex flex-col">
          <div className="p-5 border-b border-gray-100">
            <h2 className="text-[#006554] text-xs font-bold uppercase tracking-widest mb-4">🏆 Top 5 This Week</h2>
            <div className="space-y-3">
              {leaderboard.length === 0 && <p className="text-sm text-gray-400">No data yet</p>}
              {leaderboard.map((entry: any) => (
                <div key={entry.rank} className="flex items-center gap-2">
                  <span className={`text-sm font-bold w-5 text-center ${entry.rank === 1 ? 'text-yellow-500' : 'text-gray-300'}`}>{entry.rank}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800 truncate">
                      {entry.teammate ? `${entry.teammate.firstName} ${entry.teammate.lastInitial}.` : '?'}
                    </p>
                    {entry.teammate && <p className="text-xs text-gray-400 truncate">{entry.teammate.department}</p>}
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="h-1.5 bg-[#006554] rounded-full" style={{ width: `${Math.min(entry.count * 8, 36)}px` }} />
                    <span className="text-xs text-gray-400 w-4 text-right">{entry.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5">
            <h2 className="text-[#006554] text-xs font-bold uppercase tracking-widest mb-3">📱 Give Kudos</h2>
            <div className="border border-gray-200 p-2 mb-2 flex items-center justify-center">
              <QRCodeSVG value={origin ? `${origin}/give` : 'http://localhost:3000/give'} size={116} fgColor="#000000" />
            </div>
            <p className="text-xs text-gray-400 text-center">Scan to recognize a teammate</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
