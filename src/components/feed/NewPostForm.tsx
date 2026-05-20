'use client';

import { useState, useRef } from 'react';
import { SentimentAnalysis } from '@/types';
import { AVAILABLE_TAGS } from '@/lib/mock-data';
import { useI18n } from '@/components/providers/I18nProvider';
import CrisisAlert from '../safety/CrisisAlert';
import SentimentBadge from './SentimentBadge';

interface NewPostFormProps {
  onPostCreated?: (content: string, analysis: SentimentAnalysis | null) => void;
}

export default function NewPostForm({ onPostCreated }: NewPostFormProps) {
  const [content, setContent] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showTags, setShowTags] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<SentimentAnalysis | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { t } = useI18n();

  const MAX_LENGTH = 2000;
  const MIN_LENGTH = 10;

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setAnalysis(null);

    // Auto-resize textarea
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 400) + 'px';
    }
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : prev.length < 5 ? [...prev, tag] : prev
    );
  };

  const analyzeContent = async () => {
    if (content.length < MIN_LENGTH) return;
    setIsAnalyzing(true);

    try {
      const res = await fetch('/api/analyze-sentiment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      if (res.ok) {
        const data: SentimentAnalysis = await res.json();
        setAnalysis(data);
      }
    } catch {
      setAnalysis(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = async () => {
    if (content.length < MIN_LENGTH) return;

    setIsSubmitting(true);

    if (!analysis) {
      await analyzeContent();
    }

    onPostCreated?.(content, analysis);
    
    setSubmitted(true);
    setTimeout(() => {
      setContent('');
      setAnalysis(null);
      setSelectedTags([]);
      setIsSubmitting(false);
      setSubmitted(false);
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="glass-card p-6 animate-fade-in text-center" id="post-success">
        <span className="text-4xl mb-3 inline-block animate-breathe">🫂</span>
        <h3
          className="text-lg font-semibold text-[var(--text-primary)] mb-1"
          style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
        >
          {t('feed.form.success.title')}
        </h3>
        <p className="text-sm text-[var(--text-secondary)]">
          {t('feed.form.success.desc')}
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card p-5 sm:p-6" id="new-post-form">
      {/* Form Header */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">✍️</span>
        <h2
          className="text-base font-semibold text-[var(--text-primary)]"
          style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
        >
          {t('feed.form.title')}
        </h2>
      </div>

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={content}
        onChange={handleTextareaChange}
        placeholder={t('feed.form.placeholder')}
        className="lean-textarea mb-3"
        style={{ minHeight: '200px' }}
        maxLength={MAX_LENGTH}
        id="new-post-content"
        aria-label={t('feed.form.title')}
      />

      {/* Character Counter */}
      <div className="flex items-center justify-between mb-4">
        <span className={`text-xs ${content.length >= MAX_LENGTH * 0.9 ? 'text-[var(--accent-alert)]' : 'text-[var(--text-muted)]'}`}>
          {content.length}/{MAX_LENGTH}
        </span>
        {content.length > 0 && content.length < MIN_LENGTH && (
          <span className="text-xs text-[var(--accent-warm)]">
            {t('feed.form.min', { min: MIN_LENGTH })}
          </span>
        )}
      </div>

      {/* Tags Toggle */}
      <div className="mb-4">
        <button
          onClick={() => setShowTags(!showTags)}
          className="btn-ghost text-xs flex items-center gap-1"
          id="toggle-tags"
        >
          🏷️ {showTags ? t('feed.form.tags.hide') : t('feed.form.tags.show')} ({selectedTags.length}/5)
        </button>

        {showTags && (
          <div className="flex flex-wrap gap-1.5 mt-2 animate-slide-down">
            {AVAILABLE_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`tag-chip cursor-pointer transition-all duration-150 ${
                  selectedTags.includes(tag)
                    ? '!bg-[var(--accent-calm)]/20 !text-[var(--accent-calm)] !border-[var(--accent-calm)]/30'
                    : ''
                }`}
                id={`tag-${tag}`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Analysis Result */}
      {analysis && (
        <div className="mb-4 animate-slide-down">
          <div
            className="flex items-start gap-2 px-4 py-3 rounded-xl mb-3"
            style={{
              background: 'rgba(124, 158, 232, 0.06)',
              border: '1px solid rgba(124, 158, 232, 0.12)',
            }}
          >
            <span className="flex-shrink-0">✨</span>
            <div>
              <p className="text-sm text-[var(--text-secondary)] italic">
                {analysis.empathy_note}
              </p>
              <div className="mt-2">
                <SentimentBadge level={analysis.sentiment_level} />
              </div>
            </div>
          </div>

          {analysis.crisis_resources.show && (
            <CrisisAlert message={analysis.crisis_resources.message} />
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* Anonymous Toggle */}
          <button
            onClick={() => setIsAnonymous(!isAnonymous)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
              isAnonymous
                ? 'bg-[var(--accent-purple)]/10 text-[var(--accent-purple)] border-[var(--accent-purple)]/20'
                : 'bg-transparent text-[var(--text-muted)] border-[var(--border-glass)]'
            }`}
            id="toggle-anonymous"
          >
            {isAnonymous ? '🔒' : '👤'} {isAnonymous ? t('feed.form.anonymous') : t('feed.form.public')}
          </button>

          {/* Analyze Button */}
          {content.length >= MIN_LENGTH && !analysis && (
            <button
              onClick={analyzeContent}
              disabled={isAnalyzing}
              className="btn-ghost text-xs flex items-center gap-1"
              id="analyze-content"
            >
              {isAnalyzing ? (
                <>
                  <span className="animate-spin inline-block">⏳</span>
                  {t('feed.form.analyzing')}
                </>
              ) : (
                t('feed.form.analyze')
              )}
            </button>
          )}
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={content.length < MIN_LENGTH || isSubmitting}
          className={`btn-primary text-sm flex items-center gap-1.5 ${
            content.length < MIN_LENGTH || isSubmitting ? 'opacity-40 cursor-not-allowed' : ''
          }`}
          id="submit-post"
        >
          {isSubmitting ? (
            <>
              <span className="animate-spin inline-block">⏳</span>
              {t('feed.form.submitting')}
            </>
          ) : (
            t('feed.form.submit')
          )}
        </button>
      </div>
    </div>
  );
}
