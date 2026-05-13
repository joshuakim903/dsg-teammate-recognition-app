// GET /api/stats - Get aggregated stats for manager dashboard
import { NextResponse } from 'next/server';
import { 
  getTeammateStats, 
  getCategoryTrends, 
  getTotalKudosToday,
  getKudos,
  PROTOTYPE_STORE_ID 
} from '@/lib/store';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const storeId = searchParams.get('storeId') || PROTOTYPE_STORE_ID;
  
  try {
    const teammateStats = getTeammateStats(storeId);
    const categoryTrends = getCategoryTrends(storeId);
    const todayCount = getTotalKudosToday(storeId);
    
    // Get top performers (by kudos received, limited to top 5)
    const topPerformers = [...teammateStats]
      .sort((a, b) => b.kudosReceived - a.kudosReceived)
      .slice(0, 5)
      .filter(t => t.kudosReceived > 0);
    
    // Get most active recognizers (by kudos given, limited to top 5)
    const topRecognizers = [...teammateStats]
      .sort((a, b) => b.kudosGiven - a.kudosGiven)
      .slice(0, 5)
      .filter(t => t.kudosGiven > 0);
    
    // Get recent kudos for context
    const recentKudos = getKudos(storeId, { limit: 10 });
    
    // Calculate totals
    const totalKudos = teammateStats.reduce((sum, t) => sum + t.kudosReceived, 0);
    const activeTeammates = teammateStats.filter(t => t.kudosReceived > 0 || t.kudosGiven > 0).length;
    const totalTeammates = teammateStats.length;
    
    return NextResponse.json({
      success: true,
      data: {
        summary: {
          totalKudos,
          todayCount,
          activeTeammates,
          totalTeammates,
          participationRate: totalTeammates > 0 
            ? Math.round((activeTeammates / totalTeammates) * 100) 
            : 0,
        },
        topPerformers,
        topRecognizers,
        categoryTrends,
        recentKudos,
        allStats: teammateStats,
      },
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
