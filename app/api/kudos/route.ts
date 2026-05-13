// POST /api/kudos - Submit a kudos
// GET /api/kudos - Get kudos list
import { NextResponse } from 'next/server';
import { 
  getKudos, 
  addKudos, 
  canGiveKudos, 
  getTeammateById,
  PROTOTYPE_STORE_ID 
} from '@/lib/store';
import { moderateMessage, sanitizeMessage } from '@/lib/moderation';
import type { CategoryTag } from '@/lib/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const storeId = searchParams.get('storeId') || PROTOTYPE_STORE_ID;
  const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : 50;
  const recipientId = searchParams.get('recipientId') || undefined;
  const senderId = searchParams.get('senderId') || undefined;
  const since = searchParams.get('since') || undefined;
  
  try {
    const kudos = getKudos(storeId, { limit, recipientId, senderId, since });
    
    return NextResponse.json({
      success: true,
      data: kudos,
    });
  } catch (error) {
    console.error('Error fetching kudos:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch kudos' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { recipientId, senderId, message, category, storeId = PROTOTYPE_STORE_ID } = body;
    
    // Validate required fields
    if (!recipientId || !senderId || !message || !category) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: recipientId, senderId, message, category' },
        { status: 400 }
      );
    }
    
    // Validate sender and recipient exist
    const sender = getTeammateById(senderId);
    const recipient = getTeammateById(recipientId);
    
    if (!sender) {
      return NextResponse.json(
        { success: false, error: 'Sender not found in roster' },
        { status: 400 }
      );
    }
    
    if (!recipient) {
      return NextResponse.json(
        { success: false, error: 'Recipient not found in roster' },
        { status: 400 }
      );
    }
    
    // Prevent self-kudos
    if (senderId === recipientId) {
      return NextResponse.json(
        { success: false, error: 'You cannot give kudos to yourself' },
        { status: 400 }
      );
    }
    
    // Check daily limit
    const limitCheck = canGiveKudos(senderId, storeId);
    if (!limitCheck.allowed) {
      return NextResponse.json(
        { success: false, error: limitCheck.message },
        { status: 429 }
      );
    }
    
    // Moderate message
    const moderationResult = moderateMessage(message);
    if (!moderationResult.passed) {
      return NextResponse.json(
        { 
          success: false, 
          error: moderationResult.message,
          moderationReason: moderationResult.reason 
        },
        { status: 400 }
      );
    }
    
    // Validate category
    const validCategories: CategoryTag[] = [
      'Great Service', 
      'Teamwork', 
      'Lived a DSG Value', 
      'Customer Hero', 
      'Problem Solver', 
      'Mentor'
    ];
    
    if (!validCategories.includes(category)) {
      return NextResponse.json(
        { success: false, error: 'Invalid category' },
        { status: 400 }
      );
    }
    
    // Sanitize and create kudos
    const sanitizedMessage = sanitizeMessage(message);
    
    const newKudos = addKudos({
      recipientId,
      senderId,
      message: sanitizedMessage,
      category,
      storeId,
    });
    
    // Enrich response with teammate info
    const enrichedKudos = {
      ...newKudos,
      recipient,
      sender,
    };
    
    return NextResponse.json({
      success: true,
      data: enrichedKudos,
      remaining: limitCheck.remaining - 1,
    });
    
  } catch (error) {
    console.error('Error creating kudos:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create kudos' },
      { status: 500 }
    );
  }
}
