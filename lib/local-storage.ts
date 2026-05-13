import { Teammate, Kudos, Badge, KudosCategory, BadgeType } from './types'

// Local storage keys
const STORAGE_KEYS = {
  TEAMMATES: 'kudos_teammates',
  KUDOS: 'kudos_kudos',
  BADGES: 'kudos_badges',
  DAILY_LIMITS: 'kudos_daily_limits',
}

// Initialize with sample data if empty
const initializeSampleData = () => {
  if (typeof window === 'undefined') return

  const teammates = localStorage.getItem(STORAGE_KEYS.TEAMMATES)
  if (!teammates) {
    const sampleTeammates: Teammate[] = [
      {
        id: '1',
        firstName: 'Jordan',
        lastInitial: 'T',
        employeeNumber: 'EMP001',
        department: 'Footwear',
        storeId: 'STORE001',
        avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan',
        pointsBalance: 0,
        pointsLifetime: 0,
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        firstName: 'Alex',
        lastInitial: 'M',
        employeeNumber: 'EMP002',
        department: 'Golf',
        storeId: 'STORE001',
        avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
        pointsBalance: 0,
        pointsLifetime: 0,
        createdAt: new Date().toISOString(),
      },
      {
        id: '3',
        firstName: 'Sam',
        lastInitial: 'K',
        employeeNumber: 'EMP003',
        department: 'Apparel',
        storeId: 'STORE001',
        avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sam',
        pointsBalance: 0,
        pointsLifetime: 0,
        createdAt: new Date().toISOString(),
      },
      {
        id: '4',
        firstName: 'Riley',
        lastInitial: 'P',
        employeeNumber: 'EMP004',
        department: 'Equipment',
        storeId: 'STORE001',
        avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Riley',
        pointsBalance: 0,
        pointsLifetime: 0,
        createdAt: new Date().toISOString(),
      },
      {
        id: '5',
        firstName: 'Casey',
        lastInitial: 'W',
        employeeNumber: 'EMP005',
        department: 'Footwear',
        storeId: 'STORE001',
        avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Casey',
        pointsBalance: 0,
        pointsLifetime: 0,
        createdAt: new Date().toISOString(),
      },
      {
        id: '6',
        firstName: 'Morgan',
        lastInitial: 'D',
        employeeNumber: 'EMP006',
        department: 'Customer Service',
        storeId: 'STORE001',
        avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Morgan',
        pointsBalance: 0,
        pointsLifetime: 0,
        createdAt: new Date().toISOString(),
      },
      {
        id: '7',
        firstName: 'Taylor',
        lastInitial: 'B',
        employeeNumber: 'EMP007',
        department: 'Golf',
        storeId: 'STORE001',
        avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor',
        pointsBalance: 0,
        pointsLifetime: 0,
        createdAt: new Date().toISOString(),
      },
      {
        id: '8',
        firstName: 'Jamie',
        lastInitial: 'L',
        employeeNumber: 'EMP008',
        department: 'Apparel',
        storeId: 'STORE001',
        avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jamie',
        pointsBalance: 0,
        pointsLifetime: 0,
        createdAt: new Date().toISOString(),
      },
    ]
    localStorage.setItem(STORAGE_KEYS.TEAMMATES, JSON.stringify(sampleTeammates))
    localStorage.setItem(STORAGE_KEYS.KUDOS, JSON.stringify([]))
    localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify([]))
    localStorage.setItem(STORAGE_KEYS.DAILY_LIMITS, JSON.stringify({}))
  }
}

// Teammates
export const searchTeammates = (query: string, storeId: string, excludeId?: string): Teammate[] => {
  if (typeof window === 'undefined') return []
  initializeSampleData()

  const teammates: Teammate[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEAMMATES) || '[]')
  return teammates.filter(t => 
    t.storeId === storeId &&
    t.id !== excludeId &&
    (t.firstName.toLowerCase().includes(query.toLowerCase()) ||
     t.employeeNumber.toLowerCase().includes(query.toLowerCase()))
  )
}

export const getTeammateById = (id: string): Teammate | null => {
  if (typeof window === 'undefined') return null
  initializeSampleData()

  const teammates: Teammate[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEAMMATES) || '[]')
  return teammates.find(t => t.id === id) || null
}

// Kudos
export const createKudos = (
  giverId: string | null,
  recipientId: string,
  category: KudosCategory,
  message: string | undefined,
  storeId: string
): Kudos => {
  if (typeof window === 'undefined') throw new Error('Not in browser')
  initializeSampleData()

  const newKudos: Kudos = {
    id: `kudos_${Date.now()}`,
    giverId: giverId || undefined,
    recipientId,
    storeId,
    category,
    message,
    isSpotlighted: false,
    createdAt: new Date().toISOString(),
  }

  // Add kudos
  const kudosList: Kudos[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.KUDOS) || '[]')
  kudosList.unshift(newKudos)
  localStorage.setItem(STORAGE_KEYS.KUDOS, JSON.stringify(kudosList))

  // Update recipient points
  const teammates: Teammate[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEAMMATES) || '[]')
  const recipientIndex = teammates.findIndex(t => t.id === recipientId)
  if (recipientIndex >= 0) {
    teammates[recipientIndex].pointsBalance += 1
    teammates[recipientIndex].pointsLifetime += 1
    localStorage.setItem(STORAGE_KEYS.TEAMMATES, JSON.stringify(teammates))
  }

  // Check and award badges
  checkAndAwardBadges(recipientId, giverId)

  // Update daily limit
  if (giverId) {
    updateDailyLimit(giverId)
  }

  // Trigger storage event for real-time updates
  window.dispatchEvent(new Event('kudos-updated'))

  return newKudos
}

export const getKudos = (storeId: string, limit: number = 10): Kudos[] => {
  if (typeof window === 'undefined') return []
  initializeSampleData()

  const kudosList: Kudos[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.KUDOS) || '[]')
  const teammates: Teammate[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEAMMATES) || '[]')

  return kudosList
    .filter(k => k.storeId === storeId)
    .slice(0, limit)
    .map(k => ({
      ...k,
      giver: k.giverId ? teammates.find(t => t.id === k.giverId) : undefined,
      recipient: teammates.find(t => t.id === k.recipientId),
    }))
}

export const getKudosByRecipient = (recipientId: string, limit: number = 20): Kudos[] => {
  if (typeof window === 'undefined') return []
  initializeSampleData()

  const kudosList: Kudos[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.KUDOS) || '[]')
  const teammates: Teammate[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEAMMATES) || '[]')

  return kudosList
    .filter(k => k.recipientId === recipientId)
    .slice(0, limit)
    .map(k => ({
      ...k,
      giver: k.giverId ? teammates.find(t => t.id === k.giverId) : undefined,
      recipient: teammates.find(t => t.id === k.recipientId),
    }))
}

export const countKudosGiven = (giverId: string): number => {
  if (typeof window === 'undefined') return 0
  initializeSampleData()

  const kudosList: Kudos[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.KUDOS) || '[]')
  return kudosList.filter(k => k.giverId === giverId).length
}

export const spotlightKudos = (kudosId: string): void => {
  if (typeof window === 'undefined') return
  initializeSampleData()

  const kudosList: Kudos[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.KUDOS) || '[]')
  
  // Remove existing spotlight
  kudosList.forEach(k => k.isSpotlighted = false)
  
  // Add new spotlight
  const kudos = kudosList.find(k => k.id === kudosId)
  if (kudos) {
    kudos.isSpotlighted = true
  }
  
  localStorage.setItem(STORAGE_KEYS.KUDOS, JSON.stringify(kudosList))
  window.dispatchEvent(new Event('kudos-updated'))
}

// Daily limits
export const getDailyLimit = (giverId: string): { countGiven: number; maxPerDay: number; remaining: number; limitReached: boolean } => {
  if (typeof window === 'undefined') return { countGiven: 0, maxPerDay: 3, remaining: 3, limitReached: false }
  initializeSampleData()

  const today = new Date().toISOString().split('T')[0]
  const limits: Record<string, Record<string, number>> = JSON.parse(localStorage.getItem(STORAGE_KEYS.DAILY_LIMITS) || '{}')
  
  const countGiven = limits[giverId]?.[today] || 0
  const maxPerDay = 3
  const remaining = Math.max(0, maxPerDay - countGiven)
  const limitReached = countGiven >= maxPerDay

  return { countGiven, maxPerDay, remaining, limitReached }
}

const updateDailyLimit = (giverId: string): void => {
  const today = new Date().toISOString().split('T')[0]
  const limits: Record<string, Record<string, number>> = JSON.parse(localStorage.getItem(STORAGE_KEYS.DAILY_LIMITS) || '{}')
  
  if (!limits[giverId]) {
    limits[giverId] = {}
  }
  limits[giverId][today] = (limits[giverId][today] || 0) + 1
  
  localStorage.setItem(STORAGE_KEYS.DAILY_LIMITS, JSON.stringify(limits))
}

export const checkDailyLimit = (giverId: string, recipientId: string): boolean => {
  if (typeof window === 'undefined') return true
  initializeSampleData()

  const limit = getDailyLimit(giverId)
  if (limit.limitReached) {
    return false
  }

  // Check if already gave to this person today
  const today = new Date().toISOString().split('T')[0]
  const kudosList: Kudos[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.KUDOS) || '[]')
  const alreadyGave = kudosList.some(k => 
    k.giverId === giverId &&
    k.recipientId === recipientId &&
    k.createdAt.startsWith(today)
  )

  return !alreadyGave
}

// Badges
export const getBadgesByTeammate = (teammateId: string): Badge[] => {
  if (typeof window === 'undefined') return []
  initializeSampleData()

  const badges: Badge[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.BADGES) || '[]')
  return badges.filter(b => b.teammateId === teammateId).sort((a, b) => 
    new Date(b.earnedAt).getTime() - new Date(a.earnedAt).getTime()
  )
}

const awardBadge = (teammateId: string, badgeType: BadgeType): void => {
  const badges: Badge[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.BADGES) || '[]')
  
  // Check if already has badge
  if (badges.some(b => b.teammateId === teammateId && b.badgeType === badgeType)) {
    return
  }

  const newBadge: Badge = {
    id: `badge_${Date.now()}_${badgeType}`,
    teammateId,
    badgeType,
    earnedAt: new Date().toISOString(),
  }

  badges.push(newBadge)
  localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(badges))
}

const checkAndAwardBadges = (recipientId: string, giverId: string | null): void => {
  const kudosList: Kudos[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.KUDOS) || '[]')
  const recipientKudos = kudosList.filter(k => k.recipientId === recipientId)

  // Rising Star - first kudos
  if (recipientKudos.length === 1) {
    awardBadge(recipientId, 'RISING_STAR')
  }

  // Team Player - 5+ Team Player kudos
  const teamPlayerCount = recipientKudos.filter(k => k.category === 'TEAM_PLAYER').length
  if (teamPlayerCount >= 5) {
    awardBadge(recipientId, 'TEAM_PLAYER')
  }

  // Customer Champion - 5+ Customer First kudos
  const customerCount = recipientKudos.filter(k => k.category === 'CUSTOMER_FIRST').length
  if (customerCount >= 5) {
    awardBadge(recipientId, 'CUSTOMER_CHAMPION')
  }

  // Problem Solver - 3+ Problem Solver kudos
  const problemSolverCount = recipientKudos.filter(k => k.category === 'PROBLEM_SOLVER').length
  if (problemSolverCount >= 3) {
    awardBadge(recipientId, 'PROBLEM_SOLVER')
  }

  // Values Leader - kudos in all 5 categories
  const categories = new Set(recipientKudos.map(k => k.category))
  if (categories.size >= 5) {
    awardBadge(recipientId, 'VALUES_LEADER')
  }

  // Recognition Champion - gave 10+ kudos
  if (giverId) {
    const givenCount = kudosList.filter(k => k.giverId === giverId).length
    if (givenCount >= 10) {
      awardBadge(giverId, 'RECOGNITION_CHAMPION')
    }
  }
}

// Leaderboard
export const getLeaderboard = (storeId: string): any[] => {
  if (typeof window === 'undefined') return []
  initializeSampleData()

  const now = new Date()
  const dayOfWeek = now.getDay()
  const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1)
  const monday = new Date(now)
  monday.setDate(diff)
  monday.setHours(0, 0, 0, 0)

  const kudosList: Kudos[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.KUDOS) || '[]')
  const teammates: Teammate[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEAMMATES) || '[]')

  const counts = new Map<string, { teammate: Teammate; count: number }>()

  kudosList.forEach(kudos => {
    if (kudos.storeId === storeId && new Date(kudos.createdAt) >= monday) {
      const recipientId = kudos.recipientId
      const teammate = teammates.find(t => t.id === recipientId)
      if (teammate) {
        if (!counts.has(recipientId)) {
          counts.set(recipientId, { teammate, count: 0 })
        }
        counts.get(recipientId)!.count++
      }
    }
  })

  return Array.from(counts.values())
    .map(({ teammate, count }) => ({
      teammateId: teammate.id,
      first_name: teammate.firstName,
      last_initial: teammate.lastInitial,
      department: teammate.department,
      kudosCount: count,
    }))
    .sort((a, b) => {
      if (b.kudosCount !== a.kudosCount) {
        return b.kudosCount - a.kudosCount
      }
      return a.first_name.localeCompare(b.first_name)
    })
    .slice(0, 5)
}

// Stats for manager dashboard
export interface DepartmentStat {
  department: string
  totalKudos: number
}

export interface TeammateStat {
  id: string
  first_name: string
  last_initial: string
  department: string
  kudosReceived: number
  kudosGiven: number
}

export const getManagerStats = (storeId: string, dateRange: 'week' | 'month' | 'all') => {
  if (typeof window === 'undefined') return {
    topRecipients: [],
    topGivers: [],
    departmentStats: [],
    recentKudos: [],
    totalKudos: { week: 0, month: 0, allTime: 0 }
  }

  initializeSampleData()

  // Calculate date range
  let startDate = new Date()
  if (dateRange === 'week') {
    const dayOfWeek = startDate.getDay()
    const diff = startDate.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1)
    startDate = new Date(startDate.setDate(diff))
  } else if (dateRange === 'month') {
    startDate = new Date(startDate.getFullYear(), startDate.getMonth(), 1)
  } else {
    startDate = new Date('2000-01-01')
  }
  startDate.setHours(0, 0, 0, 0)

  const kudosList: Kudos[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.KUDOS) || '[]')
  const teammates: Teammate[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEAMMATES) || '[]')

  const filteredKudos = kudosList.filter(k => 
    k.storeId === storeId && new Date(k.createdAt) >= startDate
  )

  // Process stats
  const recipientMap = new Map<string, TeammateStat>()
  const giverMap = new Map<string, TeammateStat>()
  const deptMap = new Map<string, number>()

  filteredKudos.forEach(kudos => {
    const recipient = teammates.find(t => t.id === kudos.recipientId)
    if (recipient) {
      if (!recipientMap.has(recipient.id)) {
        recipientMap.set(recipient.id, {
          id: recipient.id,
          first_name: recipient.firstName,
          last_initial: recipient.lastInitial,
          department: recipient.department,
          kudosReceived: 0,
          kudosGiven: 0
        })
      }
      recipientMap.get(recipient.id)!.kudosReceived++
      deptMap.set(recipient.department, (deptMap.get(recipient.department) || 0) + 1)
    }

    if (kudos.giverId) {
      const giver = teammates.find(t => t.id === kudos.giverId)
      if (giver) {
        if (!giverMap.has(giver.id)) {
          giverMap.set(giver.id, {
            id: giver.id,
            first_name: giver.firstName,
            last_initial: giver.lastInitial,
            department: giver.department,
            kudosReceived: 0,
            kudosGiven: 0
          })
        }
        giverMap.get(giver.id)!.kudosGiven++
      }
    }
  })

  const topRecipients = Array.from(recipientMap.values())
    .sort((a, b) => b.kudosReceived - a.kudosReceived)
    .slice(0, 10)

  const topGivers = Array.from(giverMap.values())
    .sort((a, b) => b.kudosGiven - a.kudosGiven)
    .slice(0, 5)

  const departmentStats: DepartmentStat[] = Array.from(deptMap.entries())
    .map(([department, totalKudos]) => ({ department, totalKudos }))
    .sort((a, b) => b.totalKudos - a.totalKudos)

  const recentKudos = getKudos(storeId, 10)

  // Total counts
  const weekStart = new Date()
  weekStart.setDate(weekStart.getDate() - 7)
  weekStart.setHours(0, 0, 0, 0)

  const monthStart = new Date()
  monthStart.setDate(1)
  monthStart.setHours(0, 0, 0, 0)

  const totalKudos = {
    week: kudosList.filter(k => k.storeId === storeId && new Date(k.createdAt) >= weekStart).length,
    month: kudosList.filter(k => k.storeId === storeId && new Date(k.createdAt) >= monthStart).length,
    allTime: kudosList.filter(k => k.storeId === storeId).length
  }

  return {
    topRecipients,
    topGivers,
    departmentStats,
    recentKudos,
    totalKudos
  }
}
