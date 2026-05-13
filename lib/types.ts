// Core data types for the DSG Teammate Recognition App

export type CategoryTag = 
  | 'Great Service' 
  | 'Teamwork' 
  | 'Lived a DSG Value' 
  | 'Customer Hero' 
  | 'Problem Solver'
  | 'Mentor';

export interface Teammate {
  id: string;
  firstName: string;
  lastName: string;
  role?: string;
  storeId: string;
  email?: string; // May not have DSG email
  isManager?: boolean;
}

export interface Kudos {
  id: string;
  recipientId: string;
  senderId: string;
  message: string;
  category: CategoryTag;
  createdAt: string; // ISO date string
  storeId: string;
}

export interface KudosWithTeammates extends Kudos {
  recipient: Teammate;
  sender: Teammate;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string; // Emoji or icon identifier
  threshold: number; // Number of kudos to earn
  category?: CategoryTag; // If category-specific
}

export interface TeammateStats {
  teammateId: string;
  teammate: Teammate;
  kudosReceived: number;
  kudosGiven: number;
  badges: Badge[];
  categoryBreakdown: Record<CategoryTag, number>;
}

export interface DailyKudosCount {
  teammateId: string;
  date: string; // YYYY-MM-DD
  count: number;
}

export interface StoreSettings {
  storeId: string;
  dailyKudosLimit: number; // Per-teammate daily cap
}

export interface ModerationResult {
  passed: boolean;
  reason?: 'profanity' | 'pii' | 'gibberish' | 'too_short';
  message?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface KudosSubmission {
  recipientId: string;
  senderId: string;
  message: string;
  category: CategoryTag;
  storeId: string;
}

export interface CategoryTrend {
  category: CategoryTag;
  count: number;
  percentageChange: number; // vs previous period
}
