import { NextResponse } from 'next/server'
import { getStudyData, addStudyDate, calculateStreak } from '@/lib/streakLogic'

export async function GET() {
  try {
    const data = getStudyData()
    const currentStreak = calculateStreak(data.dates)
    const lastStudyDate = data.dates.length > 0 ? data.dates[0] : null

    return NextResponse.json({
      currentStreak,
      totalDayStudied: data.dates.length,
      lastStudyDate,
    })
  } catch (error) {
    console.error('Error in /api/streak:', error)
    return NextResponse.json(
      { error: 'Failed to get streak data' },
      { status: 500 }
    )
  }
}
