import { store } from '@/lib/store'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const q = searchParams.get('q')?.toLowerCase() ?? ''

  let results = store.teammates
  if (q) {
    results = store.teammates.filter(t =>
      t.firstName.toLowerCase().includes(q) ||
      t.lastInitial.toLowerCase().includes(q) ||
      t.employeeNumber.toLowerCase().includes(q) ||
      t.department.toLowerCase().includes(q) ||
      `${t.firstName} ${t.lastInitial}`.toLowerCase().includes(q)
    )
  }

  const enriched = results.map(t => {
    const badges = store.badges.filter(b => b.teammateId === t.id)
    const kudosReceived = store.kudos.filter(k => k.recipientId === t.id).length
    return { ...t, badges, kudosReceived }
  })

  return Response.json(enriched)
}
