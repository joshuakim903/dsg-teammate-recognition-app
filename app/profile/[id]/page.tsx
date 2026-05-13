import { store } from '@/lib/store'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

const CATEGORY_ICONS: Record<string, string> = {
  ABOVE_BEYOND: '🏆', TEAM_PLAYER: '🤝', PROBLEM_SOLVER: '💡', DSG_VALUES: '❤️', CUSTOMER_FIRST: '🚀',
}

const BADGE_INFO: Record<string, { icon: string; label: string; desc: string }> = {
  RISING_STAR: { icon: '⭐', label: 'Rising Star', desc: 'Received first kudos' },
  TEAM_PLAYER_BADGE: { icon: '🤝', label: 'Team Player', desc: '5+ Team Player kudos' },
  CUSTOMER_CHAMPION: { icon: '🚀', label: 'Customer Champion', desc: '5+ Customer First kudos' },
  PROBLEM_SOLVER_BADGE: { icon: '💡', label: 'Problem Solver', desc: '3+ Problem Solver kudos' },
  VALUES_LEADER: { icon: '❤️', label: 'Values Leader', desc: 'Kudos in all 5 categories' },
  RECOGNITION_CHAMPION: { icon: '🎯', label: 'Recognition Champion', desc: 'Gave 10+ kudos' },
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

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const teammate = store.teammates.find(t => t.id === id)
  if (!teammate) notFound()

  const kudosReceived = store.kudos
    .filter(k => k.recipientId === id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 20)
    .map(k => ({ ...k, giver: k.giverId ? store.teammates.find(t => t.id === k.giverId) : null }))

  const kudosGivenCount = store.kudos.filter(k => k.giverId === id).length
  const badges = store.badges.filter(b => b.teammateId === id)

  const tiers = [
    { pts: 50, label: 'Bronze', icon: '🥉' },
    { pts: 150, label: 'Silver', icon: '🥈' },
    { pts: 300, label: 'Gold', icon: '🥇' },
  ]
  const currentTier = tiers.filter(t => teammate.pointsLifetime >= t.pts).pop()
  const nextTier = tiers.find(t => teammate.pointsLifetime < t.pts)
  const progress = nextTier
    ? Math.round((teammate.pointsBalance / nextTier.pts) * 100)
    : 100
  const canRedeem = teammate.pointsBalance >= 300

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <header className="bg-[#006554] px-6 py-3 flex items-center gap-4">
        <Link href="/" className="text-gray-500 hover:text-gray-900 transition-colors text-xs uppercase tracking-wider">
          ← Kudos Wall
        </Link>
        <div className="flex items-center gap-2">
          <div className="bg-[#006554] px-2 py-0.5">
            <span className="font-display text-white text-base leading-none">DICK&apos;S</span>
          </div>
          <span className="text-white text-xs font-bold uppercase tracking-wider">Teammate Profile</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl p-6 mb-6 flex items-start gap-5">
          <div className="w-20 h-20 rounded-full bg-[#006554] flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
            {teammate.firstName[0]}{teammate.lastInitial}
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">{teammate.firstName} {teammate.lastInitial}.</h2>
            <p className="text-gray-600">{teammate.department} · #{teammate.employeeNumber}</p>
            <div className="flex gap-4 mt-3 text-sm">
              <div><span className="font-bold text-gray-900">{kudosReceived.length}</span><span className="text-gray-600"> received</span></div>
              <div><span className="font-bold text-gray-900">{kudosGivenCount}</span><span className="text-gray-600"> given</span></div>
              <div><span className="font-bold text-yellow-400">{teammate.pointsBalance}</span><span className="text-gray-600"> pts</span></div>
            </div>
          </div>
          {currentTier && <span className="text-3xl">{currentTier.icon}</span>}
        </div>

        <div className="bg-white rounded-2xl p-5 mb-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-3">Points Progress</h3>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl font-bold text-gray-900">{teammate.pointsBalance}</span>
            <span className="text-gray-600 text-sm">pts</span>
            {nextTier && <span className="text-gray-500 text-sm ml-auto">→ {nextTier.pts} for {nextTier.label}</span>}
          </div>
          <div className="h-3 bg-[#efefef] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-600 to-yellow-500 rounded-full transition-all"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>🥉 50</span><span>🥈 150</span><span>🥇 300</span>
          </div>
          {canRedeem && (
            <div className="mt-4 block bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 rounded-xl text-center transition-colors cursor-default">
              🎁 Reward Eligible! See a manager to claim.
            </div>
          )}
        </div>

        {badges.length > 0 && (
          <div className="bg-white rounded-2xl p-5 mb-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-4">Badges Earned</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {badges.map(b => {
                const info = BADGE_INFO[b.badgeType]
                if (!info) return null
                return (
                  <div key={b.id} className="bg-[#efefef]/50 rounded-xl p-3 text-center">
                    <span className="text-3xl block mb-1">{info.icon}</span>
                    <p className="text-xs font-semibold text-gray-900">{info.label}</p>
                    <p className="text-xs text-gray-600">{info.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl p-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-600 mb-4">Recent Kudos Received</h3>
          {kudosReceived.length === 0 && (
            <p className="text-gray-500 text-sm py-4 text-center">No kudos yet — keep up the great work!</p>
          )}
          <div className="space-y-3">
            {kudosReceived.map(k => (
              <div key={k.id} className="flex items-start gap-3 py-3 border-b border-gray-200 last:border-0">
                <span className="text-xl">{CATEGORY_ICONS[k.category]}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800">
                    From <span className="font-medium text-gray-900">
                      {k.giver ? `${k.giver.firstName} ${k.giver.lastInitial}.` : 'Anonymous'}
                    </span>
                  </p>
                  {k.message && <p className="text-xs text-gray-600 italic mt-0.5">&ldquo;{k.message}&rdquo;</p>}
                  <p className="text-xs text-gray-400 mt-0.5">{timeAgo(k.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
