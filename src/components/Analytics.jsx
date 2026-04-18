import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import useBoardStore from '../store/useBoardStore';
import i18n from '../i18n';

export const formatDuration = (ms) => {
  if (!ms) return `0${i18n.t('analytics.timeFormat.s')}`;
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  const parts = [];
  if (days > 0) parts.push(`${days}${i18n.t('analytics.timeFormat.d')}`);
  if (hours % 24 > 0) parts.push(`${hours % 24}${i18n.t('analytics.timeFormat.h')}`);
  if (minutes % 60 > 0) parts.push(`${minutes % 60}${i18n.t('analytics.timeFormat.m')}`);
  if (parts.length === 0 || seconds % 60 > 0) parts.push(`${seconds % 60}${i18n.t('analytics.timeFormat.s')}`);

  return parts.slice(0, 2).join(' ');
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const months = i18n.t('analytics.months', { returnObjects: true });
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
};

export const formatDateShort = (dateString) => {
  const date = new Date(dateString);
  const months = i18n.t('analytics.months', { returnObjects: true });
  return `${date.getDate()} ${months[date.getMonth()]}`;
};

export default function Analytics({ onClose }) {
  const { t } = useTranslation();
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
            <div className="w-10 h-10 rounded-xl gradient-btn flex items-center justify-center shrink-0 shadow-lg shadow-purple-500/20">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{t('analytics.title')}</h2>
              <p className="text-xs text-[var(--color-text-muted)]">{t('analytics.desc')}</p>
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
              label={t('analytics.totalTasks')}
              value={stats.globalTotal}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              }
              color="#667eea"
            />
            <StatCard
              label={t('analytics.completed')}
              value={stats.globalCompleted}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              }
              color="#10b981"
            />
            <StatCard
              label={t('analytics.inProgress')}
              value={stats.globalInProgress}
              icon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
              color="#f59e0b"
            />
            <StatCard
              label={t('analytics.progress')}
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
          {activeProjectId && stats.activeProjectStats && (
            <div className="mb-8">
              <h3 className="text-sm font-bold text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
                {stats.activeProjectStats.emoji} {stats.activeProjectStats.title} — {t('analytics.detailAnalysis')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider font-semibold mb-1">{t('analytics.avgTime')}</div>
                  <div className="text-lg font-bold text-white">{formatDuration(stats.activeProjectStats.averageCompletionTime)}</div>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider font-semibold mb-1">{t('analytics.fastest')}</div>
                  <div className="text-sm font-bold text-[var(--color-success)] truncate" title={stats.activeProjectStats.fastestTask?.title || '-'}>
                    {stats.activeProjectStats.fastestTask?.title || '-'}
                  </div>
                  {stats.activeProjectStats.fastestTask && (
                    <div className="text-xs text-[var(--color-text-muted)] mt-1">{formatDuration(stats.activeProjectStats.fastestTask.duration)}</div>
                  )}
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider font-semibold mb-1">{t('analytics.slowest')}</div>
                  <div className="text-sm font-bold text-[var(--color-warning)] truncate" title={stats.activeProjectStats.slowestTask?.title || '-'}>
                    {stats.activeProjectStats.slowestTask?.title || '-'}
                  </div>
                  {stats.activeProjectStats.slowestTask && (
                    <div className="text-xs text-[var(--color-text-muted)] mt-1">{formatDuration(stats.activeProjectStats.slowestTask.duration)}</div>
                  )}
                </div>
              </div>

              {/* Recently Completed */}
              {stats.activeProjectStats.completedTasks.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">{t('analytics.recentlyCompleted')}</h4>
                  <div className="space-y-2">
                    {stats.activeProjectStats.completedTasks.slice(0, 5).map(task => (
                      <div key={task.id} className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div className="w-2 h-2 rounded-full bg-[var(--color-success)] shrink-0" />
                          <div className="truncate">
                            <p className="text-sm font-medium text-white truncate">{task.title}</p>
                            <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">
                              {t('analytics.endPrefix')} {formatDate(task.completedAt)}
                            </p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-xs font-bold text-[var(--color-success)]">{formatDuration(task.duration)}</div>
                          <div className="text-[9px] text-white/40 mt-0.5">{t('analytics.startPrefix')} {formatDateShort(task.startedAt)}</div>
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
              <h3 className="text-sm font-bold text-[var(--color-text-primary)] mb-3">{t('analytics.allProjects')}</h3>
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
