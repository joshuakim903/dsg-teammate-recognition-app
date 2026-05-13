import { store } from '@/lib/store'

export async function POST(request: Request) {
  const { kudosId, pin } = await request.json()
  if (pin !== '1234') return Response.json({ error: 'Invalid PIN' }, { status: 401 })

  store.kudos.forEach(k => { k.isSpotlighted = false })

  const kudos = store.kudos.find(k => k.id === kudosId)
  if (!kudos) return Response.json({ error: 'Not found' }, { status: 404 })

  kudos.isSpotlighted = true
  return Response.json({ success: true, kudos })
}
