'use client'

import { useEffect, useState } from 'react'
import { getKudos, getLeaderboard } from '@/lib/local-storage'
import { Kudos, KUDOS_CATEGORIES } from '@/lib/types'
import { formatDistanceToNow } from 'date-fns'

interface LeaderboardEntry {
  teammateId: string
  first_name: string
  last_initial: string
  kudosCount: number
}

export default function LiveWallPage() {
  const [kudosList, setKudosList] = useState<Kudos[]>([])
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    fetchKudos()
    fetchLeaderboard()

    // Listen for updates
    const handleUpdate = () => {
      fetchKudos()
      fetchLeaderboard()
    }

    window.addEventListener('kudos-updated', handleUpdate)
    window.addEventListener('storage', handleUpdate)

    return () => {
      window.removeEventListener('kudos-updated', handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  useEffect(() => {
    // Auto-cycle through kudos every 5 seconds
    if (kudosList.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % Math.min(kudosList.length, 10))
      }, 5000)

      return () => clearInterval(interval)
    }
  }, [kudosList])

  const fetchKudos = () => {
    const storeId = process.env.NEXT_PUBLIC_STORE_ID || 'STORE001'
    const kudos = getKudos(storeId, 10)
    setKudosList(kudos)
  }

  const fetchLeaderboard = () => {
    const storeId = process.env.NEXT_PUBLIC_STORE_ID || 'STORE001'
    const leaders = getLeaderboard(storeId)
    setLeaderboard(leaders)
  }

  const displayedKudos = kudosList.slice(0, 10)
  const currentKudos = displayedKudos[currentIndex]

  const getCategoryInfo = (categoryId: string) => {
    return KUDOS_CATEGORIES.find(c => c.id === categoryId) || KUDOS_CATEGORIES[0]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-900 to-green-950 text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="text-5xl">🏅</div>
            <h1 className="text-5xl font-bold text-white drop-shadow-lg">DSG KUDOS WALL</h1>
          </div>
          <div className="text-2xl text-yellow-300 font-semibold drop-shadow-md">
            Week of {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Main Kudos Feed */}
          <div className="col-span-2 space-y-6">
            {currentKudos ? (
              <div
                key={currentKudos.id}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border-2 border-white/20 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500"
              >
                <div className="flex items-start gap-6">
                  <div className="text-7xl">{getCategoryInfo(currentKudos.category).icon}</div>
                  <div className="flex-1">
                    <div className="text-3xl font-bold text-yellow-300 mb-2">
                      {getCategoryInfo(currentKudos.category).label}
                    </div>
                    <div className="text-2xl mb-4">
                      {currentKudos.giver ? (
                        <>
                          <span className="font-semibold">
                            {(currentKudos.giver as any).firstName} {(currentKudos.giver as any).lastInitial}.
                          </span>
                          {' recognized '}
                          <span className="font-semibold text-green-300">
                            {(currentKudos.recipient as any).firstName} {(currentKudos.recipient as any).lastInitial}.
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="font-semibold">Someone</span>
                          {' recognized '}
                          <span className="font-semibold text-green-300">
                            {(currentKudos.recipient as any).firstName} {(currentKudos.recipient as any).lastInitial}.
                          </span>
                        </>
                      )}
                    </div>
                    {currentKudos.message && (
                      <div className="text-xl italic bg-white/5 rounded-lg p-4 mb-4">
                        "{currentKudos.message}"
                      </div>
                    )}
                    <div className="text-lg text-gray-300">
                      {formatDistanceToNow(new Date(currentKudos.createdAt), { addSuffix: true })}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 border-2 border-white/20 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <p className="text-2xl">Waiting for the first kudos...</p>
                <p className="text-lg text-gray-300 mt-2">Tap the screen to start!</p>
              </div>
            )}

            {/* Recent Kudos Preview */}
            <div className="grid grid-cols-2 gap-4">
              {displayedKudos.slice(1, 5).map((kudos) => (
                <div
                  key={kudos.id}
                  className="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-3xl">{getCategoryInfo(kudos.category).icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold truncate">
                        {kudos.giver ? 
                          `${(kudos.giver as any).firstName} ${(kudos.giver as any).lastInitial}.` : 
                          'Someone'
                        }
                        {' → '}
                        {(kudos.recipient as any).firstName} {(kudos.recipient as any).lastInitial}.
                      </div>
                      <div className="text-xs text-gray-400">
                        {formatDistanceToNow(new Date(kudos.createdAt), { addSuffix: true })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Leaderboard */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border-2 border-white/20">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
                <span>🏆</span>
                <span>This Week's Top 5</span>
              </h2>
              <div className="space-y-4">
                {leaderboard.map((entry, index) => (
                  <div
                    key={entry.teammateId}
                    className="flex items-center gap-4 bg-white/5 rounded-lg p-4"
                  >
                    <div className="text-3xl font-bold text-yellow-300 w-10">
                      {index + 1}.
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-lg font-semibold truncate">
                        {entry.first_name} {entry.last_initial}.
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-green-300">
                      {entry.kudosCount}
                    </div>
                  </div>
                ))}
                {leaderboard.length === 0 && (
                  <p className="text-center text-gray-400 py-8">
                    No kudos yet this week
                  </p>
                )}
              </div>
            </div>

            {/* Give Kudos CTA */}
            <div className="bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl p-6 text-center shadow-2xl">
              <div className="text-4xl mb-3">📱</div>
              <h3 className="text-2xl font-bold mb-2">Give Kudos</h3>
              <p className="text-sm mb-4">Tap the screen to recognize a teammate right now!</p>
              <a
                href="/give"
                className="inline-block bg-white text-blue-600 font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Start Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
