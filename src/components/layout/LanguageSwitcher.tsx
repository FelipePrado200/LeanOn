'use client';

import { useState, useRef, useEffect } from 'react';
import { useI18n } from '@/components/providers/I18nProvider';
import { LOCALES, Locale } from '@/lib/i18n';

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLocale = LOCALES.find((l) => l.code === locale)!;

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border border-transparent hover:border-[var(--border-glass)] hover:bg-[rgba(167,169,190,0.08)]"
        aria-label={t('lang.select')}
        aria-expanded={isOpen}
        id="language-switcher"
      >
        <span className="text-base">{currentLocale.flag}</span>
        <span className="hidden sm:inline text-xs text-[var(--text-secondary)]">
          {currentLocale.code.toUpperCase()}
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className={`text-[var(--text-muted)] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        >
          <path d="M3 4.5L6 7.5L9 4.5" />
        </svg>
      </button>

      {isOpen && (
        <div
          className="absolute right-0 top-full mt-2 py-1.5 rounded-xl min-w-[160px] animate-slide-down z-50"
          style={{
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-glass)',
            boxShadow: 'var(--shadow-lg)',
          }}
          role="listbox"
          aria-label={t('lang.select')}
          id="language-dropdown"
        >
          {LOCALES.map((loc) => (
            <button
              key={loc.code}
              onClick={() => {
                setLocale(loc.code as Locale);
                setIsOpen(false);
              }}
              role="option"
              aria-selected={locale === loc.code}
              className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-all duration-150 ${
                locale === loc.code
                  ? 'text-[var(--accent-calm)] bg-[var(--accent-calm)]/8'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[rgba(167,169,190,0.06)]'
              }`}
              id={`lang-option-${loc.code}`}
            >
              <span className="text-lg">{loc.flag}</span>
              <span className="font-medium">{loc.label}</span>
              {locale === loc.code && (
                <svg
                  className="ml-auto"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M3 7L6 10L11 4" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
