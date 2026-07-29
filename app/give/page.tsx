// Mobile Kudos Submission Form Page
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { TeammatePicker } from '@/components/TeammatePicker';
import { CategorySelector } from '@/components/CategorySelector';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import type { Teammate, CategoryTag } from '@/lib/types';

export default function GiveKudosPage() {
  const [teammates, setTeammates] = useState<Teammate[]>([]);
  const [senderId, setSenderId] = useState('');
  const [recipientId, setRecipientId] = useState('');
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState<CategoryTag | ''>('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);
  
  useEffect(() => {
    async function fetchTeammates() {
      try {
        const res = await fetch('/api/teammates');
        const data = await res.json();
        if (data.success) {
          setTeammates(data.data);
        }
      } catch (err) {
        console.error('Failed to fetch teammates:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchTeammates();
  }, []);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!senderId || !recipientId || !message || !category) {
      setError('Please fill in all fields');
      return;
    }
    
    setSubmitting(true);
    
    try {
      const res = await fetch('/api/kudos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderId,
          recipientId,
          message,
          category,
        }),
      });
      
      const data = await res.json();
      
      if (data.success) {
        setSuccess(true);
        setRemaining(data.remaining);
        // Reset form for another kudos
        setRecipientId('');
        setMessage('');
        setCategory('');
      } else {
        setError(data.error || 'Failed to send kudos');
      }
    } catch (err) {
      console.error('Failed to submit kudos:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };
  
  const resetForm = () => {
    setSuccess(false);
    setError('');
    setRecipientId('');
    setMessage('');
    setCategory('');
  };
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" />
      </div>
    );
  }
  
  if (success) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-green-100 px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Kudos Sent! 🎉</h1>
          <p className="text-gray-600 mb-6">
            Your recognition is now on the board and will appear on the store display.
          </p>
          {remaining !== null && remaining > 0 && (
            <p className="text-sm text-gray-500 mb-6">
              You have {remaining} kudos remaining today.
            </p>
          )}
          <div className="flex flex-col gap-3">
            <button
              onClick={resetForm}
              className="w-full py-3 px-6 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-colors"
            >
              Give Another Kudos
            </button>
            <Link
              href="/"
              className="w-full py-3 px-6 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors text-center"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-6">
        <div className="max-w-lg mx-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 text-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </Link>
          <h1 className="text-2xl font-bold">Appear as changed!</h1>
          <p className="text-white/80 mt-1">Recognize a teammate for their great work</p>
        </div>
      </header>
      
      {/* Form */}
      <main className="max-w-lg mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Who are you */}
          <div>
            <TeammatePicker
              teammates={teammates}
              value={senderId}
              onChange={setSenderId}
              label="Who are you?"
              placeholder="Select yourself..."
            />
          </div>
          
          {/* Who are you recognizing */}
          <div>
            <TeammatePicker
              teammates={teammates}
              value={recipientId}
              onChange={setRecipientId}
              excludeId={senderId}
              label="Who are you recognizing?"
              placeholder="Select a teammate..."
            />
          </div>
          
          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              What are you recognizing them for?
            </label>
            <CategorySelector
              value={category}
              onChange={setCategory}
            />
          </div>
          
          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
              Your message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What did they do? Be specific so it means more..."
              rows={4}
              maxLength={300}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-100 outline-none resize-none transition-all"
            />
            <p className="text-xs text-gray-400 mt-1 text-right">
              {message.length}/300 characters
            </p>
          </div>
          
          {/* Error message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}
          
          {/* Submit */}
          <button
            type="submit"
            disabled={submitting || !senderId || !recipientId || !message || !category}
            className="w-full py-4 px-6 bg-red-600 text-white font-bold text-lg rounded-xl hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <LoadingSpinner size="sm" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>🎉</span>
                <span>Send Kudos</span>
              </>
            )}
          </button>
        </form>
      </main>
    </div>
  );
}
