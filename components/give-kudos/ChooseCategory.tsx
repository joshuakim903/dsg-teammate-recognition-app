'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Teammate, KudosCategory, KUDOS_CATEGORIES, MESSAGE_MAX_LENGTH } from '@/lib/types'
import { ArrowLeft } from 'lucide-react'

interface ChooseCategoryProps {
  giver: Teammate | null
  recipient: Teammate
  onSubmit: (category: KudosCategory, message: string) => void
  onBack: () => void
}

export default function ChooseCategory({ giver, recipient, onSubmit, onBack }: ChooseCategoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<KudosCategory | null>(null)
  const [message, setMessage] = useState('')

  const handleSubmit = () => {
    if (selectedCategory) {
      onSubmit(selectedCategory, message)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-gray-100 to-gray-200">
      <Card className="w-full max-w-4xl border-2 border-gray-300">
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
            Why Is {recipient.firstName} Awesome?
          </CardTitle>
          <p className="text-xl text-gray-700 text-center">
            Choose a category that best describes their excellence
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Category Selection */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {KUDOS_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-6 rounded-xl border-3 transition-all ${
                  selectedCategory === category.id
                    ? 'border-green-600 bg-green-100 shadow-lg scale-105'
                    : 'border-gray-200 hover:border-green-500 hover:bg-green-50'
                }`}
              >
                <div className="text-5xl mb-3">{category.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{category.label}</h3>
                <p className="text-sm text-gray-700 font-medium">{category.description}</p>
              </button>
            ))}
          </div>

          {/* Message Input */}
          {selectedCategory && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-4 duration-300">
              <label className="text-lg font-semibold text-gray-900 block">
                Add a Personal Message (Optional)
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value.slice(0, MESSAGE_MAX_LENGTH))}
                placeholder="Tell them why they're awesome..."
                className="w-full h-32 p-4 border-2 border-gray-300 rounded-lg text-lg text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                maxLength={MESSAGE_MAX_LENGTH}
              />
              <p className="text-sm text-gray-600 text-right">
                {message.length} / {MESSAGE_MAX_LENGTH} characters
              </p>
            </div>
          )}

          {/* Submit Button */}
          <Button
            size="lg"
            onClick={handleSubmit}
            disabled={!selectedCategory}
            className="w-full text-2xl h-20"
          >
            Send Kudos 🎉
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
