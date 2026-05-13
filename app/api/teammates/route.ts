// GET /api/teammates - Get store roster
import { NextResponse } from 'next/server';
import { getTeammates, PROTOTYPE_STORE_ID } from '@/lib/store';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const storeId = searchParams.get('storeId') || PROTOTYPE_STORE_ID;
  
  try {
    const teammates = getTeammates(storeId);
    
    return NextResponse.json({
      success: true,
      data: teammates,
    });
  } catch (error) {
    console.error('Error fetching teammates:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch teammates' },
      { status: 500 }
    );
  }
}
