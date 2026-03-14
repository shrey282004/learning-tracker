import { NextResponse } from 'next/server'
import { getStudyData, addStudyDate, hasStudiedToday } from '@/lib/streakLogic'

export async function POST() {
  try {
    if (hasStudiedToday()) {
      return NextResponse.json(
        { message: 'You have already marked today.' },
        { status: 400 }
      )
    }

    addStudyDate()
    return NextResponse.json({
      message: 'Great! Study recorded! 🎉',
      success: true,
    })
  } catch (error) {
    console.error('Error in /api/study:', error)
    return NextResponse.json(
      { error: 'Failed to record study' },
      { status: 500 }
    )
  }
}
