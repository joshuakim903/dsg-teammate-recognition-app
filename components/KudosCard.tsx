// Kudos Card Component - displays a single kudos
'use client';

import type { KudosWithTeammates, Badge } from '@/lib/types';

interface KudosCardProps {
  kudos: KudosWithTeammates;
  badges?: Badge[];
  variant?: 'default' | 'tv' | 'compact';
}

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  'Great Service': { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' },
  'Teamwork': { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300' },
  'Lived a DSG Value': { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-300' },
  'Customer Hero': { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-300' },
  'Problem Solver': { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-300' },
  'Mentor': { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-300' },
};

const categoryIcons: Record<string, string> = {
  'Great Service': '⭐',
  'Teamwork': '🤝',
  'Lived a DSG Value': '💪',
  'Customer Hero': '🦸',
  'Problem Solver': '🔧',
  'Mentor': '📚',
};

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

export function KudosCard({ kudos, badges = [], variant = 'default' }: KudosCardProps) {
  const colors = categoryColors[kudos.category] || categoryColors['Great Service'];
  const icon = categoryIcons[kudos.category] || '⭐';
  
  if (variant === 'tv') {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 border-4 border-gray-100 max-w-2xl mx-auto">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-3xl font-bold shrink-0 shadow-lg">
            {kudos.recipient.firstName[0]}{kudos.recipient.lastName[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-4 mb-2">
              <h2 className="text-3xl font-bold text-gray-900">
                {kudos.recipient.firstName} {kudos.recipient.lastName}
              </h2>
              {badges.length > 0 && (
                <div className="flex gap-1">
                  {badges.slice(0, 3).map(b => (
                    <span key={b.id} className="text-2xl" title={b.name}>{b.icon}</span>
                  ))}
                </div>
              )}
            </div>
            {kudos.recipient.role && (
              <p className="text-xl text-gray-500 mb-4">{kudos.recipient.role}</p>
            )}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${colors.bg} ${colors.text} text-lg font-medium mb-4`}>
              <span>{icon}</span>
              <span>{kudos.category}</span>
            </div>
            <p className="text-2xl text-gray-700 leading-relaxed">
              "{kudos.message}"
            </p>
            <p className="text-lg text-gray-400 mt-4">
              — {kudos.sender.firstName} {kudos.sender.lastName} • {formatTimeAgo(kudos.createdAt)}
            </p>
          </div>
        </div>
      </div>
    );
  }
  
  if (variant === 'compact') {
    return (
      <div className={`bg-white rounded-lg p-4 border ${colors.border} shadow-sm`}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-sm font-bold">
            {kudos.recipient.firstName[0]}{kudos.recipient.lastName[0]}
          </div>
          <div>
            <p className="font-semibold text-gray-900">
              {kudos.recipient.firstName} {kudos.recipient.lastName}
            </p>
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${colors.bg} ${colors.text} text-xs font-medium`}>
              <span>{icon}</span>
              <span>{kudos.category}</span>
            </span>
          </div>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2">"{kudos.message}"</p>
        <p className="text-xs text-gray-400 mt-2">
          From {kudos.sender.firstName} • {formatTimeAgo(kudos.createdAt)}
        </p>
      </div>
    );
  }
  
  // Default variant
  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-lg font-bold shrink-0">
          {kudos.recipient.firstName[0]}{kudos.recipient.lastName[0]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-bold text-gray-900">
              {kudos.recipient.firstName} {kudos.recipient.lastName}
            </h3>
            {badges.length > 0 && (
              <div className="flex gap-1">
                {badges.map(b => (
                  <span key={b.id} className="text-sm" title={b.name}>{b.icon}</span>
                ))}
              </div>
            )}
          </div>
          {kudos.recipient.role && (
            <p className="text-sm text-gray-500">{kudos.recipient.role}</p>
          )}
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${colors.bg} ${colors.text} text-sm font-medium mt-2`}>
            <span>{icon}</span>
            <span>{kudos.category}</span>
          </div>
          <p className="text-gray-700 mt-3 leading-relaxed">
            "{kudos.message}"
          </p>
          <p className="text-sm text-gray-400 mt-3">
            From {kudos.sender.firstName} {kudos.sender.lastName} • {formatTimeAgo(kudos.createdAt)}
          </p>
        </div>
      </div>
    </div>
  );
}
