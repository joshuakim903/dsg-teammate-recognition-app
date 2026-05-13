'use client'

import { useEffect } from 'react'
import confetti from 'canvas-confetti'
import { Card, CardContent } from '@/components/ui/card'
import { Teammate, KudosCategory, KUDOS_CATEGORIES } from '@/lib/types'

interface CelebrationProps {
  recipient: Teammate
  category: KudosCategory
  message?: string
  onComplete: () => void
}

export default function Celebration({ recipient, category, message, onComplete }: CelebrationProps) {
  const categoryInfo = KUDOS_CATEGORIES.find(c => c.id === category)

  useEffect(() => {
    // Trigger confetti
    const duration = 3000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        clearInterval(interval)
        return
      }

      const particleCount = 50 * (timeLeft / duration)
      
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      })
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      })
    }, 250)

    // Auto-complete after 5 seconds
    const timer = setTimeout(onComplete, 5000)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
    }
  }, [onComplete])

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-green-50 via-green-100 to-green-200">
      <Card className="w-full max-w-2xl shadow-2xl border-4 border-green-600">
        <CardContent className="p-12 text-center space-y-8">
          <div className="text-8xl animate-bounce">
            🎉
          </div>
          
          <div>
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
              Kudos Sent!
            </h1>
            <div className="text-3xl font-semibold text-gray-800">
              You recognized {recipient.firstName} {recipient.lastInitial}.
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-6xl mb-4">{categoryInfo?.icon}</div>
            <div className="text-2xl font-bold text-gray-800 mb-2">
              {categoryInfo?.label}
            </div>
            {message && (
              <div className="text-lg text-gray-700 italic mt-4">
                "{message}"
              </div>
            )}
          </div>

          <div className="text-xl text-gray-700">
            They just earned {' '}
            <span className="font-bold text-blue-600">1 point</span>!
          </div>

          <div className="text-base text-gray-600 pt-4">
            Returning to home in a moment...
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
