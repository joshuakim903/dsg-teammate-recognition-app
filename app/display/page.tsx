// TV Display Mode - Sports ticker style kudos board
'use client';

import { useState, useEffect, useCallback } from 'react';
import { KudosCard } from '@/components/KudosCard';
import { QRCode } from '@/components/QRCode';
import type { KudosWithTeammates, TeammateStats } from '@/lib/types';

export default function DisplayPage() {
  const [kudos, setKudos] = useState<KudosWithTeammates[]>([]);
  const [stats, setStats] = useState<TeammateStats[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [todayCount, setTodayCount] = useState(0);
  const [loading, setLoading] = useState(true);
  
  const fetchData = useCallback(async () => {
    try {
      const [kudosRes, statsRes] = await Promise.all([
        fetch('/api/kudos?limit=20'),
        fetch('/api/stats'),
      ]);
      
      const kudosData = await kudosRes.json();
      const statsData = await statsRes.json();
      
      if (kudosData.success) {
        setKudos(kudosData.data);
      }
      
      if (statsData.success) {
        setStats(statsData.data.allStats);
        setTodayCount(statsData.data.summary.todayCount);
      }
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  }, []);
  
  // Initial fetch and periodic refresh
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, [fetchData]);
  
  // Auto-rotate through kudos
  useEffect(() => {
    if (kudos.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % kudos.length);
    }, 8000); // Change every 8 seconds
    
    return () => clearInterval(interval);
  }, [kudos.length]);
  
  const currentKudos = kudos[currentIndex];
  const currentStats = currentKudos ? stats.find(s => s.teammateId === currentKudos.recipientId) : null;
  
  // Get base URL for QR code
  const baseUrl = typeof window !== 'undefined' 
    ? `${window.location.protocol}//${window.location.host}`
    : 'http://localhost:3000';
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
        <div className="text-white text-2xl animate-pulse">Loading Kudos Board...</div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Header Bar */}
      <header className="bg-gradient-to-r from-red-600 to-red-700 px-8 py-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="bg-white rounded-lg p-2">
              <span className="text-3xl font-black text-red-600">DSG</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold">Teammate Kudos Board</h1>
              <p className="text-white/80">Celebrating our team's wins</p>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="text-right">
              <p className="text-4xl font-bold">{todayCount}</p>
              <p className="text-white/70 text-sm uppercase tracking-wide">Kudos Today</p>
            </div>
            <div className="flex flex-col items-center">
              <QRCode url={`${baseUrl}/give`} size={80} />
              <p className="text-xs mt-2 text-white/70">Scan to give kudos</p>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-12">
        {kudos.length === 0 ? (
          // Empty state
          <div className="text-center">
            <div className="text-8xl mb-6">🏆</div>
            <h2 className="text-4xl font-bold mb-4">Be the First Today!</h2>
            <p className="text-xl text-gray-400 max-w-md mx-auto">
              Scan the QR code above to recognize a teammate and get the kudos flowing!
            </p>
          </div>
        ) : currentKudos ? (
          <div className="w-full max-w-4xl">
            {/* Main Kudos Card */}
            <KudosCard 
              kudos={currentKudos} 
              badges={currentStats?.badges || []}
              variant="tv" 
            />
            
            {/* Pagination dots */}
            <div className="flex justify-center gap-2 mt-8">
              {kudos.slice(0, 10).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === currentIndex 
                      ? 'bg-red-500 scale-125' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        ) : null}
      </main>
      
      {/* Bottom Ticker */}
      <footer className="bg-black/50 border-t border-white/10">
        <div className="overflow-hidden py-4">
          <div className="animate-marquee whitespace-nowrap flex gap-8">
            {kudos.slice(0, 8).map((k, idx) => (
              <div key={`${k.id}-${idx}`} className="inline-flex items-center gap-3 px-6">
                <span className="text-xl">{getCategoryIcon(k.category)}</span>
                <span className="font-semibold">{k.recipient.firstName}</span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-300 truncate max-w-xs">{k.category}</span>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {kudos.slice(0, 8).map((k, idx) => (
              <div key={`${k.id}-dup-${idx}`} className="inline-flex items-center gap-3 px-6">
                <span className="text-xl">{getCategoryIcon(k.category)}</span>
                <span className="font-semibold">{k.recipient.firstName}</span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-300 truncate max-w-xs">{k.category}</span>
              </div>
            ))}
          </div>
        </div>
      </footer>
      
      {/* CSS for marquee animation */}
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}

function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    'Great Service': '⭐',
    'Teamwork': '🤝',
    'Lived a DSG Value': '💪',
    'Customer Hero': '🦸',
    'Problem Solver': '🔧',
    'Mentor': '📚',
  };
  return icons[category] || '⭐';
}
