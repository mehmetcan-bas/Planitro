import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import useBoardStore from '../store/useBoardStore';

const PROJECT_EMOJIS = ['🚀', '📱', '💻', '🎨', '📊', '🔧', '🌐', '📝', '🎯', '⚡', '🧪', '📦', '🛒', '🏗️', '🎮', '🤖'];

export default function Sidebar() {
  const { t } = useTranslation();
  const projects = useBoardStore((s) => s.projects);
  const activeProjectId = useBoardStore((s) => s.activeProjectId);
  const sidebarOpen = useBoardStore((s) => s.sidebarOpen);
  const toggleSidebar = useBoardStore((s) => s.toggleSidebar);
  const setActiveProject = useBoardStore((s) => s.setActiveProject);
  const addProject = useBoardStore((s) => s.addProject);
  const deleteProject = useBoardStore((s) => s.deleteProject);
  const editProject = useBoardStore((s) => s.editProject);

  const [showNewProject, setShowNewProject] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('📁');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const inputRef = useRef(null);

  useEffect(() => {
    if (showNewProject && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showNewProject]);

  const handleAddProject = () => {
    if (newTitle.trim()) {
      addProject(newTitle.trim(), selectedEmoji);
      setNewTitle('');
      setSelectedEmoji('📁');
      setShowNewProject(false);
      setShowEmojiPicker(false);
    }
  };

  const handleEditSave = (projectId) => {
    if (editTitle.trim()) {
      editProject(projectId, { title: editTitle.trim() });
    }
    setEditingId(null);
  };

  const getProjectCardCount = (project) => {
    return project.columns.reduce((sum, col) => sum + col.cards.length, 0);
  };

  const getProjectProgress = (project) => {
    let total = 0, completed = 0;
    project.columns.forEach((col) => {
      col.cards.forEach((card) => {
        total++;
        if (card.completed) completed++;
      });
    });
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  return (
    <>
      {/* Sidebar Panel */}
      <aside
        className={`
          sidebar-panel fixed left-0 top-0 bottom-0 z-[60]
          flex flex-col glass
          transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'w-[280px]' : 'w-[60px]'}
        `}
        id="sidebar"
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-white/5">
          {sidebarOpen && (
            <div className="flex items-center gap-2 animate-fade-in">
              <svg className="w-5 h-5 text-[var(--color-accent-start)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
              <span className="text-sm font-bold text-[var(--color-text-primary)]">{t('sidebar.projects')}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/10 text-[var(--color-text-muted)]">
                {projects.length}
              </span>
            </div>
          )}
          <button
            onClick={toggleSidebar}
            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors shrink-0"
            id="sidebar-toggle"
          >
            {sidebarOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              </svg>
            )}
          </button>
        </div>

        {/* Project List */}
        <div className="flex-1 overflow-y-auto py-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`
                group mx-2 mb-1 rounded-xl transition-all duration-200 cursor-pointer
                ${activeProjectId === project.id
                  ? 'bg-[var(--color-accent-start)]/15 border border-[var(--color-accent-start)]/30'
                  : 'hover:bg-white/5 border border-transparent'
                }
              `}
              onClick={() => setActiveProject(project.id)}
              id={`project-${project.id}`}
            >
              <div className="flex items-center gap-3 px-3 py-2.5">
                <span className="text-lg shrink-0" title={project.title}>
                  {project.emoji}
                </span>

                {sidebarOpen && (
                  <div className="flex-1 min-w-0 animate-fade-in">
                    {editingId === project.id ? (
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onBlur={() => handleEditSave(project.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleEditSave(project.id);
                          if (e.key === 'Escape') setEditingId(null);
                        }}
                        autoFocus
                        className="w-full bg-transparent border-b border-[var(--color-accent-start)] text-sm font-medium text-white focus:outline-none"
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      <>
                        <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">
                          {project.title}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] text-[var(--color-text-muted)]">
                            {t('sidebar.tasks', { count: getProjectCardCount(project) })}
                          </span>
                          <div className="flex-1 h-1 rounded-full bg-white/5 max-w-[60px]">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{
                                width: `${getProjectProgress(project)}%`,
                                background: 'linear-gradient(90deg, var(--color-accent-start), var(--color-success))',
                              }}
                            />
                          </div>
                          <span className="text-[10px] text-[var(--color-text-muted)]">
                            {getProjectProgress(project)}%
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Actions */}
                {sidebarOpen && activeProjectId === project.id && editingId !== project.id && (
                  <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingId(project.id);
                        setEditTitle(project.title);
                      }}
                      className="w-6 h-6 rounded-md hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors"
                      title={t('sidebar.edit')}
                    >
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    {deleteConfirmId === project.id ? (
                      <div className="flex items-center gap-0.5 animate-scale-in" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => { deleteProject(project.id); setDeleteConfirmId(null); }}
                          className="w-6 h-6 rounded-md bg-[var(--color-danger)]/20 flex items-center justify-center text-[var(--color-danger)]"
                        >
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(null)}
                          className="w-6 h-6 rounded-md hover:bg-white/10 flex items-center justify-center text-white/40"
                        >
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={(e) => { e.stopPropagation(); setDeleteConfirmId(project.id); }}
                        className="w-6 h-6 rounded-md hover:bg-[var(--color-danger)]/10 flex items-center justify-center text-white/40 hover:text-[var(--color-danger)] transition-colors"
                        title={t('sidebar.delete')}
                      >
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* New Project Button / Form */}
        <div className="p-3 border-t border-white/5">
          {showNewProject && sidebarOpen ? (
            <div className="space-y-2 animate-scale-in">
              {/* Emoji Picker */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl hover:bg-white/10 transition-colors shrink-0"
                >
                  {selectedEmoji}
                </button>
                <input
                  ref={inputRef}
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddProject();
                    if (e.key === 'Escape') { setShowNewProject(false); setNewTitle(''); }
                  }}
                  placeholder={t('sidebar.projectPlaceholder')}
                  className="flex-1 px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[var(--color-accent-start)] transition-colors"
                  id="new-project-input"
                />
              </div>

              {showEmojiPicker && (
                <div className="grid grid-cols-8 gap-1 p-2 rounded-xl bg-white/5 border border-white/10 animate-scale-in">
                  {PROJECT_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => { setSelectedEmoji(emoji); setShowEmojiPicker(false); }}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm hover:bg-white/10 transition-colors ${selectedEmoji === emoji ? 'bg-[var(--color-accent-start)]/20 ring-1 ring-[var(--color-accent-start)]' : ''}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={handleAddProject}
                  className="flex-1 px-3 py-2 rounded-xl gradient-btn text-white text-xs font-medium"
                  id="confirm-add-project"
                >
                  <span>{t('sidebar.create')}</span>
                </button>
                <button
                  onClick={() => { setShowNewProject(false); setNewTitle(''); setShowEmojiPicker(false); }}
                  className="px-3 py-2 rounded-xl hover:bg-white/10 text-white/60 text-xs transition-colors"
                >
                  {t('sidebar.cancel')}
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => sidebarOpen ? setShowNewProject(true) : toggleSidebar()}
              className={`
                w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl
                bg-white/5 hover:bg-white/10 text-[var(--color-text-primary)]
                text-xs font-semibold transition-all border-2 border-dashed border-[var(--color-text-muted)]/40 hover:border-[var(--color-text-primary)]/60
              `}
              id="add-project-btn"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              {sidebarOpen && <span>{t('sidebar.newProject')}</span>}
            </button>
          )}
        </div>
      </aside>

      {/* Overlay for mobile when sidebar is open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-[55] lg:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
}
