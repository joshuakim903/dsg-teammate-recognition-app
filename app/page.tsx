import LiveWall from '@/components/LiveWall'
import { store } from '@/lib/store'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const kudos = [...store.kudos]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10)
    .map(k => ({
      ...k,
      giver: k.giverId ? store.teammates.find(t => t.id === k.giverId) : null,
      recipient: store.teammates.find(t => t.id === k.recipientId),
    }))

  const now = new Date()
  const day = now.getDay()
  const diff = now.getDate() - day + (day === 0 ? -6 : 1)
  const weekStart = new Date(now)
  weekStart.setDate(diff)
  weekStart.setHours(0, 0, 0, 0)

  const weekKudos = store.kudos.filter(k => new Date(k.createdAt) >= weekStart)
  const counts: Record<string, number> = {}
  weekKudos.forEach(k => { counts[k.recipientId] = (counts[k.recipientId] ?? 0) + 1 })
  const leaderboard = Object.entries(counts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([id, count], i) => ({
      rank: i + 1,
      teammate: store.teammates.find(t => t.id === id),
      count,
    }))

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <LiveWall initialKudos={kudos as any} initialLeaderboard={leaderboard as any} />
}
