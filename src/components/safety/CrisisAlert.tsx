'use client';

import { useState } from 'react';
import { useI18n } from '@/components/providers/I18nProvider';

interface CrisisAlertProps {
  message?: string;
  compact?: boolean;
}

export default function CrisisAlert({ message, compact = false }: CrisisAlertProps) {
  const [dismissed, setDismissed] = useState(false);
  const { t } = useI18n();

  if (dismissed) return null;

  return (
    <div className="crisis-banner animate-fade-in" role="alert" aria-live="assertive" id="crisis-alert-banner">
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className="flex-shrink-0 mt-0.5">
          <span className="text-2xl animate-breathe inline-block" role="img" aria-label="Coração">
            ❤️‍🩹
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {!compact && (
            <h3
              className="text-sm font-semibold text-[var(--accent-alert)] mb-1"
              style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
            >
              {t('crisis.title')}
            </h3>
          )}
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {message || t('crisis.default')}
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap gap-3 mt-3">
            <a
              href="tel:188"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105"
              style={{
                background: 'rgba(232, 124, 124, 0.2)',
                color: 'var(--accent-alert)',
                border: '1px solid rgba(232, 124, 124, 0.3)',
              }}
              id="crisis-call-188"
            >
              {t('crisis.call')}
            </a>
            <a
              href="https://cvv.org.br"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105"
              style={{
                background: 'rgba(167, 169, 190, 0.1)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-glass)',
              }}
              id="crisis-chat-cvv"
            >
              {t('crisis.chat')}
            </a>
          </div>
        </div>

        {/* Dismiss */}
        <button
          onClick={() => setDismissed(true)}
          className="flex-shrink-0 text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors p-1"
          aria-label="Fechar alerta"
          id="crisis-dismiss"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="4" x2="12" y2="12" />
            <line x1="4" y1="12" x2="12" y2="4" />
          </svg>
        </button>
      </div>
    </div>
  );
}
