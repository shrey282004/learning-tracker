'use client'

import { useEffect, useState } from 'react'
import StreakCard from '@/components/StreakCard'
import StudyButton from '@/components/StudyButton'

interface StreakData {
  currentStreak: number
  totalDayStudied: number
  lastStudyDate: string | null
}

export default function Home() {
  const [streakData, setStreakData] = useState<StreakData>({
    currentStreak: 0,
    totalDayStudied: 0,
    lastStudyDate: null,
  })
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null)

  const fetchStreakData = async () => {
    try {
      const response = await fetch('/api/streak')
      const data = await response.json()
      setStreakData(data)
    } catch (error) {
      console.error('Failed to fetch streak data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStreakData()
  }, [])

  const handleStudyToday = async () => {
    try {
      const response = await fetch('/api/study', { method: 'POST' })
      const data = await response.json()

      if (response.ok) {
        setMessage({ type: 'success', text: data.message || 'Great! Study recorded! 🎉' })
        await fetchStreakData()
      } else {
        setMessage({ type: 'info', text: data.message || 'Something went wrong' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to record study' })
      console.error('Error:', error)
    }

    // Clear message after 3 seconds
    setTimeout(() => setMessage(null), 3000)
  }

  if (loading) {
    return <div className="text-center py-12">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Your Learning Journey! 🚀</h2>
        <p className="text-gray-600">Keep up your daily learning habits and watch your streak grow</p>
      </div>

      {message && (
        <div
          className={`p-4 rounded-lg ${
            message.type === 'success'
              ? 'bg-green-50 border border-green-200 text-green-800'
              : message.type === 'error'
              ? 'bg-red-50 border border-red-200 text-red-800'
              : 'bg-blue-50 border border-blue-200 text-blue-800'
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StreakCard
          title="Current Streak"
          value={streakData.currentStreak}
          unit="days"
          icon="🔥"
        />
        <StreakCard
          title="Total Study Days"
          value={streakData.totalDayStudied}
          unit="days"
          icon="📖"
        />
        <StreakCard
          title="Last Studied"
          value={streakData.lastStudyDate ? new Date(streakData.lastStudyDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          }) : 'Never'}
          unit=""
          icon="📅"
        />
      </div>

      <div className="flex justify-center mt-8">
        <StudyButton onClick={handleStudyToday} />
      </div>
    </div>
  )
}
