import { store } from '@/lib/store'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const period = searchParams.get('period') ?? 'week'

  let since: Date
  const now = new Date()
  if (period === 'week') {
    const day = now.getDay()
    const diff = now.getDate() - day + (day === 0 ? -6 : 1)
    since = new Date(now)
    since.setDate(diff)
    since.setHours(0, 0, 0, 0)
  } else if (period === 'month') {
    since = new Date(now.getFullYear(), now.getMonth(), 1)
  } else {
    since = new Date(0)
  }

  const filtered = store.kudos.filter(k => new Date(k.createdAt) >= since)

  const counts: Record<string, number> = {}
  filtered.forEach(k => {
    counts[k.recipientId] = (counts[k.recipientId] ?? 0) + 1
  })

  const leaderboard = Object.entries(counts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([id, count], index) => {
      const tm = store.teammates.find(t => t.id === id)
      const topBadge = store.badges.find(b => b.teammateId === id)
      return { rank: index + 1, teammate: tm, count, topBadge: topBadge?.badgeType }
    })

  return Response.json(leaderboard)
}
