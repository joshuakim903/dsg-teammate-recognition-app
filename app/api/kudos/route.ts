import { store, checkDailyLimit, incrementDailyLimit, awardPoints, filterProfanity, randomId } from '@/lib/store'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get('limit') ?? '10')

  const recent = [...store.kudos]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit)
    .map(k => ({
      ...k,
      giver: k.giverId ? store.teammates.find(t => t.id === k.giverId) : null,
      recipient: store.teammates.find(t => t.id === k.recipientId),
    }))

  return Response.json(recent)
}

export async function POST(request: Request) {
  const body = await request.json()
  const { giverId, recipientId, category, message } = body

  if (!recipientId || !category) {
    return Response.json({ error: 'recipientId and category are required' }, { status: 400 })
  }

  const recipient = store.teammates.find(t => t.id === recipientId)
  if (!recipient) return Response.json({ error: 'Recipient not found' }, { status: 404 })

  if (giverId) {
    const limitCheck = checkDailyLimit(giverId, recipientId)
    if (!limitCheck.allowed) {
      return Response.json({ error: limitCheck.reason, remaining: limitCheck.remaining }, { status: 429 })
    }
    incrementDailyLimit(giverId, recipientId)
  }

  const filteredMessage = message ? filterProfanity(message.substring(0, 140)) : undefined

  const kudos = {
    id: randomId(),
    giverId: giverId ?? null,
    recipientId,
    storeId: 'store1',
    category,
    message: filteredMessage,
    isSpotlighted: false,
    createdAt: new Date().toISOString(),
  }

  store.kudos.push(kudos)
  awardPoints(recipientId, 10)

  const giver = giverId ? store.teammates.find(t => t.id === giverId) : null

  return Response.json({
    ...kudos,
    giver,
    recipient,
    recipientNewPoints: recipient.pointsBalance,
  }, { status: 201 })
}
