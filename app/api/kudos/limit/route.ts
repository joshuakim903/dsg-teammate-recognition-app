import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  return NextResponse.json({ 
    error: 'This endpoint should be called client-side',
    message: 'Use the local storage methods directly in the browser'
  }, { status: 501 })
}
