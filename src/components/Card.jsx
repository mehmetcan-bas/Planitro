import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useTranslation } from 'react-i18next';
import useBoardStore from '../store/useBoardStore';
import { formatDuration } from './Analytics';

export default function Card({ card, columnId, onClick }) {
  const { t } = useTranslation();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: { type: 'card', card, columnId },
  });

  const toggleCardComplete = useBoardStore((s) => s.toggleCardComplete);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const handleCheckboxClick = (e) => {
    e.stopPropagation();
    toggleCardComplete(columnId, card.id);
  };

  const status = card.status || 'todo';

  // Elapsed time for in-progress cards
  const elapsedTime = card.startedAt && !card.completedAt
    ? Date.now() - card.startedAt
    : card.startedAt && card.completedAt
      ? card.completedAt - card.startedAt
      : null;

  const statusConfig = {
    'todo': { label: t('card.status.todo'), color: 'var(--color-text-muted)', bg: 'bg-white/5' },
    'in-progress': { label: t('card.status.in-progress'), color: 'var(--color-warning)', bg: 'bg-[var(--color-warning)]/10' },
    'done': { label: t('card.status.done'), color: 'var(--color-success)', bg: 'bg-[var(--color-success)]/10' },
  };

  const sc = statusConfig[status] || statusConfig.todo;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        group relative rounded-xl p-4 cursor-grab active:cursor-grabbing
        border transition-all duration-200 animate-fade-in
        ${card.completed
          ? 'card-completed bg-[var(--color-success)]/5 border-[var(--color-success)]/30'
          : 'glass border-white/5 hover:border-white/15 hover:bg-white/[0.07]'
        }
        ${isDragging ? 'shadow-2xl ring-2 ring-[var(--color-accent-start)]/50' : ''}
      `}
      onClick={() => onClick(card, columnId)}
      {...attributes}
      {...listeners}
      id={`card-${card.id}`}
    >
      {/* Header Row */}
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={handleCheckboxClick}
          className={`
            mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center
            transition-all duration-200 shrink-0
            ${card.completed
              ? 'bg-[var(--color-success)] border-[var(--color-success)] text-white'
              : 'border-white/30 hover:border-[var(--color-accent-start)]'
            }
          `}
          id={`checkbox-${card.id}`}
        >
          {card.completed && (
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={`card-title text-sm font-semibold leading-snug transition-all duration-200 ${
              card.completed ? 'text-[var(--color-text-muted)]' : 'text-[var(--color-text-primary)]'
            }`}
          >
            {card.title}
          </h3>
          {card.description && (
            <p className="text-xs text-[var(--color-text-muted)] mt-1 line-clamp-2">
              {card.description}
            </p>
          )}
        </div>
      </div>

      {/* Footer Row: Status + Time */}
      <div className="flex items-center gap-2 mt-3 flex-wrap">
        {/* Status Badge */}
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold ${sc.bg}`}
          style={{ color: sc.color }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: sc.color }} />
          {sc.label}
        </span>

        {/* Time Info */}
        {elapsedTime && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium bg-white/5 text-[var(--color-text-muted)]">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {formatDuration(elapsedTime)}
          </span>
        )}

        {/* Algorithm Tag */}
        {card.algorithm && (
          <span className="algorithm-tag inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="truncate max-w-[120px]">{card.algorithm}</span>
          </span>
        )}
      </div>

      {/* Completed Badge */}
      {card.completed && (
        <div className="absolute top-2 right-2">
          <div className="w-2 h-2 rounded-full bg-[var(--color-success)] animate-pulse" />
        </div>
      )}
    </div>
  );
}
