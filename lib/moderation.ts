// Content moderation utilities for Kudos messages
// Handles profanity filtering, PII detection, and coherence checks

import type { ModerationResult } from './types';

// Profanity word list (basic deny-list for prototype)
const PROFANITY_LIST = new Set([
  'damn', 'hell', 'crap', 'shit', 'ass', 'bitch', 'bastard', 'fuck',
  'piss', 'dick', 'cock', 'pussy', 'asshole', 'dumbass', 'bullshit',
  'goddamn', 'wtf', 'stfu', 'lmfao', 'moron', 'idiot', 'stupid',
  // Add more as needed
]);

// Regex patterns for PII detection
const PII_PATTERNS = {
  phone: /\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/g, // US phone numbers
  ssn: /\b\d{3}[-]?\d{2}[-]?\d{4}\b/g, // SSN patterns
  email: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
  address: /\b\d{1,5}\s+\w+\s+(st|street|ave|avenue|rd|road|blvd|boulevard|dr|drive|ln|lane|ct|court|way|pl|place)\b/gi,
  zipCode: /\b\d{5}(-\d{4})?\b/g,
};

/**
 * Check if message contains profanity
 */
export function containsProfanity(message: string): boolean {
  const words = message.toLowerCase().split(/\s+/);
  
  for (const word of words) {
    // Remove punctuation and check
    const cleanWord = word.replace(/[^a-zA-Z]/g, '');
    if (PROFANITY_LIST.has(cleanWord)) {
      return true;
    }
    
    // Check for leetspeak variations (basic)
    const leetToAlpha = cleanWord
      .replace(/0/g, 'o')
      .replace(/1/g, 'i')
      .replace(/3/g, 'e')
      .replace(/4/g, 'a')
      .replace(/5/g, 's')
      .replace(/7/g, 't')
      .replace(/@/g, 'a');
    
    if (PROFANITY_LIST.has(leetToAlpha)) {
      return true;
    }
  }
  
  return false;
}

/**
 * Check if message contains PII
 */
export function containsPII(message: string): boolean {
  for (const [, pattern] of Object.entries(PII_PATTERNS)) {
    if (pattern.test(message)) {
      return true;
    }
    // Reset lastIndex for global patterns
    pattern.lastIndex = 0;
  }
  return false;
}

/**
 * Check if message is gibberish/keyboard mashing
 * Uses character class diversity and pattern detection
 */
export function isGibberish(message: string): boolean {
  // Too short
  if (message.trim().length < 10) {
    return true;
  }
  
  // Check for keyboard mashing patterns
  const keyboardPatterns = [
    /(.)\1{4,}/g, // Same character repeated 5+ times
    /asdf|qwer|zxcv|hjkl|uiop/gi, // Keyboard row patterns
    /123|456|789|321|654|987/g, // Number sequences
  ];
  
  for (const pattern of keyboardPatterns) {
    if (pattern.test(message)) {
      return true;
    }
  }
  
  // Check character class diversity
  const hasLower = /[a-z]/.test(message);
  const hasUpper = /[A-Z]/.test(message);
  const hasSpace = /\s/.test(message);
  
  // Valid messages typically have spaces and mixed case or at least spaces
  const hasBasicStructure = hasSpace && (hasLower || hasUpper);
  
  if (!hasBasicStructure) {
    return true;
  }
  
  // Check for real words (at least 2 words of 3+ chars)
  const words = message.split(/\s+/).filter(w => w.length >= 3);
  if (words.length < 2) {
    return true;
  }
  
  // Check vowel to consonant ratio (gibberish often has poor ratios)
  const letters = message.toLowerCase().replace(/[^a-z]/g, '');
  const vowels = letters.replace(/[^aeiou]/g, '').length;
  const consonants = letters.length - vowels;
  
  if (letters.length > 5) {
    const ratio = vowels / consonants;
    // Very low or very high vowel ratio suggests gibberish
    if (ratio < 0.1 || ratio > 2.5) {
      return true;
    }
  }
  
  return false;
}

/**
 * Main moderation function - checks message for all issues
 */
export function moderateMessage(message: string): ModerationResult {
  // Trim and normalize whitespace
  const normalizedMessage = message.trim().replace(/\s+/g, ' ');
  
  // Check minimum length first
  if (normalizedMessage.length < 10) {
    return {
      passed: false,
      reason: 'too_short',
      message: 'Your kudos message needs a bit more detail. Try adding a few words about what they did!',
    };
  }
  
  // Check profanity
  if (containsProfanity(normalizedMessage)) {
    return {
      passed: false,
      reason: 'profanity',
      message: 'Let\'s keep it positive! Please rephrase your message without inappropriate language.',
    };
  }
  
  // Check PII
  if (containsPII(normalizedMessage)) {
    return {
      passed: false,
      reason: 'pii',
      message: 'For privacy, please don\'t include personal info like phone numbers, addresses, or emails.',
    };
  }
  
  // Check gibberish
  if (isGibberish(normalizedMessage)) {
    return {
      passed: false,
      reason: 'gibberish',
      message: 'Your message doesn\'t look quite right. Try writing a short sentence about what your teammate did!',
    };
  }
  
  return { passed: true };
}

/**
 * Sanitize message for display (remove any potential XSS)
 */
export function sanitizeMessage(message: string): string {
  return message
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
    .trim();
}
