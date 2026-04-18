import { useMemo } from 'react';
import useBoardStore from '../store/useBoardStore';

// ===== Time formatting helpers =====
function formatDuration(ms) {
  if (!ms || ms <= 0) return '—';
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}g ${hours % 24}s`;
  if (hours > 0) return `${hours}s ${minutes % 60}dk`;
  if (minutes > 0) return `${minutes}dk`;
  return `${seconds}sn`;
}

function formatDate(timestamp) {
  if (!timestamp) return '—';
  const d = new Date(timestamp);
  const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  return `${d.getDate()} ${months[d.getMonth()]} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function formatDateShort(timestamp) {
  if (!timestamp) return '—';
  const d = new Date(timestamp);
  const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  return `${d.getDate()} ${months[d.getMonth()]}`;
}

export { formatDuration, formatDate, formatDateShort };

export default function Analytics({ onClose }) {
  const getAnalytics = useBoardStore((s) => s.getAnalytics);
  const activeProjectId = useBoardStore((s) => s.activeProjectId);
  const projects = useBoardStore((s) => s.projects);

  const stats = useMemo(() => getAnalytics(), [getAnalytics, activeProjectId, projects]);

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      id="analytics-backdrop"
    >
      <div
        className="glass w-full max-w-3xl rounded-2xl overflow-hidden animate-scale-in max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        id="analytics-panel"
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-start)]/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-[var(--color-accent-start)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Analiz Paneli</h2>
              <p className="text-xs text-[var(--color-text-muted)]">Proje ve görev istatistikleri</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
            id="close-analytics"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Global Stats Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard
              label="Toplam Görev"
              value={stats.globalTotal}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              }
              color="#667eea"
            />
            <StatCard
              label="Tamamlanan"
              value={stats.globalCompleted}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              }
              color="#10b981"
            />
            <StatCard
              label="Devam Eden"
              value={stats.globalInProgress}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
              color="#f59e0b"
            />
            <StatCard
              label="Genel İlerleme"
              value={`${stats.globalProgress}%`}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              }
              color="#764ba2"
            />
          </div>

          {/* Active Project Details */}
          {stats.activeProjectStats && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                <span>{stats.activeProjectStats.project.emoji}</span>
                {stats.activeProjectStats.project.title} — Detaylı Analiz
              </h3>

              {/* Time Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Ort. Tamamlanma Süresi</p>
                  <p className="text-lg font-bold text-[var(--color-text-primary)]">
                    {formatDuration(stats.activeProjectStats.avgDuration)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-1">En Hızlı Görev</p>
                  {stats.activeProjectStats.fastestTask ? (
                    <>
                      <p className="text-sm font-semibold text-[var(--color-success)] truncate">{stats.activeProjectStats.fastestTask.title}</p>
                      <p className="text-xs text-[var(--color-text-muted)]">{formatDuration(stats.activeProjectStats.fastestTask.duration)}</p>
                    </>
                  ) : (
                    <p className="text-sm text-[var(--color-text-muted)]">—</p>
                  )}
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-1">En Yavaş Görev</p>
                  {stats.activeProjectStats.slowestTask ? (
                    <>
                      <p className="text-sm font-semibold text-[var(--color-warning)] truncate">{stats.activeProjectStats.slowestTask.title}</p>
                      <p className="text-xs text-[var(--color-text-muted)]">{formatDuration(stats.activeProjectStats.slowestTask.duration)}</p>
                    </>
                  ) : (
                    <p className="text-sm text-[var(--color-text-muted)]">—</p>
                  )}
                </div>
              </div>

              {/* Recently Completed */}
              {stats.activeProjectStats.completedCards.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">
                    Son Tamamlanan Görevler
                  </h4>
                  <div className="space-y-2">
                    {stats.activeProjectStats.completedCards.slice(0, 5).map((card) => (
                      <div
                        key={card.id}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5"
                      >
                        <div className="w-2 h-2 rounded-full bg-[var(--color-success)] shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">{card.title}</p>
                          <div className="flex items-center gap-3 mt-0.5">
                            <span className="text-[10px] text-[var(--color-text-muted)]">
                              Bitiş: {formatDate(card.completedAt)}
                            </span>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xs font-semibold text-[var(--color-success)]">
                            {formatDuration(card.duration)}
                          </p>
                          {card.startedAt && (
                            <p className="text-[10px] text-[var(--color-text-muted)]">
                              Başlangıç: {formatDateShort(card.startedAt)}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* All Projects Overview */}
          {stats.projectStats.length > 1 && (
            <div>
              <h3 className="text-sm font-bold text-[var(--color-text-primary)] mb-3">Tüm Projeler</h3>
              <div className="space-y-2">
                {stats.projectStats.map((ps) => (
                  <div
                    key={ps.project.id}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
                      ps.project.id === activeProjectId
                        ? 'bg-[var(--color-accent-start)]/10 border-[var(--color-accent-start)]/20'
                        : 'bg-white/5 border-white/5'
                    }`}
                  >
                    <span className="text-lg shrink-0">{ps.project.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">{ps.project.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden max-w-[120px]">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${ps.progress}%`,
                              background: 'linear-gradient(90deg, var(--color-accent-start), var(--color-success))',
                            }}
                          />
                        </div>
                        <span className="text-[10px] text-[var(--color-text-muted)]">{ps.progress}%</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-[var(--color-text-muted)] shrink-0">
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-text-muted)]" />
                        {ps.todo}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-warning)]" />
                        {ps.inProgress}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
                        {ps.completed}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ===== Stat Card Component =====
function StatCard({ label, value, icon, color }) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${color}20`, color }}
        >
          {icon}
        </div>
      </div>
      <p className="text-xl font-bold text-[var(--color-text-primary)]">{value}</p>
      <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider mt-0.5">{label}</p>
    </div>
  );
}
