'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Teammate, BADGE_INFO } from '@/lib/types'
import { searchTeammates, getBadgesByTeammate } from '@/lib/local-storage'
import { Search, ArrowLeft } from 'lucide-react'

interface ChooseRecipientProps {
  giver: Teammate | null
  onSelect: (teammate: Teammate) => void
  onBack: () => void
}

export default function ChooseRecipient({ giver, onSelect, onBack }: ChooseRecipientProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Teammate[]>([])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    
    if (query.length < 2) {
      setSearchResults([])
      return
    }

    const storeId = process.env.NEXT_PUBLIC_STORE_ID || 'STORE001'
    const results = searchTeammates(query, storeId, giver?.id)
    setSearchResults(results)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-gray-100 to-gray-200">
      <Card className="w-full max-w-2xl border-2 border-gray-300">
        <CardHeader>
          <Button
            variant="ghost"
            onClick={onBack}
            className="w-fit mb-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          <CardTitle className="text-4xl text-center mb-2">
            Who Are You Recognizing?
          </CardTitle>
          <p className="text-xl text-gray-700 text-center">
            Search for your teammate
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
            <Input
              placeholder="Type their name..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-14 text-xl h-16"
              autoFocus
            />
          </div>

          {searchResults.length > 0 && (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {searchResults.map((teammate) => {
                const badges = getBadgesByTeammate(teammate.id)
                const topBadge = badges[0]

                return (
                  <button
                    key={teammate.id}
                    onClick={() => onSelect(teammate)}
                    className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all text-left flex items-center gap-4"
                  >
                    <div className="relative">
                      {teammate.avatarUrl && (
                        <img
                          src={teammate.avatarUrl}
                          alt={teammate.firstName}
                          className="w-16 h-16 rounded-full"
                        />
                      )}
                      {topBadge && BADGE_INFO[topBadge.badgeType] && (
                        <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-md text-xl">
                          {BADGE_INFO[topBadge.badgeType].icon}
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-xl font-semibold text-gray-900">
                        {teammate.firstName} {teammate.lastInitial}.
                      </p>
                      <p className="text-base text-gray-700">
                        {teammate.department}
                      </p>
                      {topBadge && BADGE_INFO[topBadge.badgeType] && (
                        <p className="text-sm text-gray-600 mt-1">
                          {BADGE_INFO[topBadge.badgeType].icon}{' '}
                          {BADGE_INFO[topBadge.badgeType].label}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">
                        {teammate.pointsBalance}
                      </p>
                      <p className="text-sm text-gray-600">points</p>
                    </div>
                  </button>
                )
              })}
            </div>
          )}

          {searchQuery.length >= 2 && searchResults.length === 0 && (
            <div className="text-center py-8">
              <p className="text-lg text-gray-600">No teammates found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
