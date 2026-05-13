// In-memory data store for prototype
// In production, this would be replaced with a real database

import type { 
  Teammate, 
  Kudos, 
  Badge, 
  DailyKudosCount, 
  StoreSettings,
  KudosWithTeammates,
  TeammateStats,
  CategoryTag
} from './types';

// Mock store ID for prototype
export const PROTOTYPE_STORE_ID = 'store-001';

// Badge definitions
export const BADGES: Badge[] = [
  {
    id: 'first-kudos',
    name: 'First Kudos',
    description: 'Received your first recognition!',
    icon: '⭐',
    threshold: 1,
  },
  {
    id: 'rising-star',
    name: 'Rising Star',
    description: 'Received 5 kudos',
    icon: '🌟',
    threshold: 5,
  },
  {
    id: 'team-mvp',
    name: 'Team MVP',
    description: 'Received 10 kudos',
    icon: '🏆',
    threshold: 10,
  },
  {
    id: 'legend',
    name: 'Store Legend',
    description: 'Received 25 kudos',
    icon: '👑',
    threshold: 25,
  },
  {
    id: 'teamwork-champ',
    name: 'Teamwork Champ',
    description: 'Received 5 Teamwork kudos',
    icon: '🤝',
    threshold: 5,
    category: 'Teamwork',
  },
  {
    id: 'customer-hero',
    name: 'Customer Hero',
    description: 'Received 5 Great Service kudos',
    icon: '🦸',
    threshold: 5,
    category: 'Great Service',
  },
  {
    id: 'values-champion',
    name: 'Values Champion',
    description: 'Received 5 Lived a DSG Value kudos',
    icon: '💪',
    threshold: 5,
    category: 'Lived a DSG Value',
  },
];

// Mock teammate roster (simulating Lineup/Homeplate data)
const mockTeammates: Teammate[] = [
  { id: 't1', firstName: 'Alex', lastName: 'Johnson', role: 'Sales Associate', storeId: PROTOTYPE_STORE_ID, email: 'alex.johnson@dcsg.com' },
  { id: 't2', firstName: 'Jordan', lastName: 'Smith', role: 'Cashier', storeId: PROTOTYPE_STORE_ID },
  { id: 't3', firstName: 'Casey', lastName: 'Williams', role: 'Footwear Specialist', storeId: PROTOTYPE_STORE_ID, email: 'casey.williams@dcsg.com' },
  { id: 't4', firstName: 'Morgan', lastName: 'Brown', role: 'Team Lead', storeId: PROTOTYPE_STORE_ID, email: 'morgan.brown@dcsg.com', isManager: true },
  { id: 't5', firstName: 'Taylor', lastName: 'Davis', role: 'Stock Associate', storeId: PROTOTYPE_STORE_ID },
  { id: 't6', firstName: 'Riley', lastName: 'Martinez', role: 'Customer Service', storeId: PROTOTYPE_STORE_ID, email: 'riley.martinez@dcsg.com' },
  { id: 't7', firstName: 'Jamie', lastName: 'Garcia', role: 'Apparel Specialist', storeId: PROTOTYPE_STORE_ID },
  { id: 't8', firstName: 'Drew', lastName: 'Wilson', role: 'Sales Associate', storeId: PROTOTYPE_STORE_ID },
  { id: 't9', firstName: 'Sam', lastName: 'Anderson', role: 'Fitness Specialist', storeId: PROTOTYPE_STORE_ID, email: 'sam.anderson@dcsg.com' },
  { id: 't10', firstName: 'Quinn', lastName: 'Thomas', role: 'Store Manager', storeId: PROTOTYPE_STORE_ID, email: 'quinn.thomas@dcsg.com', isManager: true },
];

// In-memory stores
let kudos: Kudos[] = [];
let dailyKudosCounts: DailyKudosCount[] = [];

// Initialize with some sample kudos for demo
const initSampleKudos = () => {
  const today = new Date();
  const sampleKudos: Kudos[] = [
    {
      id: 'k1',
      recipientId: 't3',
      senderId: 't1',
      message: 'Casey helped a customer find the perfect running shoes and spent 30 minutes making sure the fit was right. True dedication!',
      category: 'Great Service',
      createdAt: new Date(today.getTime() - 2 * 60 * 60 * 1000).toISOString(),
      storeId: PROTOTYPE_STORE_ID,
    },
    {
      id: 'k2',
      recipientId: 't5',
      senderId: 't4',
      message: 'Taylor jumped in to help with the shipment even though it was not their department. Great teamwork!',
      category: 'Teamwork',
      createdAt: new Date(today.getTime() - 4 * 60 * 60 * 1000).toISOString(),
      storeId: PROTOTYPE_STORE_ID,
    },
    {
      id: 'k3',
      recipientId: 't6',
      senderId: 't2',
      message: 'Riley went above and beyond handling a difficult return situation with patience and professionalism.',
      category: 'Lived a DSG Value',
      createdAt: new Date(today.getTime() - 6 * 60 * 60 * 1000).toISOString(),
      storeId: PROTOTYPE_STORE_ID,
    },
    {
      id: 'k4',
      recipientId: 't1',
      senderId: 't3',
      message: 'Alex trained the new hire on our POS system. Thanks for being such a great mentor!',
      category: 'Mentor',
      createdAt: new Date(today.getTime() - 8 * 60 * 60 * 1000).toISOString(),
      storeId: PROTOTYPE_STORE_ID,
    },
    {
      id: 'k5',
      recipientId: 't9',
      senderId: 't7',
      message: 'Sam figured out how to fix the display that was broken for weeks. Problem solved!',
      category: 'Problem Solver',
      createdAt: new Date(today.getTime() - 24 * 60 * 60 * 1000).toISOString(),
      storeId: PROTOTYPE_STORE_ID,
    },
  ];
  kudos = sampleKudos;
};

// Initialize sample data
initSampleKudos();

// Store settings
const storeSettings: StoreSettings = {
  storeId: PROTOTYPE_STORE_ID,
  dailyKudosLimit: 5, // Default daily cap
};

// Helper functions
function getTodayDateString(): string {
  return new Date().toISOString().split('T')[0];
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Data access functions
export function getTeammates(storeId: string): Teammate[] {
  return mockTeammates.filter(t => t.storeId === storeId);
}

export function getTeammateById(id: string): Teammate | undefined {
  return mockTeammates.find(t => t.id === id);
}

export function getKudos(storeId: string, options?: { 
  limit?: number; 
  recipientId?: string;
  senderId?: string;
  since?: string;
}): KudosWithTeammates[] {
  let filtered = kudos.filter(k => k.storeId === storeId);
  
  if (options?.recipientId) {
    filtered = filtered.filter(k => k.recipientId === options.recipientId);
  }
  
  if (options?.senderId) {
    filtered = filtered.filter(k => k.senderId === options.senderId);
  }
  
  if (options?.since) {
    const sinceDate = new Date(options.since);
    filtered = filtered.filter(k => new Date(k.createdAt) >= sinceDate);
  }
  
  // Sort by most recent first
  filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  
  if (options?.limit) {
    filtered = filtered.slice(0, options.limit);
  }
  
  // Enrich with teammate data
  return filtered.map(k => ({
    ...k,
    recipient: getTeammateById(k.recipientId)!,
    sender: getTeammateById(k.senderId)!,
  })).filter(k => k.recipient && k.sender);
}

export function getDailyKudosCount(teammateId: string): number {
  const today = getTodayDateString();
  const record = dailyKudosCounts.find(
    d => d.teammateId === teammateId && d.date === today
  );
  return record?.count || 0;
}

export function canGiveKudos(senderId: string, storeId: string): { allowed: boolean; remaining: number; message?: string } {
  const count = getDailyKudosCount(senderId);
  const limit = storeSettings.dailyKudosLimit;
  const remaining = Math.max(0, limit - count);
  
  if (count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      message: `You've reached your daily limit of ${limit} kudos. Come back tomorrow to recognize more teammates!`,
    };
  }
  
  return { allowed: true, remaining };
}

export function addKudos(submission: Omit<Kudos, 'id' | 'createdAt'>): Kudos {
  const newKudos: Kudos = {
    ...submission,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  
  kudos.unshift(newKudos);
  
  // Update daily count
  const today = getTodayDateString();
  const existingCount = dailyKudosCounts.find(
    d => d.teammateId === submission.senderId && d.date === today
  );
  
  if (existingCount) {
    existingCount.count++;
  } else {
    dailyKudosCounts.push({
      teammateId: submission.senderId,
      date: today,
      count: 1,
    });
  }
  
  return newKudos;
}

export function getTeammateStats(storeId: string): TeammateStats[] {
  const teammates = getTeammates(storeId);
  
  return teammates.map(teammate => {
    const received = kudos.filter(k => k.recipientId === teammate.id);
    const given = kudos.filter(k => k.senderId === teammate.id);
    
    // Calculate category breakdown
    const categoryBreakdown = {} as Record<CategoryTag, number>;
    for (const k of received) {
      categoryBreakdown[k.category] = (categoryBreakdown[k.category] || 0) + 1;
    }
    
    // Determine earned badges
    const earnedBadges: Badge[] = [];
    const totalReceived = received.length;
    
    for (const badge of BADGES) {
      if (badge.category) {
        // Category-specific badge
        const categoryCount = categoryBreakdown[badge.category] || 0;
        if (categoryCount >= badge.threshold) {
          earnedBadges.push(badge);
        }
      } else {
        // General badge
        if (totalReceived >= badge.threshold) {
          earnedBadges.push(badge);
        }
      }
    }
    
    return {
      teammateId: teammate.id,
      teammate,
      kudosReceived: totalReceived,
      kudosGiven: given.length,
      badges: earnedBadges,
      categoryBreakdown,
    };
  });
}

export function getCategoryTrends(storeId: string) {
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
  
  const thisWeek = kudos.filter(k => 
    k.storeId === storeId && new Date(k.createdAt) >= weekAgo
  );
  
  const lastWeek = kudos.filter(k => 
    k.storeId === storeId && 
    new Date(k.createdAt) >= twoWeeksAgo && 
    new Date(k.createdAt) < weekAgo
  );
  
  const categories: CategoryTag[] = ['Great Service', 'Teamwork', 'Lived a DSG Value', 'Customer Hero', 'Problem Solver', 'Mentor'];
  
  return categories.map(category => {
    const thisWeekCount = thisWeek.filter(k => k.category === category).length;
    const lastWeekCount = lastWeek.filter(k => k.category === category).length;
    
    let percentageChange = 0;
    if (lastWeekCount > 0) {
      percentageChange = Math.round(((thisWeekCount - lastWeekCount) / lastWeekCount) * 100);
    } else if (thisWeekCount > 0) {
      percentageChange = 100;
    }
    
    return {
      category,
      count: thisWeekCount,
      percentageChange,
    };
  }).sort((a, b) => b.count - a.count);
}

export function getStoreSettings(storeId: string): StoreSettings {
  return storeSettings;
}

export function getTotalKudosToday(storeId: string): number {
  const today = getTodayDateString();
  return kudos.filter(k => 
    k.storeId === storeId && k.createdAt.startsWith(today)
  ).length;
}
