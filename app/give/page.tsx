'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import IdentifyYourself from '@/components/give-kudos/IdentifyYourself'
import ChooseRecipient from '@/components/give-kudos/ChooseRecipient'
import ChooseCategory from '@/components/give-kudos/ChooseCategory'
import Celebration from '@/components/give-kudos/Celebration'
import { Teammate, KudosCategory } from '@/lib/types'

type Step = 'identify' | 'recipient' | 'category' | 'celebration'

export default function GiveKudosPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('identify')
  const [giver, setGiver] = useState<Teammate | null>(null)
  const [recipient, setRecipient] = useState<Teammate | null>(null)
  const [category, setCategory] = useState<KudosCategory | null>(null)
  const [message, setMessage] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleIdentifyComplete = (teammate: Teammate | null) => {
    setGiver(teammate)
    setStep('recipient')
  }

  const handleRecipientSelect = (teammate: Teammate) => {
    setRecipient(teammate)
    setStep('category')
  }

  const handleCategorySubmit = async (selectedCategory: KudosCategory, msg: string) => {
    if (!recipient) return

    setCategory(selectedCategory)
    setMessage(msg)
    setIsSubmitting(true)
    setError(null)

    try {
      const storeId = process.env.NEXT_PUBLIC_STORE_ID || 'STORE001'
      
      // Import local storage functions
      const { createKudos, checkDailyLimit } = await import('@/lib/local-storage')
      
      // Check daily limit
      if (giver) {
        const canGive = checkDailyLimit(giver.id, recipient.id)
        if (!canGive) {
          const limit = await import('@/lib/local-storage').then(m => m.getDailyLimit(giver.id))
          if (limit.limitReached) {
            setError(`You've given your ${limit.maxPerDay} kudos for today — come back tomorrow!`)
            return
          } else {
            setError('You already gave kudos to this person today')
            return
          }
        }
      }

      // Create kudos
      createKudos(giver?.id || null, recipient.id, selectedCategory, msg, storeId)

      setStep('celebration')
    } catch (err) {
      console.error('Error submitting kudos:', err)
      setError(err instanceof Error ? err.message : 'Failed to submit kudos')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCelebrationComplete = () => {
    router.push('/')
  }

  const handleBack = () => {
    if (step === 'recipient') {
      setStep('identify')
      setGiver(null)
    } else if (step === 'category') {
      setStep('recipient')
      setRecipient(null)
    }
  }

  if (error && !isSubmitting) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-red-50 to-red-100">
        <div className="bg-white rounded-2xl p-12 max-w-2xl shadow-2xl text-center">
          <div className="text-6xl mb-6">😔</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Oops!</h1>
          <p className="text-xl text-gray-700 mb-8">{error}</p>
          <button
            onClick={() => router.push('/')}
            className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700"
          >
            Return Home
          </button>
        </div>
      </div>
    )
  }

  if (isSubmitting) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-700">Sending kudos...</div>
      </div>
    )
  }

  if (step === 'identify') {
    return <IdentifyYourself onSelect={handleIdentifyComplete} />
  }

  if (step === 'recipient') {
    return (
      <ChooseRecipient
        giver={giver}
        onSelect={handleRecipientSelect}
        onBack={handleBack}
      />
    )
  }

  if (step === 'category' && recipient) {
    return (
      <ChooseCategory
        giver={giver}
        recipient={recipient}
        onSubmit={handleCategorySubmit}
        onBack={handleBack}
      />
    )
  }

  if (step === 'celebration' && recipient && category) {
    return (
      <Celebration
        recipient={recipient}
        category={category}
        message={message}
        onComplete={handleCelebrationComplete}
      />
    )
  }

  return null
}
