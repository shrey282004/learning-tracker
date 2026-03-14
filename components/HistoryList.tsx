interface HistoryListProps {
  dates: string[]
}

export default function HistoryList({ dates }: HistoryListProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="divide-y">
        {dates.map((date, index) => {
          const formattedDate = new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })
          return (
            <div
              key={index}
              className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <span className="text-gray-700">{formattedDate}</span>
              <span className="text-2xl">📖</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
