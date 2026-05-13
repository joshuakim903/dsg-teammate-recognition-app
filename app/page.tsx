import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Header */}
      <header className="bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <span>🏆</span>
            <span>DSG Teammate Recognition</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Kudos Board
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Celebrate your teammates. Recognize great work. Build a winning culture.
          </p>
        </div>
      </header>

      {/* Navigation Cards */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Give Kudos */}
          <Link href="/give" className="group">
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 h-full border border-gray-100 group-hover:border-red-200">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">
                🎉
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Give Kudos</h2>
              <p className="text-gray-600">
                Recognize a teammate for their great work. Takes less than 30 seconds!
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-red-600 font-medium text-sm group-hover:gap-2 transition-all">
                Get started
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* View Display */}
          <Link href="/display" className="group">
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 h-full border border-gray-100 group-hover:border-blue-200">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">
                📺
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">TV Display</h2>
              <p className="text-gray-600">
                Full-screen view for the employee area TV. Sports-ticker style scoreboard.
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-blue-600 font-medium text-sm group-hover:gap-2 transition-all">
                Launch display
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Manager Dashboard */}
          <Link href="/dashboard" className="group sm:col-span-2 lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 h-full border border-gray-100 group-hover:border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">
                📊
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Manager Dashboard</h2>
              <p className="text-gray-600">
                View recognition trends, top performers, and coaching insights.
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-purple-600 font-medium text-sm group-hover:gap-2 transition-all">
                View dashboard
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        </div>

        {/* Features Section */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            How It Works
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                1️⃣
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Scan QR Code</h3>
              <p className="text-sm text-gray-600">
                Scan the QR code on the TV display from your phone
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                2️⃣
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Select & Write</h3>
              <p className="text-sm text-gray-600">
                Choose a teammate and write what they did great
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                3️⃣
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Celebrate!</h3>
              <p className="text-sm text-gray-600">
                Your kudos appears on the board for everyone to see
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white mt-16">
        <div className="max-w-4xl mx-auto px-6 py-8 text-center text-sm text-gray-500">
          <p>DSG Teammate Recognition App • Prototype</p>
          <p className="mt-1">Built with ❤️ for the Dick&apos;s Sporting Goods team</p>
        </div>
      </footer>
    </div>
  );
}
