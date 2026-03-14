'use client'

import { useEffect, useState } from 'react'
import HistoryList from '@/components/HistoryList'

export default function HistoryPage() {
  const [dates, setDates] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch('/api/history')
        const data = await response.json()
        setDates(data.dates || [])
      } catch (error) {
        console.error('Failed to fetch history:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [])

  if (loading) {
    return <div className="text-center py-12">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Study History 📚</h2>
        <p className="text-gray-600">All your study sessions recorded</p>
      </div>

      {dates.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500 text-lg">No study sessions recorded yet. Start your journey today! 🚀</p>
        </div>
      ) : (
        <HistoryList dates={dates} />
      )}
    </div>
  )
}
