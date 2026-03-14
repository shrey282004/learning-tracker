const DATA_FILE = 'streak-data.json'
const DATA_DIR = process.cwd()

interface StudyData {
  dates: string[]
}

function getDataPath(): string {
  return `${DATA_DIR}/${DATA_FILE}`
}

export function getStudyData(): StudyData {
  try {
    const fs = require('fs')
    const path = getDataPath()
    if (fs.existsSync(path)) {
      const content = fs.readFileSync(path, 'utf-8')
      return JSON.parse(content)
    }
  } catch (error) {
    console.error('Error reading study data:', error)
  }
  return { dates: [] }
}

export function saveStudyData(data: StudyData): void {
  try {
    const fs = require('fs')
    const path = getDataPath()
    fs.writeFileSync(path, JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('Error saving study data:', error)
  }
}

export function hasStudiedToday(): boolean {
  const data = getStudyData()
  const today = new Date().toISOString().split('T')[0]
  return data.dates.includes(today)
}

export function addStudyDate(): void {
  const data = getStudyData()
  const today = new Date().toISOString().split('T')[0]
  if (!data.dates.includes(today)) {
    data.dates.unshift(today) // Add to the beginning for newest first
    saveStudyData(data)
  }
}

export function calculateStreak(dates: string[]): number {
  if (dates.length === 0) return 0

  let streak = 1
  const today = new Date()
  
  // Check if the most recent entry is today or yesterday
  const lastDate = new Date(dates[0])
  const daysDiff = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24))
  
  if (daysDiff > 1) {
    // If more than 1 day has passed, streak is reset
    return 0
  }

  // Calculate streak
  for (let i = 0; i < dates.length - 1; i++) {
    const currentDate = new Date(dates[i])
    const nextDate = new Date(dates[i + 1])
    const diff = Math.floor((currentDate.getTime() - nextDate.getTime()) / (1000 * 60 * 60 * 24))

    if (diff === 1) {
      streak++
    } else {
      break
    }
  }

  return streak
}
