// Database Types
export type KudosCategory = 'ABOVE_BEYOND' | 'TEAM_PLAYER' | 'PROBLEM_SOLVER' | 'DSG_VALUES' | 'CUSTOMER_FIRST'

export type BadgeType = 
  | 'RISING_STAR'
  | 'TEAM_PLAYER'
  | 'CUSTOMER_CHAMPION'
  | 'PROBLEM_SOLVER'
  | 'VALUES_LEADER'
  | 'RECOGNITION_CHAMPION'

export interface Teammate {
  id: string
  firstName: string
  lastInitial: string
  employeeNumber: string
  department: string
  storeId: string
  avatarUrl?: string
  pointsBalance: number
  pointsLifetime: number
  createdAt: string
}

export interface Kudos {
  id: string
  giverId?: string
  recipientId: string
  storeId: string
  category: KudosCategory
  message?: string
  isSpotlighted: boolean
  createdAt: string
  // Joined fields
  giver?: Teammate
  recipient?: Teammate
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

export interface DailyKudosLimit {
  giverId: string
  date: string
  countGiven: number
}

// UI Types
export interface KudosCategoryInfo {
  id: KudosCategory
  icon: string
  label: string
  description: string
}

export const KUDOS_CATEGORIES: KudosCategoryInfo[] = [
  {
    id: 'ABOVE_BEYOND',
    icon: '🏆',
    label: 'Above & Beyond',
    description: 'Went the extra mile'
  },
  {
    id: 'TEAM_PLAYER',
    icon: '🤝',
    label: 'Team Player',
    description: "Always has the team's back"
  },
  {
    id: 'PROBLEM_SOLVER',
    icon: '💡',
    label: 'Problem Solver',
    description: 'Found a creative fix'
  },
  {
    id: 'DSG_VALUES',
    icon: '❤️',
    label: 'DSG Values',
    description: 'Embodied our mission'
  },
  {
    id: 'CUSTOMER_FIRST',
    icon: '🚀',
    label: 'Customer First',
    description: 'Delivered exceptional customer experience'
  }
]

export const BADGE_INFO: Record<BadgeType, { label: string; description: string; icon: string }> = {
  RISING_STAR: {
    label: 'Rising Star',
    description: 'Received first kudos',
    icon: '⭐'
  },
  TEAM_PLAYER: {
    label: 'Team Player',
    description: 'Received 5+ kudos in Team Player category',
    icon: '🤝'
  },
  CUSTOMER_CHAMPION: {
    label: 'Customer Champion',
    description: 'Received 5+ kudos in Customer First category',
    icon: '🚀'
  },
  PROBLEM_SOLVER: {
    label: 'Problem Solver',
    description: 'Received 3+ kudos in Problem Solver category',
    icon: '💡'
  },
  VALUES_LEADER: {
    label: 'Values Leader',
    description: 'Received kudos in all 5 categories',
    icon: '🏅'
  },
  RECOGNITION_CHAMPION: {
    label: 'Recognition Champion',
    description: 'Gave 10+ kudos',
    icon: '🎖️'
  }
}

export const POINTS_PER_KUDOS = 1
export const MAX_KUDOS_PER_DAY = 3
export const MESSAGE_MAX_LENGTH = 140
