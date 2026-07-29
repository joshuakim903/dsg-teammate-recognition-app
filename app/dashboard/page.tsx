// Manager Dashboard Page
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { KudosCard } from '@/components/KudosCard';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import type { TeammateStats, KudosWithTeammates, CategoryTrend } from '@/lib/types';

interface StatsData {
  summary: {
    totalKudos: number;
    todayCount: number;
    activeTeammates: number;
    totalTeammates: number;
    participationRate: number;
  };
  topPerformers: TeammateStats[];
  topRecognizers: TeammateStats[];
  categoryTrends: CategoryTrend[];
  recentKudos: KudosWithTeammates[];
  allStats: TeammateStats[];
}

export default function DashboardPage() {
  const [data, setData] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'trends' | 'team'>('overview');
  
  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/stats');
        const result = await res.json();
        if (result.success) {
          setData(result.data);
        }
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
    
    // Refresh every minute
    const interval = setInterval(fetchStats, 60000);
    return () => clearInterval(interval);
  }, []);
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" />
      </div>
    );
  }
  
  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-600">Failed to load dashboard data</p>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-gray-400 hover:text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Manager Dashboard</h1>
              <p className="text-sm text-gray-500">Recognition insights for coaching conversations</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              Last updated: {new Date().toLocaleTimeString()}
            </span>
          </div>
        </div>
      </header>
      
      {/* Stats Summary Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Kudos"
            value={data.summary.totalKudos}
            icon="🏆"
            color="yellow"
          />
          <StatCard
            label="Today"
            value={data.summary.todayCount}
            icon="📊"
            color="blue"
          />
          <StatCard
            label="Active Teammates"
            value={data.summary.activeTeammates}
            subtext={`of ${data.summary.totalTeammates}`}
            icon="👥"
            color="green"
          />
          <StatCard
            label="Participation"
            value={`${data.summary.participationRate}%`}
            icon="📈"
            color="purple"
          />
        </div>
      </section>
      
      {/* Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-gray-200">
          <nav className="flex gap-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'trends', label: 'Category Trends' },
              { id: 'team', label: 'Team Stats' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </section>
      
      {/* Tab Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Top Performers */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span>🌟</span> Top Performers
              </h3>
              <p className="text-xs text-gray-500 mb-4">Most recognized teammates</p>
              <div className="space-y-3">
                {data.topPerformers.length === 0 ? (
                  <p className="text-gray-400 text-sm">No data yet</p>
                ) : (
                  data.topPerformers.map((stat, idx) => (
                    <div key={stat.teammateId} className="flex items-center gap-3">
                      <span className="text-lg">{idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '•'}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">
                          {stat.teammate.firstName} {stat.teammate.lastName}
                        </p>
                        <p className="text-xs text-gray-500">{stat.teammate.role}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-red-600">{stat.kudosReceived}</p>
                        <p className="text-xs text-gray-400">Appear as changed!</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            
            {/* Top Recognizers */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span>🤝</span> Top Recognizers
              </h3>
              <p className="text-xs text-gray-500 mb-4">Most active in giving kudos</p>
              <div className="space-y-3">
                {data.topRecognizers.length === 0 ? (
                  <p className="text-gray-400 text-sm">No data yet</p>
                ) : (
                  data.topRecognizers.map((stat, idx) => (
                    <div key={stat.teammateId} className="flex items-center gap-3">
                      <span className="text-lg">{idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '•'}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">
                          {stat.teammate.firstName} {stat.teammate.lastName}
                        </p>
                        <p className="text-xs text-gray-500">{stat.teammate.role}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-blue-600">{stat.kudosGiven}</p>
                        <p className="text-xs text-gray-400">given</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            
            {/* Recent Kudos */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span>📋</span> Recent Activity
              </h3>
              <div className="space-y-3">
                {data.recentKudos.slice(0, 5).map((k) => (
                  <div key={k.id} className="border-l-2 border-red-200 pl-3 py-1">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{k.recipient.firstName}</span>
                      <span className="text-gray-500"> received kudos from </span>
                      <span className="font-medium">{k.sender.firstName}</span>
                    </p>
                    <p className="text-xs text-gray-500">{k.category}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'trends' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-6">Category Trends (This Week)</h3>
            <div className="space-y-4">
              {data.categoryTrends.map((trend) => (
                <div key={trend.category} className="flex items-center gap-4">
                  <span className="text-2xl w-8">{getCategoryIcon(trend.category)}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-900">{trend.category}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">{trend.count}</span>
                        {trend.percentageChange !== 0 && (
                          <span className={`text-sm ${trend.percentageChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {trend.percentageChange > 0 ? '↑' : '↓'} {Math.abs(trend.percentageChange)}%
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div 
                        className="bg-red-500 h-2 rounded-full transition-all"
                        style={{ 
                          width: `${Math.min(100, (trend.count / Math.max(...data.categoryTrends.map(t => t.count), 1)) * 100)}%` 
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">💡 Coaching Insight</h4>
              <p className="text-sm text-blue-800">
                {getCoachingInsight(data.categoryTrends)}
              </p>
            </div>
          </div>
        )}
        
        {activeTab === 'team' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Teammate
                    </th>
                    <th className="text-center px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Received
                    </th>
                    <th className="text-center px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Given
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Badges
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {data.allStats
                    .filter(s => s.kudosReceived > 0 || s.kudosGiven > 0)
                    .sort((a, b) => b.kudosReceived - a.kudosReceived)
                    .map((stat) => (
                    <tr key={stat.teammateId} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-sm font-bold">
                            {stat.teammate.firstName[0]}{stat.teammate.lastName[0]}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {stat.teammate.firstName} {stat.teammate.lastName}
                            </p>
                            <p className="text-sm text-gray-500">{stat.teammate.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="font-bold text-red-600">{stat.kudosReceived}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="font-bold text-blue-600">{stat.kudosGiven}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-1">
                          {stat.badges.length === 0 ? (
                            <span className="text-gray-300 text-sm">—</span>
                          ) : (
                            stat.badges.map(b => (
                              <span key={b.id} className="text-lg" title={b.name}>{b.icon}</span>
                            ))
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({ 
  label, 
  value, 
  subtext, 
  icon, 
  color 
}: { 
  label: string; 
  value: string | number; 
  subtext?: string;
  icon: string; 
  color: 'yellow' | 'blue' | 'green' | 'purple';
}) {
  const colors = {
    yellow: 'bg-yellow-50 border-yellow-100',
    blue: 'bg-blue-50 border-blue-100',
    green: 'bg-green-50 border-green-100',
    purple: 'bg-purple-50 border-purple-100',
  };
  
  return (
    <div className={`${colors[color]} border rounded-xl p-4`}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">{icon}</span>
        <span className="text-sm text-gray-600">{label}</span>
      </div>
      <p className="text-3xl font-bold text-gray-900">
        {value}
        {subtext && <span className="text-sm font-normal text-gray-500 ml-1">{subtext}</span>}
      </p>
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

function getCoachingInsight(trends: CategoryTrend[]): string {
  if (trends.length === 0 || trends.every(t => t.count === 0)) {
    return "No kudos data yet this week. Encourage your team to start recognizing each other!";
  }
  
  const topCategory = trends[0];
  const risingTrends = trends.filter(t => t.percentageChange > 20);
  
  if (risingTrends.length > 0) {
    const rising = risingTrends[0];
    return `Great news! "${rising.category}" recognition is up ${rising.percentageChange}% this week. Consider highlighting this in your next team huddle.`;
  }
  
  return `"${topCategory.category}" is the most recognized behavior this week with ${topCategory.count} kudos. This is what your team values most right now.`;
}
