export type KudosCategory =
  | 'ABOVE_BEYOND'
  | 'TEAM_PLAYER'
  | 'PROBLEM_SOLVER'
  | 'DSG_VALUES'
  | 'CUSTOMER_FIRST'

export type BadgeType =
  | 'RISING_STAR'
  | 'TEAM_PLAYER_BADGE'
  | 'CUSTOMER_CHAMPION'
  | 'PROBLEM_SOLVER_BADGE'
  | 'VALUES_LEADER'
  | 'RECOGNITION_CHAMPION'

export interface Teammate {
  id: string
  firstName: string
  lastInitial: string
  employeeNumber: string
  department: string
  storeId: string
  pointsBalance: number
  pointsLifetime: number
  createdAt: string
}

export interface Kudos {
  id: string
  giverId: string | null
  giver?: { firstName: string; lastInitial: string } | null
  recipientId: string
  recipient?: { firstName: string; lastInitial: string; department: string }
  storeId: string
  category: KudosCategory
  message?: string
  isSpotlighted: boolean
  createdAt: string
}

export interface Badge {
  id: string
  teammateId: string
  badgeType: BadgeType
  earnedAt: string
}

export interface RewardClaim {
  id: string
  teammateId: string
  rewardType: string
  claimCode: string
  pointsRedeemed: number
  claimedAt: string
  redeemedAt?: string
}

export interface DailyLimit {
  giverId: string
  date: string
  countGiven: number
  recipientIds: string[]
}
