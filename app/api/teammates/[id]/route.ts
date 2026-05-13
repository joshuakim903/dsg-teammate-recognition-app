import { store } from '@/lib/store'

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const teammate = store.teammates.find(t => t.id === id)
  if (!teammate) return Response.json({ error: 'Not found' }, { status: 404 })

  const kudosReceived = store.kudos
    .filter(k => k.recipientId === id)
    .slice(-20)
    .reverse()
    .map(k => ({
      ...k,
      giver: k.giverId ? store.teammates.find(t => t.id === k.giverId) : null,
    }))

  const kudosGiven = store.kudos.filter(k => k.giverId === id).length
  const badges = store.badges.filter(b => b.teammateId === id)

  return Response.json({ ...teammate, kudosReceived, kudosGivenCount: kudosGiven, badges })
}
