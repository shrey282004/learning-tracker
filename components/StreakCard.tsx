interface StreakCardProps {
  title: string
  value: string | number
  unit: string
  icon: string
}

export default function StreakCard({ title, value, unit, icon }: StreakCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {value} <span className="text-lg text-gray-600">{unit}</span>
          </p>
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
    </div>
  )
}
