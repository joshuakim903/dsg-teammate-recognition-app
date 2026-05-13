'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Teammate } from '@/lib/types'
import { searchTeammates } from '@/lib/local-storage'
import { Search } from 'lucide-react'

interface IdentifyYourselfProps {
  onSelect: (teammate: Teammate | null) => void
}

export default function IdentifyYourself({ onSelect }: IdentifyYourselfProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Teammate[]>([])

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

  const handleSelect = (teammate: Teammate) => {
    onSelect(teammate)
  }

  const handleAnonymous = () => {
    onSelect(null)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-gray-100 to-gray-200">
      <Card className="w-full max-w-2xl border-2 border-gray-300">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl mb-2">Who Are You?</CardTitle>
          <p className="text-xl text-gray-700">Search for your name or employee number</p>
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
                  onClick={() => handleSelect(teammate)}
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

          {searchQuery.length >= 2 && searchResults.length === 0 && (
            <div className="text-center py-8 space-y-4">
              <p className="text-lg text-gray-600">No teammates found</p>
              <Button variant="outline" onClick={handleAnonymous}>
                Continue as Anonymous
              </Button>
            </div>
          )}

          <div className="pt-6 border-t border-gray-200">
            <Button
              variant="ghost"
              onClick={handleAnonymous}
              className="w-full"
            >
              Skip / Go Anonymous
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
