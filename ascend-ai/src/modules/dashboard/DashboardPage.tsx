import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { useTasksForDate } from '@/api-client'

function greetingKey(hour: number) {
  if (hour < 12) return 'dashboard.greetingMorning'
  if (hour < 18) return 'dashboard.greetingDay'
  return 'dashboard.greetingEvening'
}

export default function DashboardPage() {
  const { t, i18n } = useTranslation()
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const todayStr = now.toISOString().slice(0, 10)
  const tasks = useTasksForDate(todayStr)

  const done = tasks?.filter((t) => t.status === 'done').length ?? 0
  const total = tasks?.length ?? 0
  const progress = total ? Math.round((done / total) * 100) : 0
  const nextTask = tasks?.find((t) => t.status === 'pending')

  return (
    <div className="min-h-screen bg-surface-light px-4 pb-28 pt-6 dark:bg-surface-dark dark:text-white">
      <p className="font-body text-sm text-slate-400">
        {now.toLocaleDateString(i18n.language, { weekday: 'long', day: 'numeric', month: 'long' })}
      </p>
      <h1 className="mt-1 font-display text-3xl font-semibold">
        {t(greetingKey(now.getHours()))}
      </h1>

      <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm dark:bg-white/5">
        <div className="flex items-center justify-between">
          <span className="font-body text-sm text-slate-400">{t('dashboard.dayProgress')}</span>
          <span className="font-display text-xl font-semibold text-accent">{progress}%</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
          <div
            className="h-full rounded-full bg-accent transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {nextTask && (
        <div className="mt-4 rounded-2xl border border-accent/30 bg-accent/10 p-4">
          <p className="font-body text-xs uppercase tracking-wide text-accent">
            {t('dashboard.nextTask')}
          </p>
          <p className="mt-1 font-display text-lg">{nextTask.title}</p>
        </div>
      )}

      <h2 className="mt-6 font-display text-lg font-medium">{t('dashboard.todayTasks')}</h2>
      <ul className="mt-3 space-y-2">
        {(tasks ?? []).map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between rounded-xl bg-white p-3 shadow-sm dark:bg-white/5"
          >
            <span className={task.status === 'done' ? 'line-through text-slate-400' : ''}>
              {task.title}
            </span>
            <span className="font-body text-xs text-slate-400">
              {task.scheduledAt.slice(11, 16)}
            </span>
          </li>
        ))}
        {total === 0 && (
          <p className="font-body text-sm text-slate-400">Нет задач на сегодня — самое время добавить режим дня.</p>
        )}
      </ul>
    </div>
  )
}
