import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import useBoardStore from '../store/useBoardStore';
import Analytics from './Analytics';

export default function Header() {
  const { t, i18n } = useTranslation();
  const [showInput, setShowInput] = useState(false);
  const [newColumnTitle, setNewColumnTitle] = useState('');
  const addColumn = useBoardStore((s) => s.addColumn);
  const activeProject = useBoardStore((s) => s.getActiveProjectData());
  const analyticsOpen = useBoardStore((s) => s.analyticsOpen);
  const setAnalyticsOpen = useBoardStore((s) => s.setAnalyticsOpen);
  const theme = useBoardStore((s) => s.theme);
  const toggleTheme = useBoardStore((s) => s.toggleTheme);

  const columns = activeProject ? activeProject.columns : [];
  const totalCards = columns.reduce((sum, col) => sum + col.cards.length, 0);
  const completedCards = columns.reduce(
    (sum, col) => sum + col.cards.filter((c) => c.completed).length,
    0
  );
  const progress = totalCards > 0 ? Math.round((completedCards / totalCards) * 100) : 0;

  const handleAddColumn = () => {
    if (newColumnTitle.trim()) {
      addColumn(newColumnTitle.trim());
      setNewColumnTitle('');
      setShowInput(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAddColumn();
    if (e.key === 'Escape') {
      setShowInput(false);
      setNewColumnTitle('');
    }
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === 'tr' ? 'en' : 'tr';
    i18n.changeLanguage(newLang);
  };

  return (
    <>
      <header className="glass sticky top-0 z-50 px-6 py-4">
        <div className="max-w-[1920px] mx-auto flex items-center justify-between gap-4 flex-wrap">
          {/* Logo & Project Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-btn flex items-center justify-center shrink-0">
              <span className="text-white text-lg font-bold">
                {activeProject ? activeProject.emoji : 'K'}
              </span>
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">
                {activeProject ? activeProject.title : t('header.title')}
              </h1>
              <p className="text-xs text-[var(--color-text-muted)]">{t('header.subtitle')}</p>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Progress Stats */}
            {activeProject && (
              <div className="hidden sm:flex items-center gap-3">
                <div className="text-right">
                  <p className="text-xs text-[var(--color-text-muted)]">{t('header.progress')}</p>
                  <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                    {t('header.cards', { completed: completedCards, total: totalCards })}
                  </p>
                </div>
                <div className="w-32 h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${progress}%`,
                      background: 'linear-gradient(90deg, var(--color-accent-start), var(--color-success))',
                    }}
                  />
                </div>
                <span className="text-xs font-medium text-[var(--color-success)]">{progress}%</span>
              </div>
            )}

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-xl hover:bg-white/10 flex items-center justify-center text-[var(--color-warning)] transition-colors border border-white/10"
              title="Toggle Theme"
            >
              {theme === 'dark' ? (
                // Sun Icon (Switch to Light)
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                // Moon Icon (Switch to Dark)
                <svg className="w-5 h-5 text-[var(--color-accent-end)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* Language Toggle Button */}
            <button
              onClick={toggleLanguage}
              className="w-9 h-9 rounded-xl hover:bg-white/10 flex items-center justify-center text-xs font-bold text-[var(--color-text-primary)] transition-colors border border-white/10 uppercase"
              title="Change Language"
            >
              {i18n.language}
            </button>

            {/* Analytics Button */}
            <button
              onClick={() => setAnalyticsOpen(true)}
              className="w-9 h-9 rounded-xl hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
              title={t('header.analytics')}
              id="analytics-btn"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </button>

            {/* Add Column */}
            {activeProject && (
              showInput ? (
                <div className="flex items-center gap-2 animate-scale-in">
                  <input
                    type="text"
                    value={newColumnTitle}
                    onChange={(e) => setNewColumnTitle(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={t('header.addStepPlaceholder')}
                    autoFocus
                    className="px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[var(--color-accent-start)] transition-colors w-40"
                    id="new-column-input"
                  />
                  <button
                    onClick={handleAddColumn}
                    className="px-3 py-2 rounded-lg gradient-btn text-white text-sm font-medium"
                    id="confirm-add-column"
                  >
                    <span>{t('header.add')}</span>
                  </button>
                  <button
                    onClick={() => { setShowInput(false); setNewColumnTitle(''); }}
                    className="px-2 py-2 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors text-sm"
                    id="cancel-add-column"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowInput(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl gradient-btn text-white text-sm font-medium shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-shadow"
                  id="add-column-btn"
                >
                  <span className="text-lg leading-none">+</span>
                  <span>{t('header.newStep')}</span>
                </button>
              )
            )}
          </div>
        </div>
      </header>

      {/* Analytics Modal */}
      {analyticsOpen && (
        <Analytics onClose={() => setAnalyticsOpen(false)} />
      )}
    </>
  );
}
