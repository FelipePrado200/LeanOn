'use client';

import { useState } from 'react';
import { Post, ReactionType } from '@/types';
import { timeAgo, REACTION_CONFIG } from '@/lib/utils';
import { useI18n } from '@/components/providers/I18nProvider';
import SentimentBadge from './SentimentBadge';
import CrisisAlert from '../safety/CrisisAlert';

interface PostCardProps {
  post: Post;
  index?: number;
}

export default function PostCard({ post, index = 0 }: PostCardProps) {
  const [reactions, setReactions] = useState(post.reactions);
  const [userReactions, setUserReactions] = useState<ReactionType[]>(post.user_reactions || []);
  const [showSupport, setShowSupport] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const { t } = useI18n();

  const handleReaction = (type: ReactionType) => {
    if (userReactions.includes(type)) {
      setUserReactions((prev) => prev.filter((r) => r !== type));
      setReactions((prev) => ({ ...prev, [type]: prev[type] - 1 }));
    } else {
      setUserReactions((prev) => [...prev, type]);
      setReactions((prev) => ({ ...prev, [type]: prev[type] + 1 }));
    }
  };

  const isLongContent = post.content.length > 280;
  const displayContent = isLongContent && !expanded
    ? post.content.slice(0, 280).trimEnd() + '...'
    : post.content;

  return (
    <article
      className={`glass-card p-5 sm:p-6 animate-fade-in-up stagger-${Math.min(index + 1, 5)}`}
      id={`post-card-${post.id}`}
      aria-label={`Desabafo de ${post.author?.display_name || 'Anônimo'}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
            style={{ background: 'rgba(167, 169, 190, 0.1)' }}
            aria-hidden="true"
          >
            {post.author?.avatar_emoji || '🫂'}
          </div>

          {/* Author Info */}
          <div>
            <span className="text-sm font-medium text-[var(--text-primary)]">
              {post.author?.display_name || 'Anônimo'}
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <time className="text-xs text-[var(--text-muted)]" dateTime={post.created_at}>
                {timeAgo(post.created_at)}
              </time>
              {post.is_anonymous && (
                <span className="text-xs text-[var(--text-muted)] flex items-center gap-0.5">
                  🔒 {t('post.anonymous')}
                </span>
              )}
            </div>
          </div>
        </div>

        <SentimentBadge level={post.sentiment_level} />
      </div>

      {/* Crisis Alert for Critical Posts */}
      {post.sentiment_level === 'critical' && (
        <div className="mb-4">
          <CrisisAlert compact />
        </div>
      )}

      {/* Content */}
      <div className="mb-4">
        <p className="text-[var(--text-primary)] text-[0.95rem] leading-relaxed whitespace-pre-wrap">
          {displayContent}
        </p>
        {isLongContent && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-sm text-[var(--accent-calm)] hover:text-[var(--accent-calm)] mt-1 font-medium transition-colors"
            id={`post-expand-${post.id}`}
          >
            {expanded ? t('post.readless') : t('post.readmore')}
          </button>
        )}
      </div>

      {/* Tags */}
      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {post.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* AI Empathy Note */}
      {post.ai_analysis_summary && (
        <div
          className="flex items-start gap-2 mb-4 px-3 py-2.5 rounded-xl text-xs"
          style={{
            background: 'rgba(124, 158, 232, 0.06)',
            border: '1px solid rgba(124, 158, 232, 0.1)',
          }}
        >
          <span className="flex-shrink-0 mt-0.5">✨</span>
          <p className="text-[var(--text-muted)] italic leading-relaxed">
            {post.ai_analysis_summary}
          </p>
        </div>
      )}

      {/* Divider */}
      <div className="h-px w-full mb-3" style={{ background: 'var(--border-subtle)' }} />

      {/* Actions */}
      <div className="flex items-center justify-between">
        {/* Reactions */}
        <div className="flex items-center gap-1">
          {(Object.keys(REACTION_CONFIG) as ReactionType[]).map((type) => {
            const config = REACTION_CONFIG[type];
            const isActive = userReactions.includes(type);
            return (
              <button
                key={type}
                onClick={() => handleReaction(type)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[var(--accent-warm)]/15 text-[var(--accent-warm)] scale-105'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[rgba(167,169,190,0.08)]'
                }`}
                aria-label={`${t(`reaction.${type}`)}: ${reactions[type]}`}
                aria-pressed={isActive}
                id={`post-${post.id}-reaction-${type}`}
              >
                <span className={`transition-transform duration-200 ${isActive ? 'scale-110' : ''}`}>
                  {config.emoji}
                </span>
                <span>{reactions[type]}</span>
              </button>
            );
          })}
        </div>

        {/* Support Count */}
        <button
          onClick={() => setShowSupport(!showSupport)}
          className="flex items-center gap-1.5 btn-ghost text-xs"
          id={`post-${post.id}-support-toggle`}
          aria-expanded={showSupport}
        >
          <span>💬</span>
          <span>{post.support_count} {t('post.supports')}</span>
        </button>
      </div>

      {/* Support Messages Placeholder */}
      {showSupport && (
        <div className="mt-4 animate-slide-down">
          <div
            className="px-4 py-3 rounded-xl text-sm text-[var(--text-muted)] text-center"
            style={{ background: 'rgba(167, 169, 190, 0.05)' }}
          >
            {t('post.support.placeholder')}
          </div>
        </div>
      )}
    </article>
  );
}
