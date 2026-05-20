'use client';

import { SentimentLevel } from '@/types';
import { useI18n } from '@/components/providers/I18nProvider';

interface SentimentBadgeProps {
  level: SentimentLevel;
  size?: 'sm' | 'md';
}

const BADGE_STYLES = {
  low: {
    bgClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
    emoji: '🌿',
  },
  medium: {
    bgClass: 'bg-blue-500/15 text-blue-300 border-blue-500/20',
    emoji: '💭',
  },
  high: {
    bgClass: 'bg-amber-500/15 text-amber-300 border-amber-500/20',
    emoji: '🔥',
  },
  critical: {
    bgClass: 'bg-red-500/15 text-red-300 border-red-500/20',
    emoji: '❤️‍🩹',
  },
} as const;

export default function SentimentBadge({ level, size = 'sm' }: SentimentBadgeProps) {
  const { t } = useI18n();
  const style = BADGE_STYLES[level];
  const label = t(`sentiment.${level}`);

  return (
    <span
      className={`inline-flex items-center gap-1 border font-medium ${style.bgClass} ${
        size === 'sm' ? 'px-2.5 py-0.5 text-xs rounded-full' : 'px-3 py-1 text-sm rounded-full'
      }`}
      id={`sentiment-badge-${level}`}
      title={label}
    >
      <span role="img" aria-hidden="true">{style.emoji}</span>
      <span>{label}</span>
    </span>
  );
}
