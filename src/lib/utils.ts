// ============================================
// LeanOn — Utility Functions
// ============================================

/**
 * Format a relative time string (e.g., "há 5 min", "há 2h")
 */
export function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'agora mesmo';
  if (seconds < 3600) return `há ${Math.floor(seconds / 60)} min`;
  if (seconds < 86400) return `há ${Math.floor(seconds / 3600)}h`;
  if (seconds < 604800) return `há ${Math.floor(seconds / 86400)}d`;
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}

/**
 * Random anonymous avatar emoji
 */
const AVATAR_EMOJIS = ['🫂', '🌻', '🌙', '🦋', '🌈', '🕊️', '🌿', '💫', '🌸', '☁️', '🍃', '🐚'];

export function getRandomAvatar(): string {
  return AVATAR_EMOJIS[Math.floor(Math.random() * AVATAR_EMOJIS.length)];
}

/**
 * Random anonymous display name
 */
const ANONYMOUS_NAMES = [
  'Alma Gentil', 'Coração Valente', 'Brisa Suave', 'Luz do Dia',
  'Estrela Guia', 'Mar Sereno', 'Flor do Campo', 'Sol Nascente',
  'Lua Cheia', 'Vento Norte', 'Rio Calmo', 'Nuvem Leve',
];

export function getRandomName(): string {
  return ANONYMOUS_NAMES[Math.floor(Math.random() * ANONYMOUS_NAMES.length)];
}

/**
 * Sentiment level metadata
 */
export const SENTIMENT_CONFIG = {
  low: {
    label: 'Tranquilo',
    color: 'var(--accent-hope)',
    bgClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
    emoji: '🌿',
  },
  medium: {
    label: 'Reflexivo',
    color: 'var(--accent-calm)',
    bgClass: 'bg-blue-500/15 text-blue-300 border-blue-500/20',
    emoji: '💭',
  },
  high: {
    label: 'Intenso',
    color: 'var(--accent-warm)',
    bgClass: 'bg-amber-500/15 text-amber-300 border-amber-500/20',
    emoji: '🔥',
  },
  critical: {
    label: 'Precisa de Apoio',
    color: 'var(--accent-alert)',
    bgClass: 'bg-red-500/15 text-red-300 border-red-500/20',
    emoji: '❤️‍🩹',
  },
} as const;

/**
 * Reaction metadata
 */
export const REACTION_CONFIG = {
  heart: { emoji: '❤️', label: 'Força' },
  strength: { emoji: '💪', label: 'Coragem' },
  listen: { emoji: '👂', label: 'Te escuto' },
} as const;

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '...';
}

/**
 * Generate a unique ID (for mock data)
 */
export function generateId(): string {
  return crypto.randomUUID?.() ?? Math.random().toString(36).slice(2, 11);
}
