import { useState, useRef } from 'react';
import { useSortable, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { useTranslation } from 'react-i18next';
import Card from './Card';
import useBoardStore from '../store/useBoardStore';

const COLUMN_COLORS = [
  { start: '#667eea', end: '#764ba2' },  // Indigo → Purple
  { start: '#f093fb', end: '#f5576c' },  // Pink → Red
  { start: '#4facfe', end: '#00f2fe' },  // Blue → Cyan
  { start: '#43e97b', end: '#38f9d7' },  // Green → Teal
  { start: '#fa709a', end: '#fee140' },  // Rose → Yellow
  { start: '#a18cd1', end: '#fbc2eb' },  // Lavender → Pink
  { start: '#ffecd2', end: '#fcb69f' },  // Peach → Salmon
  { start: '#ff9a9e', end: '#fecfef' },  // Red → Pastel Pink
];

export default function Column({ column, columnIndex = 0, onCardClick }) {
  const { t } = useTranslation();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);
  const [showAddCard, setShowAddCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const titleInputRef = useRef(null);

  const colColor = COLUMN_COLORS[columnIndex % COLUMN_COLORS.length];

  const editColumnTitle = useBoardStore((s) => s.editColumnTitle);
  const deleteColumn = useBoardStore((s) => s.deleteColumn);
  const addCard = useBoardStore((s) => s.addCard);

  const {
    attributes,
    listeners,
    setNodeRef: setSortableRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
    data: { type: 'column', column },
  });

  const { setNodeRef: setDroppableRef, isOver } = useDroppable({
    id: `column-droppable-${column.id}`,
    data: { type: 'column', column },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const cardIds = column.cards.map((c) => c.id);
  const completedCount = column.cards.filter((c) => c.completed).length;

  const displayTitle = ['todo', 'in-progress', 'done'].includes(column.type) 
    ? t(`column.${column.type}`) 
    : column.title;

  // Title editing
  const handleTitleSave = () => {
    if (editTitle.trim() && editTitle.trim() !== column.title) {
      editColumnTitle(column.id, editTitle.trim());
    } else {
      setEditTitle(column.title);
    }
    setIsEditing(false);
  };

  const handleTitleKeyDown = (e) => {
    if (e.key === 'Enter') handleTitleSave();
    if (e.key === 'Escape') {
      setEditTitle(column.title);
      setIsEditing(false);
    }
  };

  // Add card
  const handleAddCard = () => {
    if (newCardTitle.trim()) {
      addCard(column.id, { title: newCardTitle.trim() });
      setNewCardTitle('');
      setShowAddCard(false);
    }
  };

  const handleAddCardKeyDown = (e) => {
    if (e.key === 'Enter') handleAddCard();
    if (e.key === 'Escape') {
      setShowAddCard(false);
      setNewCardTitle('');
    }
  };

  return (
    <div
      ref={setSortableRef}
      style={style}
      className={`
        flex flex-col w-[320px] min-w-[320px] max-h-[calc(100vh-120px)]
        rounded-2xl glass animate-slide-up
        ${isDragging ? 'ring-2 ring-[var(--color-accent-start)]/50 shadow-2xl' : ''}
        ${isOver ? 'column-drop-active' : ''}
      `}
      id={`column-${column.id}`}
    >
      {/* Column Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b border-white/5 cursor-grab active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {/* Colored dot */}
          <div
            className="w-3 h-3 rounded-full shrink-0"
            style={{
              background: `linear-gradient(135deg, ${colColor.start}, ${colColor.end})`,
            }}
          />

          {isEditing ? (
            <input
              ref={titleInputRef}
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleTitleSave}
              onKeyDown={handleTitleKeyDown}
              autoFocus
              className="flex-1 bg-transparent border-b border-[var(--color-accent-start)] text-sm font-bold text-white focus:outline-none py-0.5"
              id={`edit-column-title-${column.id}`}
            />
          ) : (
            <h3 className="text-sm font-bold text-[var(--color-text-primary)] truncate cursor-text" title={displayTitle} onDoubleClick={() => setIsEditing(true)}>
              {displayTitle}
            </h3>
          )}

          {/* Card count badge */}
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-[var(--color-text-muted)] shrink-0">
            {column.cards.length}
          </span>
        </div>

        {/* Column actions */}
        <div className="flex items-center gap-1 ml-2">
          <button
            onClick={() => setIsEditing(true)}
            className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors"
            title={t('common.edit')}
            id={`edit-column-btn-${column.id}`}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>

          {showDeleteConfirm ? (
            <div className="flex items-center gap-1 animate-scale-in">
              <button
                onClick={() => deleteColumn(column.id)}
                className="w-7 h-7 rounded-lg bg-[var(--color-danger)]/20 flex items-center justify-center text-[var(--color-danger)] hover:bg-[var(--color-danger)]/30 transition-colors"
                title={t('common.confirm')}
                id={`confirm-delete-column-${column.id}`}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors"
                title={t('common.cancel')}
                id={`cancel-delete-column-${column.id}`}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="w-7 h-7 rounded-lg hover:bg-[var(--color-danger)]/10 flex items-center justify-center text-white/40 hover:text-[var(--color-danger)] transition-colors"
              title={t('common.delete')}
              id={`delete-column-btn-${column.id}`}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Progress bar for column */}
      {column.cards.length > 0 && (
        <div className="px-4 pt-2">
          <div className="w-full h-1 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${(completedCount / column.cards.length) * 100}%`,
                background: `linear-gradient(90deg, ${colColor.start}, ${colColor.end})`,
              }}
            />
          </div>
        </div>
      )}

      {/* Cards Area */}
      <div
        ref={setDroppableRef}
        className="flex-1 overflow-y-auto px-3 py-3 space-y-2.5 min-h-[60px]"
      >
        <SortableContext items={cardIds} strategy={verticalListSortingStrategy}>
          {column.cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              columnId={column.id}
              onClick={onCardClick}
            />
          ))}
        </SortableContext>

        {column.cards.length === 0 && !isOver && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-3">
              <svg className="w-6 h-6 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <p className="text-sm text-[var(--color-text-muted)] font-medium mb-1">{t('column.noCard')}</p>
            <p className="text-xs text-white/20">{t('column.noCardDesc')}</p>
          </div>
        )}
      </div>

      {/* Add Card Footer */}
      <div className="px-3 pb-3">
        {showAddCard ? (
          <div className="space-y-2 animate-scale-in">
            <input
              type="text"
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
              onKeyDown={handleAddCardKeyDown}
              placeholder={t('column.titlePlaceholder')}
              autoFocus
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[var(--color-accent-start)] transition-colors"
              id={`add-card-input-${column.id}`}
            />
            <div className="flex items-center gap-2">
              <button
                onClick={handleAddCard}
                className="flex-1 px-3 py-2 rounded-xl gradient-btn text-white text-xs font-medium"
                id={`confirm-add-card-${column.id}`}
              >
                <span>{t('common.add')}</span>
              </button>
              <button
                onClick={() => { setShowAddCard(false); setNewCardTitle(''); }}
                className="px-3 py-2 rounded-xl hover:bg-white/10 text-white/60 text-xs transition-colors"
                id={`cancel-add-card-${column.id}`}
              >
                {t('common.cancel')}
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowAddCard(true)}
            className="w-full py-2.5 rounded-xl border border-dashed border-white/10 text-white/40 hover:text-white/80 hover:bg-white/5 hover:border-white/20 text-xs font-medium transition-all flex items-center justify-center gap-2"
            id={`add-card-btn-${column.id}`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            {t('column.addCard')}
          </button>
        )}
      </div>
    </div>
  );
}
