'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const CATEGORY_ICONS: Record<string, string> = {
  ABOVE_BEYOND: '🏆', TEAM_PLAYER: '🤝', PROBLEM_SOLVER: '💡', DSG_VALUES: '❤️', CUSTOMER_FIRST: '🚀',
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

export default function ManagerPage() {
  const [authed, setAuthed] = useState(false)
  const [pin, setPin] = useState('')
  const [pinError, setPinError] = useState('')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [kudos, setKudos] = useState<any[]>([])
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [leaderboard, setLeaderboard] = useState<any[]>([])
  const [period, setPeriod] = useState('week')
  const [spotlightMsg, setSpotlightMsg] = useState('')

  useEffect(() => {
    if (!authed) return
    async function load() {
      const [k, l] = await Promise.all([
        fetch('/api/kudos?limit=50').then(r => r.json()),
        fetch(`/api/leaderboard?period=${period}`).then(r => r.json()),
      ])
      setKudos(k)
      setLeaderboard(l)
    }
    load()
  }, [authed, period])

  function handlePinSubmit() {
    if (pin === '1234') { setAuthed(true); setPinError('') }
    else { setPinError('Invalid PIN. Try 1234 for the demo.'); setPin('') }
  }

  async function handleSpotlight(kudosId: string) {
    const res = await fetch('/api/manager/spotlight', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kudosId, pin: '1234' }),
    })
    if (res.ok) {
      setSpotlightMsg('Kudos spotlighted! It will appear on the Live Wall.')
      setTimeout(() => setSpotlightMsg(''), 3000)
      const k = await fetch('/api/kudos?limit=50').then(r => r.json())
      setKudos(k)
    }
  }

  const totalThisWeek = kudos.filter(k => {
    const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7)
    return new Date(k.createdAt) >= weekAgo
  }).length

  const byDept: Record<string, number> = {}
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  kudos.forEach((k: any) => {
    const dept = k.recipient?.department ?? 'Unknown'
    byDept[dept] = (byDept[dept] ?? 0) + 1
  })

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="bg-[#006554] px-3 py-1">
                <span className="font-display text-white text-2xl leading-none">DICK&apos;S</span>
              </div>
              <span className="text-white text-sm font-bold uppercase tracking-wider">Sporting Goods</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900 uppercase tracking-wider">Manager Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Enter your PIN to continue</p>
          </div>
          <div className="bg-white border border-gray-200 p-6">
            <input
              type="password"
              value={pin}
              onChange={e => setPin(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handlePinSubmit()}
              placeholder="• • • •"
              className="w-full bg-[#f5f5f5] border border-gray-200 px-4 py-4 text-gray-900 text-center text-2xl tracking-widest focus:outline-none focus:border-[#006554] mb-4"
              autoFocus
            />
            {pinError && <p className="text-[#006554] text-sm text-center mb-3">{pinError}</p>}
            <button
              onClick={handlePinSubmit}
              className="w-full bg-[#006554] hover:bg-[#004d3e] text-white font-bold py-3 uppercase tracking-widest text-sm transition-colors"
            >
              Login
            </button>
            <p className="text-gray-600 text-xs text-center mt-4">Demo PIN: 1234</p>
          </div>
          <div className="text-center mt-4">
            <Link href="/" className="text-gray-400 hover:text-gray-900 text-xs uppercase tracking-wider transition-colors">← Back to Kudos Wall</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <header className="bg-[#006554] px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-gray-500 hover:text-gray-900 text-xs uppercase tracking-wider transition-colors">← Kudos Wall</Link>
          <span className="text-gray-700">|</span>
          <div className="flex items-center gap-2">
            <div className="bg-[#006554] px-2 py-0.5">
              <span className="font-display text-white text-base leading-none">DICK&apos;S</span>
            </div>
            <span className="text-white text-xs font-bold uppercase tracking-wider">Manager Dashboard</span>
          </div>
        </div>
        <div className="flex gap-2">
          {(['week', 'month', 'all'] as const).map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${period === p ? 'bg-[#006554] text-white' : 'bg-[#efefef] text-gray-600 hover:text-gray-900'}`}
            >
              {p === 'week' ? 'This Week' : p === 'month' ? 'This Month' : 'All Time'}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {spotlightMsg && (
          <div className="bg-yellow-500/20 border border-yellow-500/40 text-yellow-300 px-4 py-3 rounded-xl mb-6 text-sm">
            ⭐ {spotlightMsg}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-8">
          {[
            { label: 'Total Kudos', value: kudos.length, icon: '🏅' },
            { label: 'This Week', value: totalThisWeek, icon: '📅' },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            { label: 'Teammates', value: new Set(kudos.map((k: any) => k.recipientId)).size, icon: '👥' },
            { label: 'Departments', value: Object.keys(byDept).length, icon: '🏬' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl p-4 text-center">
              <span className="text-2xl block mb-1">{s.icon}</span>
              <p className="text-2xl font-bold text-gray-900">{s.value}</p>
              <p className="text-xs text-gray-600">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-4">🏆 Top Recipients</h2>
            <div className="space-y-3">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {leaderboard.slice(0, 10).map((entry: any) => (
                <div key={entry.rank} className="flex items-center gap-3">
                  <span className="text-gray-500 font-bold w-5 text-sm">{entry.rank}</span>
                  <Link href={`/profile/${entry.teammate?.id}`} className="flex-1 min-w-0 hover:text-emerald-400 transition-colors">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {entry.teammate ? `${entry.teammate.firstName} ${entry.teammate.lastInitial}.` : '?'}
                    </p>
                    <p className="text-xs text-gray-500">{entry.teammate?.department}</p>
                  </Link>
                  <span className="text-sm font-bold text-gray-900">{entry.count}</span>
                </div>
              ))}
              {leaderboard.length === 0 && <p className="text-gray-500 text-sm">No data yet</p>}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-4">🏬 By Department</h2>
            <div className="space-y-3">
              {Object.entries(byDept)
                .sort(([, a], [, b]) => b - a)
                .map(([dept, count]) => {
                  const max = Math.max(...Object.values(byDept))
                  return (
                    <div key={dept} className="flex items-center gap-3">
                      <span className="text-sm text-gray-800 w-28 truncate">{dept}</span>
                      <div className="flex-1 h-2 bg-[#efefef] rounded-full overflow-hidden">
                        <div className="h-full bg-[#006554] rounded-full" style={{ width: `${(count / max) * 100}%` }} />
                      </div>
                      <span className="text-sm text-gray-600 w-5 text-right">{count}</span>
                    </div>
                  )
                })}
              {Object.keys(byDept).length === 0 && <p className="text-gray-500 text-sm">No data yet</p>}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-4">📊 By Category</h2>
            <div className="space-y-3">
              {Object.entries(
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                kudos.reduce((acc: Record<string, number>, k: any) => {
                  acc[k.category] = (acc[k.category] ?? 0) + 1
                  return acc
                }, {})
              )
                .sort(([, a], [, b]) => b - a)
                .map(([cat, count]) => {
                  const total = kudos.length || 1
                  return (
                    <div key={cat} className="flex items-center gap-3">
                      <span className="text-lg">{CATEGORY_ICONS[cat]}</span>
                      <div className="flex-1">
                        <p className="text-xs text-gray-800">{cat.replace('_', ' ')}</p>
                        <div className="h-1.5 bg-[#efefef] rounded-full overflow-hidden mt-1">
                          <div className="h-full bg-[#006554] rounded-full" style={{ width: `${(count / total) * 100}%` }} />
                        </div>
                      </div>
                      <span className="text-sm text-gray-600">{count}</span>
                    </div>
                  )
                })}
              {kudos.length === 0 && <p className="text-gray-500 text-sm">No data yet</p>}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-4">📋 Recent Kudos</h2>
          <div className="space-y-3">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {kudos.slice(0, 20).map((k: any) => (
              <div
                key={k.id}
                className={`flex items-start gap-3 p-3 rounded-xl border ${k.isSpotlighted ? 'border-yellow-500/40 bg-yellow-500/5' : 'border-gray-200 bg-[#efefef]/50'}`}
              >
                <span className="text-xl">{CATEGORY_ICONS[k.category]}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800">
                    <span className="font-medium text-gray-900">
                      {k.giver ? `${k.giver.firstName} ${k.giver.lastInitial}.` : 'Anonymous'}
                    </span>
                    {' → '}
                    <Link href={`/profile/${k.recipientId}`} className="font-medium text-gray-900 hover:text-[#006554] transition-colors">
                      {k.recipient ? `${k.recipient.firstName} ${k.recipient.lastInitial}.` : '?'}
                    </Link>
                    <span className="text-gray-600 text-xs ml-2">{k.recipient?.department}</span>
                  </p>
                  {k.message && <p className="text-xs text-gray-600 italic mt-0.5">&ldquo;{k.message}&rdquo;</p>}
                  <p className="text-xs text-gray-400 mt-0.5">{timeAgo(k.createdAt)}</p>
                </div>
                <button
                  onClick={() => handleSpotlight(k.id)}
                  title="Spotlight this kudos"
                  className={`text-lg transition-colors flex-shrink-0 ${k.isSpotlighted ? 'text-yellow-400' : 'text-gray-400 hover:text-yellow-400'}`}
                >
                  ⭐
                </button>
              </div>
            ))}
            {kudos.length === 0 && <p className="text-gray-500 text-sm text-center py-4">No kudos yet</p>}
          </div>
        </div>
      </main>
    </div>
  )
}
