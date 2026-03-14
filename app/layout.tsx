import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Daily Learning Streak Tracker',
  description: 'Track your daily learning habits and maintain your study streak',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <nav className="bg-white shadow">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-xl font-bold text-blue-600">📚 Streak Tracker</h1>
              <div className="space-x-4">
                <a href="/" className="text-gray-600 hover:text-blue-600">Home</a>
                <a href="/history" className="text-gray-600 hover:text-blue-600">History</a>
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
