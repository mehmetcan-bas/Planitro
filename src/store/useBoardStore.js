import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import i18n from '../i18n';

// ===== Helper: Create default columns for a new project =====
const createDefaultColumns = () => [
  { id: uuidv4(), title: i18n.t('column.todo'), type: 'todo', cards: [] },
  { id: uuidv4(), title: i18n.t('column.inProgress'), type: 'in-progress', cards: [] },
  { id: uuidv4(), title: i18n.t('column.done'), type: 'done', cards: [] },
];

// ===== Helper: Create a card =====
const createCard = (data) => ({
  id: uuidv4(),
  title: data.title,
  description: data.description || '',
  completed: false,
  algorithm: data.algorithm || '',
  status: 'todo',
  createdAt: Date.now(),
  startedAt: null,
  completedAt: null,
  timeLog: [],
});

// ===== Default project with sample data =====
const createDefaultProject = () => {
  const cols = createDefaultColumns();
  cols[0].cards = [
    {
      ...createCard({ title: i18n.t('store.sampleCard1Title'), description: i18n.t('store.sampleCard1Desc') }),
    },
    {
      ...createCard({
        title: i18n.t('store.sampleCard2Title'),
        description: i18n.t('store.sampleCard2Desc'),
        algorithm: i18n.t('store.sampleCard2Algo'),
      }),
    },
  ];
  cols[1].cards = [
    {
      ...createCard({ title: i18n.t('store.sampleCard3Title'), description: i18n.t('store.sampleCard3Desc') }),
      status: 'in-progress',
      startedAt: Date.now() - 3600000,
      timeLog: [{ action: 'started', timestamp: Date.now() - 3600000 }],
    },
  ];
  cols[2].cards = [
    {
      ...createCard({ title: i18n.t('store.sampleCard4Title'), description: i18n.t('store.sampleCard4Desc') }),
      status: 'done',
      completed: true,
      startedAt: Date.now() - 86400000,
      completedAt: Date.now() - 7200000,
      timeLog: [
        { action: 'started', timestamp: Date.now() - 86400000 },
        { action: 'completed', timestamp: Date.now() - 7200000 },
      ],
    },
  ];
  return {
    id: uuidv4(),
    title: i18n.t('store.sampleProject'),
    emoji: '🚀',
    createdAt: Date.now(),
    columns: cols,
  };
};

// ===== Helper: Get active project's columns from state =====
const getActiveProject = (state) => {
  return state.projects.find((p) => p.id === state.activeProjectId) || null;
};

const useBoardStore = create(
  persist(
    (set, get) => ({
      projects: [createDefaultProject()],
      activeProjectId: null, // Will be set on first load
      sidebarOpen: true,
      analyticsOpen: false,
      theme: 'dark',

      // Initialize activeProjectId if not set
      initActiveProject: () => {
        const state = get();
        if (!state.activeProjectId && state.projects.length > 0) {
          set({ activeProjectId: state.projects[0].id });
        }
      },

      // ===== Theme =====
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

      // ===== Sidebar =====
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),

      // ===== Analytics =====
      toggleAnalytics: () => set((s) => ({ analyticsOpen: !s.analyticsOpen })),
      setAnalyticsOpen: (open) => set({ analyticsOpen: open }),

      // ===== Project Actions =====
      addProject: (title, emoji = '📁') =>
        set((state) => {
          const newProject = {
            id: uuidv4(),
            title,
            emoji,
            createdAt: Date.now(),
            columns: createDefaultColumns(),
          };
          return {
            projects: [...state.projects, newProject],
            activeProjectId: newProject.id,
          };
        }),

      deleteProject: (projectId) =>
        set((state) => {
          const filtered = state.projects.filter((p) => p.id !== projectId);
          const newActiveId =
            state.activeProjectId === projectId
              ? filtered.length > 0
                ? filtered[0].id
                : null
              : state.activeProjectId;
          return { projects: filtered, activeProjectId: newActiveId };
        }),

      editProject: (projectId, updates) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId ? { ...p, ...updates } : p
          ),
        })),

      setActiveProject: (projectId) => set({ activeProjectId: projectId }),

      // ===== Active project columns (convenience getter) =====
      get columns() {
        const state = get();
        const project = getActiveProject(state);
        return project ? project.columns : [];
      },

      // ===== Column Actions (work on active project) =====
      addColumn: (title, type = 'custom') =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === state.activeProjectId
              ? { ...p, columns: [...p.columns, { id: uuidv4(), title, type, cards: [] }] }
              : p
          ),
        })),

      deleteColumn: (columnId) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === state.activeProjectId
              ? { ...p, columns: p.columns.filter((col) => col.id !== columnId) }
              : p
          ),
        })),

      editColumnTitle: (columnId, title) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === state.activeProjectId
              ? {
                  ...p,
                  columns: p.columns.map((col) =>
                    col.id === columnId ? { ...col, title } : col
                  ),
                }
              : p
          ),
        })),

      // ===== Card Actions =====
      addCard: (columnId, cardData) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === state.activeProjectId
              ? {
                  ...p,
                  columns: p.columns.map((col) =>
                    col.id === columnId
                      ? { ...col, cards: [...col.cards, createCard(cardData)] }
                      : col
                  ),
                }
              : p
          ),
        })),

      editCard: (columnId, cardId, updates) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === state.activeProjectId
              ? {
                  ...p,
                  columns: p.columns.map((col) =>
                    col.id === columnId
                      ? {
                          ...col,
                          cards: col.cards.map((card) =>
                            card.id === cardId ? { ...card, ...updates } : card
                          ),
                        }
                      : col
                  ),
                }
              : p
          ),
        })),

      deleteCard: (columnId, cardId) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === state.activeProjectId
              ? {
                  ...p,
                  columns: p.columns.map((col) =>
                    col.id === columnId
                      ? { ...col, cards: col.cards.filter((c) => c.id !== cardId) }
                      : col
                  ),
                }
              : p
          ),
        })),

      toggleCardComplete: (columnId, cardId) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === state.activeProjectId
              ? {
                  ...p,
                  columns: p.columns.map((col) =>
                    col.id === columnId
                      ? {
                          ...col,
                          cards: col.cards.map((card) =>
                            card.id === cardId
                              ? { ...card, completed: !card.completed }
                              : card
                          ),
                        }
                      : col
                  ),
                }
              : p
          ),
        })),

      // ===== Status-Based Auto Move =====
      startCard: (fromColumnId, cardId) => {
        const state = get();
        const project = getActiveProject(state);
        if (!project) return;

        const now = Date.now();
        const targetCol = project.columns.find((col) => col.type === 'in-progress');
        if (!targetCol) {
          // No in-progress column, just update status
          set((s) => ({
            projects: s.projects.map((p) =>
              p.id === s.activeProjectId
                ? {
                    ...p,
                    columns: p.columns.map((col) =>
                      col.id === fromColumnId
                        ? {
                            ...col,
                            cards: col.cards.map((card) =>
                              card.id === cardId
                                ? {
                                    ...card,
                                    status: 'in-progress',
                                    startedAt: card.startedAt || now,
                                    timeLog: [...card.timeLog, { action: 'started', timestamp: now }],
                                  }
                                : card
                            ),
                          }
                        : col
                    ),
                  }
                : p
            ),
          }));
          return;
        }

        // Move card from source to target column
        set((s) => ({
          projects: s.projects.map((p) => {
            if (p.id !== s.activeProjectId) return p;
            let movedCard = null;
            const newColumns = p.columns.map((col) => {
              if (col.id === fromColumnId) {
                const cardToMove = col.cards.find((c) => c.id === cardId);
                if (cardToMove) {
                  movedCard = {
                    ...cardToMove,
                    status: 'in-progress',
                    completed: false,
                    startedAt: cardToMove.startedAt || now,
                    timeLog: [...cardToMove.timeLog, { action: 'started', timestamp: now }],
                  };
                }
                return { ...col, cards: col.cards.filter((c) => c.id !== cardId) };
              }
              return col;
            });
            if (movedCard) {
              return {
                ...p,
                columns: newColumns.map((col) =>
                  col.id === targetCol.id
                    ? { ...col, cards: [...col.cards, movedCard] }
                    : col
                ),
              };
            }
            return { ...p, columns: newColumns };
          }),
        }));
      },

      completeCard: (fromColumnId, cardId) => {
        const state = get();
        const project = getActiveProject(state);
        if (!project) return;

        const now = Date.now();
        const targetCol = project.columns.find((col) => col.type === 'done');
        if (!targetCol) {
          set((s) => ({
            projects: s.projects.map((p) =>
              p.id === s.activeProjectId
                ? {
                    ...p,
                    columns: p.columns.map((col) =>
                      col.id === fromColumnId
                        ? {
                            ...col,
                            cards: col.cards.map((card) =>
                              card.id === cardId
                                ? {
                                    ...card,
                                    status: 'done',
                                    completed: true,
                                    completedAt: now,
                                    timeLog: [...card.timeLog, { action: 'completed', timestamp: now }],
                                  }
                                : card
                            ),
                          }
                        : col
                    ),
                  }
                : p
            ),
          }));
          return;
        }

        set((s) => ({
          projects: s.projects.map((p) => {
            if (p.id !== s.activeProjectId) return p;
            let movedCard = null;
            const newColumns = p.columns.map((col) => {
              if (col.id === fromColumnId) {
                const cardToMove = col.cards.find((c) => c.id === cardId);
                if (cardToMove) {
                  movedCard = {
                    ...cardToMove,
                    status: 'done',
                    completed: true,
                    completedAt: now,
                    timeLog: [...cardToMove.timeLog, { action: 'completed', timestamp: now }],
                  };
                }
                return { ...col, cards: col.cards.filter((c) => c.id !== cardId) };
              }
              return col;
            });
            if (movedCard) {
              return {
                ...p,
                columns: newColumns.map((col) =>
                  col.id === targetCol.id
                    ? { ...col, cards: [...col.cards, movedCard] }
                    : col
                ),
              };
            }
            return { ...p, columns: newColumns };
          }),
        }));
      },

      reopenCard: (fromColumnId, cardId) => {
        const state = get();
        const project = getActiveProject(state);
        if (!project) return;

        const now = Date.now();
        const targetCol = project.columns.find((col) => col.type === 'todo');

        if (!targetCol) {
          set((s) => ({
            projects: s.projects.map((p) =>
              p.id === s.activeProjectId
                ? {
                    ...p,
                    columns: p.columns.map((col) =>
                      col.id === fromColumnId
                        ? {
                            ...col,
                            cards: col.cards.map((card) =>
                              card.id === cardId
                                ? {
                                    ...card,
                                    status: 'todo',
                                    completed: false,
                                    timeLog: [...card.timeLog, { action: 'reopened', timestamp: now }],
                                  }
                                : card
                            ),
                          }
                        : col
                    ),
                  }
                : p
            ),
          }));
          return;
        }

        set((s) => ({
          projects: s.projects.map((p) => {
            if (p.id !== s.activeProjectId) return p;
            let movedCard = null;
            const newColumns = p.columns.map((col) => {
              if (col.id === fromColumnId) {
                const cardToMove = col.cards.find((c) => c.id === cardId);
                if (cardToMove) {
                  movedCard = {
                    ...cardToMove,
                    status: 'todo',
                    completed: false,
                    timeLog: [...cardToMove.timeLog, { action: 'reopened', timestamp: now }],
                  };
                }
                return { ...col, cards: col.cards.filter((c) => c.id !== cardId) };
              }
              return col;
            });
            if (movedCard) {
              return {
                ...p,
                columns: newColumns.map((col) =>
                  col.id === targetCol.id
                    ? { ...col, cards: [...col.cards, movedCard] }
                    : col
                ),
              };
            }
            return { ...p, columns: newColumns };
          }),
        }));
      },

      // ===== Drag & Drop =====
      moveCardWithinColumn: (columnId, activeIndex, overIndex) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === state.activeProjectId
              ? {
                  ...p,
                  columns: p.columns.map((col) => {
                    if (col.id !== columnId) return col;
                    const newCards = [...col.cards];
                    const [movedCard] = newCards.splice(activeIndex, 1);
                    newCards.splice(overIndex, 0, movedCard);
                    return { ...col, cards: newCards };
                  }),
                }
              : p
          ),
        })),

      moveCardBetweenColumns: (fromColumnId, toColumnId, activeIndex, overIndex) =>
        set((state) => ({
          projects: state.projects.map((p) => {
            if (p.id !== state.activeProjectId) return p;
            const newColumns = p.columns.map((col) => ({
              ...col,
              cards: [...col.cards],
            }));
            const fromCol = newColumns.find((col) => col.id === fromColumnId);
            const toCol = newColumns.find((col) => col.id === toColumnId);
            if (!fromCol || !toCol) return p;
            const [movedCard] = fromCol.cards.splice(activeIndex, 1);
            toCol.cards.splice(overIndex, 0, movedCard);
            return { ...p, columns: newColumns };
          }),
        })),

      moveColumn: (activeIndex, overIndex) =>
        set((state) => ({
          projects: state.projects.map((p) => {
            if (p.id !== state.activeProjectId) return p;
            const newColumns = [...p.columns];
            const [movedColumn] = newColumns.splice(activeIndex, 1);
            newColumns.splice(overIndex, 0, movedColumn);
            return { ...p, columns: newColumns };
          }),
        })),

      // ===== Helpers =====
      findCardById: (cardId) => {
        const state = get();
        const project = getActiveProject(state);
        if (!project) return null;
        for (const col of project.columns) {
          const card = col.cards.find((c) => c.id === cardId);
          if (card) return { card, columnId: col.id };
        }
        return null;
      },

      findColumnByCardId: (cardId) => {
        const state = get();
        const project = getActiveProject(state);
        if (!project) return null;
        for (const col of project.columns) {
          if (col.cards.some((c) => c.id === cardId)) return col;
        }
        return null;
      },

      getActiveColumns: () => {
        const state = get();
        const project = getActiveProject(state);
        return project ? project.columns : [];
      },

      getActiveProjectData: () => {
        const state = get();
        return getActiveProject(state);
      },

      getStats: () => {
        const state = get();
        const project = getActiveProject(state);
        if (!project) return { total: 0, completed: 0 };
        let total = 0;
        let completed = 0;
        project.columns.forEach((col) => {
          col.cards.forEach((card) => {
            total++;
            if (card.completed) completed++;
          });
        });
        return { total, completed };
      },

      // ===== Analytics =====
      getAnalytics: () => {
        const state = get();
        const allProjects = state.projects;
        const activeProject = getActiveProject(state);

        const projectStats = allProjects.map((project) => {
          let total = 0, completed = 0, inProgress = 0, todo = 0;
          const completedCards = [];
          const allCards = [];

          project.columns.forEach((col) => {
            col.cards.forEach((card) => {
              total++;
              allCards.push(card);
              if (card.status === 'done' || card.completed) {
                completed++;
                if (card.startedAt && card.completedAt) {
                  completedCards.push({
                    ...card,
                    duration: card.completedAt - card.startedAt,
                  });
                }
              } else if (card.status === 'in-progress') {
                inProgress++;
              } else {
                todo++;
              }
            });
          });

          const avgDuration = completedCards.length > 0
            ? completedCards.reduce((sum, c) => sum + c.duration, 0) / completedCards.length
            : 0;

          const fastestTask = completedCards.length > 0
            ? completedCards.reduce((min, c) => (c.duration < min.duration ? c : min), completedCards[0])
            : null;

          const slowestTask = completedCards.length > 0
            ? completedCards.reduce((max, c) => (c.duration > max.duration ? c : max), completedCards[0])
            : null;

          return {
            project,
            total,
            completed,
            inProgress,
            todo,
            completedCards: completedCards.sort((a, b) => b.completedAt - a.completedAt),
            avgDuration,
            fastestTask,
            slowestTask,
            progress: total > 0 ? Math.round((completed / total) * 100) : 0,
          };
        });

        const activeProjectStats = activeProject
          ? projectStats.find((ps) => ps.project.id === activeProject.id) || null
          : null;

        const globalTotal = projectStats.reduce((sum, ps) => sum + ps.total, 0);
        const globalCompleted = projectStats.reduce((sum, ps) => sum + ps.completed, 0);
        const globalInProgress = projectStats.reduce((sum, ps) => sum + ps.inProgress, 0);

        return {
          projectStats,
          activeProjectStats,
          globalTotal,
          globalCompleted,
          globalInProgress,
          globalProgress: globalTotal > 0 ? Math.round((globalCompleted / globalTotal) * 100) : 0,
        };
      },
    }),
    {
      name: 'kanban-board-storage-v2',
      onRehydrate: () => {
        // After rehydration, ensure activeProjectId is set
        return (state) => {
          if (state && (!state.activeProjectId || !state.projects.find(p => p.id === state.activeProjectId))) {
            if (state.projects.length > 0) {
              state.activeProjectId = state.projects[0].id;
            }
          }
        };
      },
    }
  )
);

export default useBoardStore;
