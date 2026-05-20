'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useI18n } from '@/components/providers/I18nProvider';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useI18n();

  return (
    <header className="sticky top-0 z-50 w-full" style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', background: 'rgba(15, 14, 23, 0.85)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" id="header-logo">
            <span className="text-2xl transition-transform duration-300 group-hover:scale-110">🫂</span>
            <span
              className="text-xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
            >
              <span className="gradient-text-warm">Lean</span>
              <span className="text-[var(--text-primary)]">On</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden sm:flex items-center gap-1" id="header-nav">
            <Link
              href="/feed"
              className="btn-ghost flex items-center gap-1.5"
              id="nav-feed"
            >
              <span>💬</span>
              <span>{t('nav.feed')}</span>
            </Link>
            <a
              href="https://cvv.org.br"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex items-center gap-1.5 text-[var(--accent-alert)]"
              id="nav-cvv"
            >
              <span>❤️‍🩹</span>
              <span>{t('nav.cvv')}</span>
            </a>
            <div className="ml-2 pl-2" style={{ borderLeft: '1px solid var(--border-subtle)' }}>
              <LanguageSwitcher />
            </div>
          </nav>

          {/* Mobile: Language + Menu */}
          <div className="flex sm:hidden items-center gap-1">
            <LanguageSwitcher />
            <button
              className="btn-ghost p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              id="header-menu-toggle"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {menuOpen ? (
                  <>
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="6" y1="18" x2="18" y2="6" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="sm:hidden animate-slide-down pb-4 flex flex-col gap-2" id="mobile-menu">
            <Link
              href="/feed"
              className="btn-ghost flex items-center gap-2 justify-center"
              onClick={() => setMenuOpen(false)}
            >
              <span>💬</span>
              <span>{t('nav.feed')}</span>
            </Link>
            <a
              href="https://cvv.org.br"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex items-center gap-2 justify-center text-[var(--accent-alert)]"
              onClick={() => setMenuOpen(false)}
            >
              <span>❤️‍🩹</span>
              <span>{t('nav.cvv')}</span>
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
