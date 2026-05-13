import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-700 via-green-800 to-green-900 flex items-center justify-center p-8">
      <div className="max-w-5xl w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="text-8xl">🏅</div>
          <h1 className="text-6xl font-bold text-white">
            DSG Kudos App
          </h1>
          <p className="text-2xl text-yellow-300 font-semibold">
            Recognize Your Teammates in Under 60 Seconds
          </p>
        </div>

        {/* Main Navigation Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Give Kudos Card */}
          <Link href="/give">
            <div className="bg-white rounded-2xl p-8 shadow-2xl hover:scale-105 transition-transform cursor-pointer border-4 border-transparent hover:border-yellow-400">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Give Kudos
              </h2>
              <p className="text-lg text-gray-700">
                Recognize a teammate for their awesome work
              </p>
            </div>
          </Link>

          {/* Live Wall Card */}
          <Link href="/wall">
            <div className="bg-white rounded-2xl p-8 shadow-2xl hover:scale-105 transition-transform cursor-pointer border-4 border-transparent hover:border-yellow-400">
              <div className="text-6xl mb-4">📺</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Live Wall
              </h2>
              <p className="text-lg text-gray-700">
                See recent kudos and this week's leaderboard
              </p>
            </div>
          </Link>

          {/* Profile Card */}
          <Link href="/profile">
            <div className="bg-white rounded-2xl p-8 shadow-2xl hover:scale-105 transition-transform cursor-pointer border-4 border-transparent hover:border-yellow-400">
              <div className="text-6xl mb-4">👤</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                My Profile
              </h2>
              <p className="text-lg text-gray-700">
                View your kudos history, points, and badges
              </p>
            </div>
          </Link>

          {/* Manager Dashboard Card */}
          <Link href="/manager">
            <div className="bg-white rounded-2xl p-8 shadow-2xl hover:scale-105 transition-transform cursor-pointer border-4 border-transparent hover:border-yellow-400">
              <div className="text-6xl mb-4">📊</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Manager Dashboard
              </h2>
              <p className="text-lg text-gray-700">
                View team recognition insights and trends
              </p>
            </div>
          </Link>
        </div>

        {/* Footer Info */}
        <div className="text-center text-yellow-300 text-sm font-semibold">
          <p>Built for Dick's Sporting Goods Hackathon 2026</p>
        </div>
      </div>
    </div>
  );
}
