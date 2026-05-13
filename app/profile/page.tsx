'use client'

import { Suspense, useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Teammate, Badge, Kudos, BADGE_INFO, KUDOS_CATEGORIES } from '@/lib/types'
import { searchTeammates, getTeammateById, getBadgesByTeammate, getKudosByRecipient, countKudosGiven } from '@/lib/local-storage'
import { Search, ArrowLeft } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

function ProfileContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const teammateId = searchParams.get('id')

  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Teammate[]>([])
  const [selectedTeammate, setSelectedTeammate] = useState<Teammate | null>(null)
  const [badges, setBadges] = useState<Badge[]>([])
  const [kudosHistory, setKudosHistory] = useState<Kudos[]>([])
  const [kudosGiven, setKudosGiven] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (teammateId) {
      loadTeammateProfile(teammateId)
    }
  }, [teammateId])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    
    if (query.length < 2) {
      setSearchResults([])
      return
    }

    const storeId = process.env.NEXT_PUBLIC_STORE_ID || 'STORE001'
    const results = searchTeammates(query, storeId)
    setSearchResults(results)
  }

  const loadTeammateProfile = (id: string) => {
    setIsLoading(true)
    try {
      const teammate = getTeammateById(id)
      if (!teammate) {
        setIsLoading(false)
        return
      }

      setSelectedTeammate(teammate)
      setBadges(getBadgesByTeammate(id))
      setKudosHistory(getKudosByRecipient(id, 20))
      setKudosGiven(countKudosGiven(id))
    } catch (error) {
      console.error('Error loading profile:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelectTeammate = (teammate: Teammate) => {
    router.push(`/profile?id=${teammate.id}`)
  }

  if (!teammateId || !selectedTeammate) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-gray-100 to-gray-200">
        <Card className="w-full max-w-2xl border-2 border-gray-300">
          <CardHeader>
            <Button
              variant="ghost"
              onClick={() => router.push('/')}
              className="w-fit mb-4"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
            <CardTitle className="text-4xl text-center mb-2">
              Find Your Profile
            </CardTitle>
            <p className="text-xl text-gray-700 text-center">
              Search for your name or employee number
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
              <Input
                placeholder="Type your name or employee #..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-14 text-xl h-16"
                autoFocus
            />
          </div>

          {searchResults.length > 0 && (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {searchResults.map((teammate) => (
                  <button
                    key={teammate.id}
                    onClick={() => handleSelectTeammate(teammate)}
                    className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all text-left flex items-center gap-4"
                  >
                    {teammate.avatarUrl && (
                      <img
                        src={teammate.avatarUrl}
                        alt={teammate.firstName}
                        className="w-16 h-16 rounded-full"
                      />
                    )}
                    <div>
                      <p className="text-xl font-semibold text-gray-900">
                        {teammate.firstName} {teammate.lastInitial}.
                      </p>
                      <p className="text-base text-gray-700">
                        {teammate.department} • #{teammate.employeeNumber}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-700">Loading profile...</div>
      </div>
    )
  }

  const getCategoryInfo = (categoryId: string) => {
    return KUDOS_CATEGORIES.find(c => c.id === categoryId) || KUDOS_CATEGORIES[0]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <Button
          variant="ghost"
          onClick={() => router.push('/')}
          className="mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </Button>

        {/* Profile Header */}
        <Card>
          <CardContent className="p-8">
            <div className="flex items-start gap-6">
              {selectedTeammate.avatarUrl && (
                <div className="relative">
                  <img
                    src={selectedTeammate.avatarUrl}
                    alt={selectedTeammate.firstName}
                    className="w-32 h-32 rounded-full border-4 border-green-600"
                  />
                  {badges.length > 0 && (
                    <div className="absolute -bottom-2 -right-2 flex gap-1">
                      {badges.slice(0, 3).map((badge) => (
                        <div
                          key={badge.id}
                          className="bg-white rounded-full p-2 shadow-lg text-2xl"
                          title={BADGE_INFO[badge.badgeType]?.label}
                        >
                          {BADGE_INFO[badge.badgeType]?.icon}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                  {selectedTeammate.firstName} {selectedTeammate.lastInitial}.
                </h1>
                <p className="text-xl text-gray-700 mb-4">
                  {selectedTeammate.department}
                </p>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                    <div className="text-3xl font-bold text-green-700">
                      {selectedTeammate.pointsBalance}
                    </div>
                    <div className="text-sm text-gray-700">Points Balance</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="text-3xl font-bold text-gray-800">
                      {kudosHistory.length}
                    </div>
                    <div className="text-sm text-gray-700">Kudos Received</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="text-3xl font-bold text-gray-800">
                      {kudosGiven}
                    </div>
                    <div className="text-sm text-gray-700">Kudos Given</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Badges Section */}
        {badges.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Badges Earned</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {badges.map((badge) => {
                  const badgeInfo = BADGE_INFO[badge.badgeType]
                  if (!badgeInfo) return null
                  return (
                    <div
                      key={badge.id}
                      className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-4 border-2 border-yellow-200"
                    >
                      <div className="text-4xl mb-2">{badgeInfo.icon}</div>
                      <div className="text-lg font-bold text-gray-800">
                        {badgeInfo.label}
                      </div>
                      <div className="text-sm text-gray-700">
                        {badgeInfo.description}
                      </div>
                      <div className="text-xs text-gray-600 mt-2">
                        Earned {formatDistanceToNow(new Date(badge.earnedAt), { addSuffix: true })}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Kudos History */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Recent Kudos Received</CardTitle>
          </CardHeader>
          <CardContent>
            {kudosHistory.length > 0 ? (
              <div className="space-y-4">
                {kudosHistory.map((kudos) => {
                  const categoryInfo = getCategoryInfo(kudos.category)
                  return (
                    <div
                      key={kudos.id}
                      className="border-l-4 border-green-600 bg-green-50 rounded-r-lg p-4"
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-4xl">{categoryInfo.icon}</div>
                        <div className="flex-1">
                          <div className="text-lg font-bold text-gray-800">
                            {categoryInfo.label}
                          </div>
                          <div className="text-sm text-gray-800 mb-2 font-medium">
                            From:{' '}
                            {kudos.giver ? 
                              `${(kudos.giver as any).firstName} ${(kudos.giver as any).lastInitial}.` : 
                              'Anonymous'
                            }
                            {' • '}
                            {formatDistanceToNow(new Date(kudos.createdAt), { addSuffix: true })}
                          </div>
                          {kudos.message && (
                            <div className="text-base text-gray-800 italic">
                              "{kudos.message}"
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className="text-center text-gray-600 py-8">
                No kudos received yet
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function ProfilePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-700">Loading...</div>
      </div>
    }>
      <ProfileContent />
    </Suspense>
  )
}
