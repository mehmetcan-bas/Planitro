import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import useBoardStore from '../store/useBoardStore';
import { formatDuration, formatDate } from './Analytics';

export default function CardModal({ card: initialCard, columnId: initialColumnId, onClose }) {
  const { t } = useTranslation();
  const editCard = useBoardStore((s) => s.editCard);
  const deleteCard = useBoardStore((s) => s.deleteCard);
  const startCard = useBoardStore((s) => s.startCard);
  const completeCard = useBoardStore((s) => s.completeCard);
  const reopenCard = useBoardStore((s) => s.reopenCard);
  const projects = useBoardStore((s) => s.projects);
  const activeProjectId = useBoardStore((s) => s.activeProjectId);

  // Read live card from store so status updates reactively
  const activeProject = projects.find((p) => p.id === activeProjectId);
  const allColumns = activeProject ? activeProject.columns : [];

  // Find the card across ALL columns (it may have moved)
  let currentColumnId = initialColumnId;
  let card = null;
  for (const col of allColumns) {
    const found = col.cards.find((c) => c.id === initialCard.id);
    if (found) {
      card = found;
      currentColumnId = col.id;
      break;
    }
  }
  if (!card) card = initialCard;

  const currentColumn = allColumns.find((col) => col.id === currentColumnId);

  const [title, setTitle] = useState(card.title);
  const [description, setDescription] = useState(card.description);
  const [algorithm, setAlgorithm] = useState(card.algorithm);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const modalRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  // Close on backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleSave();
      onClose();
    }
  };

  const handleSave = () => {
    editCard(currentColumnId, card.id, {
      title: title.trim() || card.title,
      description,
      algorithm,
    });
  };

  const handleDelete = () => {
    deleteCard(currentColumnId, card.id);
    onClose();
  };

  const handleStartCard = () => {
    handleSave();
    startCard(currentColumnId, card.id);
  };

  const handleCompleteCard = () => {
    handleSave();
    completeCard(currentColumnId, card.id);
  };

  const handleReopenCard = () => {
    handleSave();
    reopenCard(currentColumnId, card.id);
  };

  // Determine current status
  const status = card.status || 'todo';

  // Calculate elapsed time
  const elapsedTime = card.startedAt
    ? card.completedAt
      ? card.completedAt - card.startedAt
      : Date.now() - card.startedAt
    : null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in"
      onClick={handleBackdropClick}
      id="card-modal-backdrop"
    >
      <div
        ref={modalRef}
        className="glass w-full max-w-lg rounded-2xl overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
        id="card-modal"
      >
        {/* Modal Header */}
        <div className="px-6 pt-6 pb-4 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span>{currentColumn?.title || t('modal.column')}</span>
            </div>
            <button
              onClick={() => { handleSave(); onClose(); }}
              className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
              id="close-modal-btn"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="px-6 py-5 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">
              {t('modal.title')}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium focus:outline-none focus:border-[var(--color-accent-start)] focus:ring-1 focus:ring-[var(--color-accent-start)]/30 transition-all"
              placeholder={t('modal.titlePlaceholder')}
              id="modal-title-input"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">
              {t('modal.desc')}
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[var(--color-accent-start)] focus:ring-1 focus:ring-[var(--color-accent-start)]/30 transition-all resize-none"
              placeholder={t('modal.descPlaceholder')}
              id="modal-description-input"
            />
          </div>

          {/* Algorithm / Rules */}
          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">
              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-[var(--color-warning)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {t('modal.algo')}
              </span>
            </label>
            <textarea
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value)}
              rows={2}
              className="w-full px-4 py-3 rounded-xl bg-[var(--color-warning)]/5 border border-[var(--color-warning)]/20 text-white text-sm focus:outline-none focus:border-[var(--color-warning)]/50 focus:ring-1 focus:ring-[var(--color-warning)]/20 transition-all resize-none"
              placeholder={t('modal.algoPlaceholder')}
              id="modal-algorithm-input"
            />
          </div>

          {/* Status Buttons */}
          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">
              {t('modal.status')}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {/* Yapılacak */}
              <button
                onClick={status !== 'todo' ? handleReopenCard : undefined}
                className={`
                  status-btn flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all duration-200
                  ${status === 'todo'
                    ? 'border-[var(--color-text-muted)] bg-[var(--color-text-muted)]/10 text-[var(--color-text-primary)]'
                    : 'border-white/10 hover:border-[var(--color-text-muted)]/50 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] cursor-pointer'
                  }
                `}
                id="status-todo"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${status === 'todo' ? 'bg-[var(--color-text-muted)]/20' : 'bg-white/5'}`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-[11px] font-semibold">{t('modal.statusBtns.todo')}</span>
              </button>

              {/* İşe Başlandı */}
              <button
                onClick={status !== 'in-progress' ? handleStartCard : undefined}
                className={`
                  status-btn flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all duration-200
                  ${status === 'in-progress'
                    ? 'border-[var(--color-warning)] bg-[var(--color-warning)]/10 text-[var(--color-warning)]'
                    : 'border-white/10 hover:border-[var(--color-warning)]/50 text-[var(--color-text-muted)] hover:text-[var(--color-warning)] cursor-pointer'
                  }
                `}
                id="status-in-progress"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${status === 'in-progress' ? 'bg-[var(--color-warning)]/20' : 'bg-white/5'}`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-[11px] font-semibold">{t('modal.statusBtns.in-progress')}</span>
              </button>

              {/* Tamamlandı */}
              <button
                onClick={status !== 'done' ? handleCompleteCard : undefined}
                className={`
                  status-btn flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all duration-200
                  ${status === 'done'
                    ? 'border-[var(--color-success)] bg-[var(--color-success)]/10 text-[var(--color-success)]'
                    : 'border-white/10 hover:border-[var(--color-success)]/50 text-[var(--color-text-muted)] hover:text-[var(--color-success)] cursor-pointer'
                  }
                `}
                id="status-done"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${status === 'done' ? 'bg-[var(--color-success)]/20' : 'bg-white/5'}`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-[11px] font-semibold">{t('modal.statusBtns.done')}</span>
              </button>
            </div>
          </div>

          {/* Time Info */}
          {(card.startedAt || card.completedAt) && (
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-4 h-4 text-[var(--color-accent-start)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">{t('modal.timeInfo')}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {card.startedAt && (
                  <div>
                    <p className="text-[10px] text-[var(--color-text-muted)]">{t('modal.start')}</p>
                    <p className="text-xs font-medium text-[var(--color-warning)]">{formatDate(card.startedAt)}</p>
                  </div>
                )}
                {card.completedAt && (
                  <div>
                    <p className="text-[10px] text-[var(--color-text-muted)]">{t('modal.end')}</p>
                    <p className="text-xs font-medium text-[var(--color-success)]">{formatDate(card.completedAt)}</p>
                  </div>
                )}
              </div>

              {elapsedTime && (
                <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                  <span className="text-[10px] text-[var(--color-text-muted)]">
                    {card.completedAt ? t('modal.totalTime') : t('modal.elapsedTime')}
                  </span>
                  <span className={`text-sm font-bold ${card.completedAt ? 'text-[var(--color-success)]' : 'text-[var(--color-warning)]'}`}>
                    {formatDuration(elapsedTime)}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
          {showDeleteConfirm ? (
            <div className="flex items-center gap-2 animate-scale-in">
              <span className="text-xs text-[var(--color-danger)]">{t('modal.deleteConfirm')}</span>
              <button
                onClick={handleDelete}
                className="px-3 py-1.5 rounded-lg bg-[var(--color-danger)] text-white text-xs font-medium hover:bg-[var(--color-danger)]/80 transition-colors"
                id="confirm-delete-card"
              >
                {t('modal.yesDelete')}
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-3 py-1.5 rounded-lg hover:bg-white/10 text-white/60 text-xs transition-colors"
                id="cancel-delete-card"
              >
                {t('common.cancel')}
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-[var(--color-danger)]/10 text-[var(--color-danger)] text-xs font-medium transition-colors"
              id="delete-card-btn"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              {t('modal.deleteCard')}
            </button>
          )}

          <button
            onClick={() => { handleSave(); onClose(); }}
            className="px-5 py-2 rounded-xl gradient-btn text-white text-sm font-medium"
            id="save-card-btn"
          >
            <span>{t('modal.save')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
