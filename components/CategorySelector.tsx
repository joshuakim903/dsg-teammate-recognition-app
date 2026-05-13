// Category Tag Selector Component
'use client';

import type { CategoryTag } from '@/lib/types';

interface CategorySelectorProps {
  value: CategoryTag | '';
  onChange: (category: CategoryTag) => void;
}

const categories: { value: CategoryTag; label: string; icon: string; description: string }[] = [
  { value: 'Great Service', label: 'Great Service', icon: '⭐', description: 'Exceptional customer care' },
  { value: 'Teamwork', label: 'Teamwork', icon: '🤝', description: 'Collaboration & helping others' },
  { value: 'Lived a DSG Value', label: 'DSG Values', icon: '💪', description: 'Living our core values' },
  { value: 'Customer Hero', label: 'Customer Hero', icon: '🦸', description: 'Going above and beyond' },
  { value: 'Problem Solver', label: 'Problem Solver', icon: '🔧', description: 'Finding creative solutions' },
  { value: 'Mentor', label: 'Mentor', icon: '📚', description: 'Teaching & developing others' },
];

export function CategorySelector({ value, onChange }: CategorySelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {categories.map((cat) => (
        <button
          key={cat.value}
          type="button"
          onClick={() => onChange(cat.value)}
          className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all ${
            value === cat.value
              ? 'border-red-500 bg-red-50 shadow-md'
              : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
          }`}
        >
          <span className="text-2xl mb-1">{cat.icon}</span>
          <span className={`font-medium text-sm ${value === cat.value ? 'text-red-700' : 'text-gray-900'}`}>
            {cat.label}
          </span>
          <span className="text-xs text-gray-500 text-center mt-0.5 hidden sm:block">
            {cat.description}
          </span>
        </button>
      ))}
    </div>
  );
}
