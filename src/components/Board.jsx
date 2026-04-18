import { useState, useMemo, useCallback } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  TouchSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import {
  SortableContext,
  horizontalListSortingStrategy,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import { useTranslation } from 'react-i18next';
import Column from './Column';
import Card from './Card';
import CardModal from './CardModal';
import useBoardStore from '../store/useBoardStore';

export default function Board() {
  const { t } = useTranslation();
  const activeProject = useBoardStore((s) => s.getActiveProjectData());
  const moveCardWithinColumn = useBoardStore((s) => s.moveCardWithinColumn);
  const moveCardBetweenColumns = useBoardStore((s) => s.moveCardBetweenColumns);
  const moveColumn = useBoardStore((s) => s.moveColumn);

  const columns = activeProject ? activeProject.columns : [];

  const [activeItem, setActiveItem] = useState(null);
  const [modalCard, setModalCard] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const columnIds = useMemo(() => columns.map((col) => col.id), [columns]);

  const handleDragStart = useCallback((event) => {
    const { active } = event;
    const activeData = active.data.current;

    if (activeData?.type === 'card') {
      setActiveItem({ type: 'card', card: activeData.card, columnId: activeData.columnId });
    } else if (activeData?.type === 'column') {
      setActiveItem({ type: 'column', column: activeData.column });
    }
  }, []);

  const handleDragOver = useCallback((event) => {
    const { active, over } = event;
    if (!over) return;

    const activeData = active.data.current;
    const overData = over.data.current;

    if (activeData?.type !== 'card') return;

    const activeCardId = active.id;
    let fromColumnId = activeData.columnId;
    let toColumnId;
    let overIndex;

    if (overData?.type === 'card') {
      toColumnId = overData.columnId;
      const toColumn = columns.find((col) => col.id === toColumnId);
      if (!toColumn) return;
      overIndex = toColumn.cards.findIndex((c) => c.id === over.id);
    } else if (overData?.type === 'column') {
      toColumnId = overData.column.id;
      const toColumn = columns.find((col) => col.id === toColumnId);
      if (!toColumn) return;
      overIndex = toColumn.cards.length;
    } else {
      return;
    }

    const actualFromColumn = columns.find((col) =>
      col.cards.some((c) => c.id === activeCardId)
    );
    if (!actualFromColumn) return;
    fromColumnId = actualFromColumn.id;

    if (fromColumnId === toColumnId) return;

    const activeIndex = actualFromColumn.cards.findIndex((c) => c.id === activeCardId);
    if (activeIndex === -1) return;

    moveCardBetweenColumns(fromColumnId, toColumnId, activeIndex, overIndex);

    setActiveItem((prev) =>
      prev ? { ...prev, columnId: toColumnId } : null
    );
  }, [columns, moveCardBetweenColumns]);

  const handleDragEnd = useCallback((event) => {
    const { active, over } = event;
    setActiveItem(null);

    if (!over || active.id === over.id) return;

    const activeData = active.data.current;
    const overData = over.data.current;

    if (activeData?.type === 'column' && overData?.type === 'column') {
      const activeIndex = columns.findIndex((col) => col.id === active.id);
      const overIndex = columns.findIndex((col) => col.id === over.id);
      if (activeIndex !== -1 && overIndex !== -1 && activeIndex !== overIndex) {
        moveColumn(activeIndex, overIndex);
      }
      return;
    }

    if (activeData?.type === 'card') {
      const cardColumn = columns.find((col) =>
        col.cards.some((c) => c.id === active.id)
      );
      if (!cardColumn) return;

      if (overData?.type === 'card') {
        const overColumn = columns.find((col) =>
          col.cards.some((c) => c.id === over.id)
        );
        if (!overColumn || cardColumn.id !== overColumn.id) return;

        const activeIndex = cardColumn.cards.findIndex((c) => c.id === active.id);
        const overIndex = cardColumn.cards.findIndex((c) => c.id === over.id);

        if (activeIndex !== -1 && overIndex !== -1 && activeIndex !== overIndex) {
          moveCardWithinColumn(cardColumn.id, activeIndex, overIndex);
        }
      }
    }
  }, [columns, moveColumn, moveCardWithinColumn]);

  const handleCardClick = useCallback((card, columnId) => {
    setModalCard({ card, columnId });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalCard(null);
  }, []);

  // No active project
  if (!activeProject) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
          </svg>
        </div>
        <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-2">{t('board.noProject')}</h2>
        <p className="text-sm text-[var(--color-text-muted)] text-center max-w-xs">
          {t('board.noProjectDesc')}
        </p>
      </div>
    );
  }

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex-1 overflow-x-auto overflow-y-hidden p-6" id="board-container">
          <SortableContext items={columnIds} strategy={horizontalListSortingStrategy}>
            <div className="flex gap-5 items-start min-h-[calc(100vh-120px)]">
              {columns.map((column, index) => (
                <Column
                  key={column.id}
                  column={column}
                  columnIndex={index}
                  onCardClick={handleCardClick}
                />
              ))}

              {columns.length > 0 && <div className="w-1 shrink-0" />}

              {columns.length === 0 && (
                <div className="flex flex-col items-center justify-center w-[320px] min-h-[300px] rounded-2xl glass">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p className="text-sm text-[var(--color-text-muted)]">{t('board.noSteps')}</p>
                  <p className="text-xs text-white/20 mt-1">{t('board.noStepsDesc')}</p>
                </div>
              )}
            </div>
          </SortableContext>
        </div>

        <DragOverlay>
          {activeItem?.type === 'card' && (
            <div className="drag-overlay w-[290px]">
              <Card
                card={activeItem.card}
                columnId={activeItem.columnId}
                onClick={() => {}}
              />
            </div>
          )}
          {activeItem?.type === 'column' && (
            <div className="drag-overlay w-[320px] opacity-80">
              <Column
                column={activeItem.column}
                onCardClick={() => {}}
              />
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {modalCard && (
        <CardModal
          card={modalCard.card}
          columnId={modalCard.columnId}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}
