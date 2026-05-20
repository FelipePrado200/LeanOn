'use client';

import { useState } from 'react';
import { Post, SentimentLevel } from '@/types';
import { useI18n } from '@/components/providers/I18nProvider';
import PostCard from './PostCard';

interface FeedListProps {
  posts: Post[];
}

const FILTER_KEYS: { value: SentimentLevel | 'all'; emoji: string }[] = [
  { value: 'all', emoji: '🌍' },
  { value: 'low', emoji: '🌿' },
  { value: 'medium', emoji: '💭' },
  { value: 'high', emoji: '🔥' },
  { value: 'critical', emoji: '❤️‍🩹' },
];

export default function FeedList({ posts }: FeedListProps) {
  const [activeFilter, setActiveFilter] = useState<SentimentLevel | 'all'>('all');
  const { t } = useI18n();

  const filteredPosts =
    activeFilter === 'all'
      ? posts
      : posts.filter((post) => post.sentiment_level === activeFilter);

  return (
    <div id="feed-list">
      {/* Filters */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-none" id="feed-filters" role="tablist" aria-label="Filtrar desabafos">
        {FILTER_KEYS.map((option) => (
          <button
            key={option.value}
            onClick={() => setActiveFilter(option.value)}
            role="tab"
            aria-selected={activeFilter === option.value}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 border ${
              activeFilter === option.value
                ? 'bg-[var(--accent-calm)]/15 text-[var(--accent-calm)] border-[var(--accent-calm)]/25 shadow-sm'
                : 'text-[var(--text-muted)] border-transparent hover:text-[var(--text-secondary)] hover:bg-[rgba(167,169,190,0.05)]'
            }`}
            id={`filter-${option.value}`}
          >
            <span>{option.emoji}</span>
            <span>{t(`filter.${option.value}`)}</span>
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="flex flex-col gap-4" role="feed" aria-label="Feed de desabafos">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post, index) => (
            <PostCard key={post.id} post={post} index={index} />
          ))
        ) : (
          <div className="text-center py-16 animate-fade-in" id="feed-empty">
            <span className="text-4xl mb-4 inline-block">🌙</span>
            <h3
              className="text-lg font-semibold text-[var(--text-secondary)] mb-2"
              style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
            >
              {t('feed.empty.title')}
            </h3>
            <p className="text-sm text-[var(--text-muted)]">
              {t('feed.empty.desc')}
            </p>
          </div>
        )}
      </div>

      {/* Feed Footer */}
      <div className="text-center py-8 mt-4">
        <p className="text-xs text-[var(--text-muted)]">
          {t('feed.footer.msg')}
        </p>
      </div>
    </div>
  );
}
