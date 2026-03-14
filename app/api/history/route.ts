import { NextResponse } from 'next/server'
import { getStudyData } from '@/lib/streakLogic'

export async function GET() {
  try {
    const data = getStudyData()
    return NextResponse.json({
      dates: data.dates,
    })
  } catch (error) {
    console.error('Error in /api/history:', error)
    return NextResponse.json(
      { error: 'Failed to get history' },
      { status: 500 }
    )
  }
}
