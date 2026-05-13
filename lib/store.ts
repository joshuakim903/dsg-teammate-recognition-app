import type { Teammate, Kudos, Badge, RewardClaim, DailyLimit, BadgeType } from './types'

export function randomId() {
  return Math.random().toString(36).substring(2, 10) + Date.now().toString(36)
}

interface Store {
  teammates: Teammate[]
  kudos: Kudos[]
  badges: Badge[]
  rewardClaims: RewardClaim[]
  dailyLimits: DailyLimit[]
}

function createSeedStore(): Store {
  const teammates: Teammate[] = [
    { id: 'tm1', firstName: 'Jordan', lastInitial: 'T', employeeNumber: 'E001', department: 'Footwear', storeId: 'store1', pointsBalance: 80, pointsLifetime: 80, createdAt: new Date().toISOString() },
    { id: 'tm2', firstName: 'Alex', lastInitial: 'M', employeeNumber: 'E002', department: 'Golf', storeId: 'store1', pointsBalance: 60, pointsLifetime: 60, createdAt: new Date().toISOString() },
    { id: 'tm3', firstName: 'Sam', lastInitial: 'K', employeeNumber: 'E003', department: 'Team Sports', storeId: 'store1', pointsBalance: 40, pointsLifetime: 40, createdAt: new Date().toISOString() },
    { id: 'tm4', firstName: 'Riley', lastInitial: 'P', employeeNumber: 'E004', department: 'Customer Service', storeId: 'store1', pointsBalance: 30, pointsLifetime: 30, createdAt: new Date().toISOString() },
    { id: 'tm5', firstName: 'Casey', lastInitial: 'W', employeeNumber: 'E005', department: 'Apparel', storeId: 'store1', pointsBalance: 20, pointsLifetime: 20, createdAt: new Date().toISOString() },
    { id: 'tm6', firstName: 'Morgan', lastInitial: 'B', employeeNumber: 'E006', department: 'Freight', storeId: 'store1', pointsBalance: 50, pointsLifetime: 50, createdAt: new Date().toISOString() },
    { id: 'tm7', firstName: 'Taylor', lastInitial: 'R', employeeNumber: 'E007', department: 'Footwear', storeId: 'store1', pointsBalance: 10, pointsLifetime: 10, createdAt: new Date().toISOString() },
    { id: 'tm8', firstName: 'Jamie', lastInitial: 'L', employeeNumber: 'E008', department: 'Golf', storeId: 'store1', pointsBalance: 70, pointsLifetime: 70, createdAt: new Date().toISOString() },
    { id: 'tm9', firstName: 'Drew', lastInitial: 'C', employeeNumber: 'E009', department: 'Team Sports', storeId: 'store1', pointsBalance: 90, pointsLifetime: 90, createdAt: new Date().toISOString() },
    { id: 'tm10', firstName: 'Avery', lastInitial: 'S', employeeNumber: 'E010', department: 'Apparel', storeId: 'store1', pointsBalance: 150, pointsLifetime: 150, createdAt: new Date().toISOString() },
    { id: 'tm11', firstName: 'Blake', lastInitial: 'H', employeeNumber: 'E011', department: 'Freight', storeId: 'store1', pointsBalance: 0, pointsLifetime: 0, createdAt: new Date().toISOString() },
    { id: 'tm12', firstName: 'Quinn', lastInitial: 'N', employeeNumber: 'E012', department: 'Customer Service', storeId: 'store1', pointsBalance: 120, pointsLifetime: 120, createdAt: new Date().toISOString() },
  ]

  const now = Date.now()
  const kudos: Kudos[] = [
    { id: 'k1', giverId: 'tm3', recipientId: 'tm1', storeId: 'store1', category: 'TEAM_PLAYER', message: 'Covered my department during the rush — saved the day!', isSpotlighted: false, createdAt: new Date(now - 2 * 60000).toISOString() },
    { id: 'k2', giverId: 'tm4', recipientId: 'tm2', storeId: 'store1', category: 'CUSTOMER_FIRST', message: "Best shoe fitting I've ever seen. Customer was thrilled!", isSpotlighted: false, createdAt: new Date(now - 15 * 60000).toISOString() },
    { id: 'k3', giverId: 'tm1', recipientId: 'tm10', storeId: 'store1', category: 'ABOVE_BEYOND', message: 'Stayed an hour late to help us close out inventory.', isSpotlighted: true, createdAt: new Date(now - 45 * 60000).toISOString() },
    { id: 'k4', giverId: 'tm2', recipientId: 'tm8', storeId: 'store1', category: 'PROBLEM_SOLVER', message: 'Fixed the display rack setup in record time!', isSpotlighted: false, createdAt: new Date(now - 90 * 60000).toISOString() },
    { id: 'k5', giverId: 'tm6', recipientId: 'tm9', storeId: 'store1', category: 'DSG_VALUES', message: 'Always brings positive energy to the whole team.', isSpotlighted: false, createdAt: new Date(now - 3 * 3600000).toISOString() },
    { id: 'k6', giverId: null, recipientId: 'tm12', storeId: 'store1', category: 'TEAM_PLAYER', message: 'Helped me find the right cleats for my son — amazing!', isSpotlighted: false, createdAt: new Date(now - 5 * 3600000).toISOString() },
    { id: 'k7', giverId: 'tm5', recipientId: 'tm3', storeId: 'store1', category: 'ABOVE_BEYOND', message: undefined, isSpotlighted: false, createdAt: new Date(now - 6 * 3600000).toISOString() },
    { id: 'k8', giverId: 'tm7', recipientId: 'tm6', storeId: 'store1', category: 'CUSTOMER_FIRST', message: 'Handled that tough return situation perfectly.', isSpotlighted: false, createdAt: new Date(now - 8 * 3600000).toISOString() },
  ]

  const badges: Badge[] = [
    { id: 'b1', teammateId: 'tm1', badgeType: 'RISING_STAR', earnedAt: new Date(now - 86400000).toISOString() },
    { id: 'b2', teammateId: 'tm10', badgeType: 'TEAM_PLAYER_BADGE', earnedAt: new Date(now - 86400000).toISOString() },
    { id: 'b3', teammateId: 'tm12', badgeType: 'RECOGNITION_CHAMPION', earnedAt: new Date(now - 86400000).toISOString() },
    { id: 'b4', teammateId: 'tm9', badgeType: 'RISING_STAR', earnedAt: new Date(now - 86400000).toISOString() },
  ]

  return { teammates, kudos, badges, rewardClaims: [], dailyLimits: [] }
}

declare global {
  // eslint-disable-next-line no-var
  var __kudosStore: Store | undefined
}

export const store: Store = globalThis.__kudosStore ?? (globalThis.__kudosStore = createSeedStore())

function todayStr() {
  return new Date().toISOString().split('T')[0]
}

export function checkDailyLimit(giverId: string, recipientId: string): { allowed: boolean; remaining: number; reason?: string } {
  const today = todayStr()
  let limit = store.dailyLimits.find(l => l.giverId === giverId && l.date === today)
  if (!limit) {
    limit = { giverId, date: today, countGiven: 0, recipientIds: [] }
    store.dailyLimits.push(limit)
  }
  if (limit.countGiven >= 3) {
    return { allowed: false, remaining: 0, reason: "You've given your 3 kudos for today — come back tomorrow!" }
  }
  if (limit.recipientIds.includes(recipientId)) {
    return { allowed: false, remaining: 3 - limit.countGiven, reason: "You've already given kudos to this teammate today." }
  }
  return { allowed: true, remaining: 3 - limit.countGiven }
}

export function incrementDailyLimit(giverId: string, recipientId: string) {
  const today = todayStr()
  let limit = store.dailyLimits.find(l => l.giverId === giverId && l.date === today)
  if (!limit) {
    limit = { giverId, date: today, countGiven: 0, recipientIds: [] }
    store.dailyLimits.push(limit)
  }
  limit.countGiven++
  limit.recipientIds.push(recipientId)
}

export function getDailyRemaining(giverId: string): number {
  const today = todayStr()
  const limit = store.dailyLimits.find(l => l.giverId === giverId && l.date === today)
  if (!limit) return 3
  return Math.max(0, 3 - limit.countGiven)
}

export function awardPoints(recipientId: string, points: number) {
  const tm = store.teammates.find(t => t.id === recipientId)
  if (!tm) return
  tm.pointsBalance += points
  tm.pointsLifetime += points
  checkAndAwardBadges(recipientId)
}

export function checkAndAwardBadges(teammateId: string) {
  const tm = store.teammates.find(t => t.id === teammateId)
  if (!tm) return

  const tmKudos = store.kudos.filter(k => k.recipientId === teammateId)
  const existingBadges = store.badges.filter(b => b.teammateId === teammateId).map(b => b.badgeType)

  const awardBadge = (badgeType: BadgeType) => {
    if (!existingBadges.includes(badgeType)) {
      store.badges.push({ id: randomId(), teammateId, badgeType, earnedAt: new Date().toISOString() })
      existingBadges.push(badgeType)
    }
  }

  if (tmKudos.length >= 1) awardBadge('RISING_STAR')
  if (tmKudos.filter(k => k.category === 'TEAM_PLAYER').length >= 5) awardBadge('TEAM_PLAYER_BADGE')
  if (tmKudos.filter(k => k.category === 'CUSTOMER_FIRST').length >= 5) awardBadge('CUSTOMER_CHAMPION')
  if (tmKudos.filter(k => k.category === 'PROBLEM_SOLVER').length >= 3) awardBadge('PROBLEM_SOLVER_BADGE')

  const cats = new Set(tmKudos.map(k => k.category))
  if (cats.size >= 5) awardBadge('VALUES_LEADER')

  const givenCount = store.kudos.filter(k => k.giverId === teammateId).length
  if (givenCount >= 10) awardBadge('RECOGNITION_CHAMPION')
}

const BAD_WORDS = ['shit', 'fuck', 'ass', 'damn', 'hell', 'crap']
export function filterProfanity(text: string): string {
  let result = text
  BAD_WORDS.forEach(word => {
    const regex = new RegExp(word, 'gi')
    result = result.replace(regex, '*'.repeat(word.length))
  })
  return result
}
