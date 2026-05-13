// Teammate Picker Component - dropdown to select from roster
'use client';

import { useState, useRef, useEffect } from 'react';
import type { Teammate } from '@/lib/types';

interface TeammatePickerProps {
  teammates: Teammate[];
  value: string;
  onChange: (teammateId: string) => void;
  excludeId?: string; // Exclude this teammate (e.g., the sender)
  placeholder?: string;
  label?: string;
}

export function TeammatePicker({ 
  teammates, 
  value, 
  onChange, 
  excludeId,
  placeholder = 'Select a teammate...',
  label 
}: TeammatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  
  const filteredTeammates = teammates
    .filter(t => t.id !== excludeId)
    .filter(t => {
      if (!search) return true;
      const fullName = `${t.firstName} ${t.lastName}`.toLowerCase();
      return fullName.includes(search.toLowerCase());
    });
  
  const selectedTeammate = teammates.find(t => t.id === value);
  
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  return (
    <div ref={containerRef} className="relative">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all ${
          isOpen 
            ? 'border-red-500 ring-2 ring-red-100' 
            : 'border-gray-200 hover:border-gray-300'
        } bg-white`}
      >
        {selectedTeammate ? (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-xs font-bold">
              {selectedTeammate.firstName[0]}{selectedTeammate.lastName[0]}
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900">
                {selectedTeammate.firstName} {selectedTeammate.lastName}
              </p>
              {selectedTeammate.role && (
                <p className="text-xs text-gray-500">{selectedTeammate.role}</p>
              )}
            </div>
          </div>
        ) : (
          <span className="text-gray-400">{placeholder}</span>
        )}
        <svg 
          className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded-xl border border-gray-200 shadow-xl max-h-64 overflow-hidden">
          <div className="p-2 border-b border-gray-100">
            <input
              type="text"
              placeholder="Search teammates..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-100 outline-none text-sm"
              autoFocus
            />
          </div>
          <div className="overflow-y-auto max-h-48">
            {filteredTeammates.length === 0 ? (
              <p className="text-center text-gray-500 py-4 text-sm">No teammates found</p>
            ) : (
              filteredTeammates.map(teammate => (
                <button
                  key={teammate.id}
                  type="button"
                  onClick={() => {
                    onChange(teammate.id);
                    setIsOpen(false);
                    setSearch('');
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors ${
                    value === teammate.id ? 'bg-red-50' : ''
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-xs font-bold">
                    {teammate.firstName[0]}{teammate.lastName[0]}
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-gray-900">
                      {teammate.firstName} {teammate.lastName}
                    </p>
                    {teammate.role && (
                      <p className="text-xs text-gray-500">{teammate.role}</p>
                    )}
                  </div>
                  {value === teammate.id && (
                    <svg className="ml-auto w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
