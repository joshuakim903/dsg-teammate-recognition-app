import { NextRequest, NextResponse } from 'next/server'
import { MAX_KUDOS_PER_DAY } from '@/lib/types'

// Note: This API route is a placeholder for server-side operations
// The actual logic runs client-side using local storage
// This is for development without Supabase

export async function POST(request: NextRequest) {
  return NextResponse.json({ 
    error: 'This endpoint should be called client-side',
    message: 'Use the local storage methods directly in the browser'
  }, { status: 501 })
}

export async function GET(request: NextRequest) {
  return NextResponse.json({ 
    error: 'This endpoint should be called client-side',
    message: 'Use the local storage methods directly in the browser'
  }, { status: 501 })
}
