'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getManagerStats, spotlightKudos, TeammateStat, DepartmentStat } from '@/lib/local-storage'
import { ArrowLeft } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

export default function ManagerDashboard() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  
  const [topRecipients, setTopRecipients] = useState<TeammateStat[]>([])
  const [topGivers, setTopGivers] = useState<TeammateStat[]>([])
  const [departmentStats, setDepartmentStats] = useState<DepartmentStat[]>([])
  const [totalKudos, setTotalKudos] = useState({ week: 0, month: 0, allTime: 0 })
  const [recentKudos, setRecentKudos] = useState<any[]>([])
  const [dateRange, setDateRange] = useState<'week' | 'month' | 'all'>('week')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      loadDashboardData()
    }
  }, [isAuthenticated, dateRange])

  const handleLogin = () => {
    const managerPin = process.env.NEXT_PUBLIC_MANAGER_PIN || '1234'
    if (pin === managerPin) {
      setIsAuthenticated(true)
      setError('')
    } else {
      setError('Invalid PIN')
    }
  }

  const loadDashboardData = () => {
    setIsLoading(true)
    try {
      const storeId = process.env.NEXT_PUBLIC_STORE_ID || 'STORE001'
      const stats = getManagerStats(storeId, dateRange)
      
      setTopRecipients(stats.topRecipients)
      setTopGivers(stats.topGivers)
      setDepartmentStats(stats.departmentStats)
      setRecentKudos(stats.recentKudos)
      setTotalKudos(stats.totalKudos)
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSpotlight = (kudosId: string) => {
    try {
      spotlightKudos(kudosId)
      alert('Kudos spotlighted successfully!')
      loadDashboardData()
    } catch (error) {
      console.error('Error spotlighting kudos:', error)
      alert('Failed to spotlight kudos')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-gray-50 to-gray-100">
        <Card className="w-full max-w-md">
          <CardHeader>
            <Button
              variant="ghost"
              onClick={() => router.push('/')}
              className="w-fit mb-4"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
            <CardTitle className="text-3xl text-center">
              Manager Dashboard
            </CardTitle>
            <p className="text-center text-gray-700 mt-2">
              Enter your PIN to access
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <input
                type="password"
                placeholder="Enter PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full h-14 px-4 text-2xl text-gray-900 text-center border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 placeholder:text-gray-500"
                autoFocus
              />
              {error && (
                <p className="text-red-600 text-center">{error}</p>
              )}
              <Button onClick={handleLogin} className="w-full" size="lg">
                Login
              </Button>
              <p className="text-sm text-gray-600 text-center">
                Default PIN: 1234
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => router.push('/')}
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
            <h1 className="text-4xl font-bold text-gray-800">
              Manager Dashboard
            </h1>
          </div>
          <div className="flex gap-2">
            <Button
              variant={dateRange === 'week' ? 'default' : 'outline'}
              onClick={() => setDateRange('week')}
            >
              This Week
            </Button>
            <Button
              variant={dateRange === 'month' ? 'default' : 'outline'}
              onClick={() => setDateRange('month')}
            >
              This Month
            </Button>
            <Button
              variant={dateRange === 'all' ? 'default' : 'outline'}
              onClick={() => setDateRange('all')}
            >
              All Time
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-4xl font-bold text-blue-600">
                {totalKudos.week}
              </div>
              <div className="text-gray-700 mt-2">Kudos This Week</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-4xl font-bold text-green-600">
                {totalKudos.month}
              </div>
              <div className="text-gray-700 mt-2">Kudos This Month</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-4xl font-bold text-purple-600">
                {totalKudos.allTime}
              </div>
              <div className="text-gray-700 mt-2">Total Kudos</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Top Recipients */}
          <Card>
            <CardHeader>
              <CardTitle>Top 10 Recipients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topRecipients.map((stat, index) => (
                  <div key={stat.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-500 w-8">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">
                        {stat.first_name} {stat.last_initial}.
                      </div>
                      <div className="text-sm text-gray-700">
                        {stat.department}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-green-600">
                      {stat.kudosReceived}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Givers */}
          <Card>
            <CardHeader>
              <CardTitle>Top 5 Givers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topGivers.map((stat, index) => (
                  <div key={stat.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-500 w-8">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">
                        {stat.first_name} {stat.last_initial}.
                      </div>
                      <div className="text-sm text-gray-700">
                        {stat.department}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-green-600">
                      {stat.kudosGiven}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Department Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Kudos by Department</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {departmentStats.map((stat) => (
                <div key={stat.department} className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
                  <div className="text-2xl font-bold text-green-700">
                    {stat.totalKudos}
                  </div>
                  <div className="text-sm text-gray-900 font-medium">
                    {stat.department}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Kudos with Spotlight Option */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Kudos - Spotlight Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentKudos.map((kudos) => (
                <div key={kudos.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border-2 border-transparent hover:border-green-400">
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">
                      {kudos.giver ? 
                        `${kudos.giver.firstName} ${kudos.giver.lastInitial}.` : 
                        'Anonymous'
                      }
                      {' → '}
                      {kudos.recipient?.firstName} {kudos.recipient?.lastInitial}.
                    </div>
                    <div className="text-sm text-gray-700">
                      {kudos.message || 'No message'}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      {formatDistanceToNow(new Date(kudos.createdAt), { addSuffix: true })}
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleSpotlight(kudos.id)}
                    disabled={kudos.isSpotlighted}
                    variant={kudos.isSpotlighted ? 'default' : 'outline'}
                  >
                    {kudos.isSpotlighted ? '⭐ Spotlighted' : 'Spotlight'}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
