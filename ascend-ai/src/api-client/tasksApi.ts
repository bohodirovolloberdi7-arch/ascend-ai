// api-client — the ONLY place UI/AI code is allowed to reach data through.
// Today (Stage 1) this talks to Dexie directly, since there is no server yet.
// From Stage 17 (API Layer) the body of these functions swaps to
// `fetch('/api/tasks/...')` — callers in modules/ never change.
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type Task } from '@/core/db/db'

export function useTasksForDate(dateISO: string) {
  const dayPrefix = dateISO.slice(0, 10)
  return useLiveQuery(
    () => db.tasks.where('scheduledAt').startsWith(dayPrefix).toArray(),
    [dayPrefix]
  )
}

export async function markTaskStatus(id: number, status: Task['status']) {
  await db.tasks.update(id, { status, updatedAt: new Date().toISOString() })
}

export async function createTask(task: Omit<Task, 'id' | 'updatedAt'>) {
  return db.tasks.add({ ...task, updatedAt: new Date().toISOString() })
}
