// Dexie schema — local-first storage. Mirrors the Supabase (cloud) schema
// so sync/ can diff and push/pull rows by table name + updatedAt.
import Dexie, { type Table } from 'dexie'

export interface Task {
  id?: number
  userId: string
  title: string
  type: 'routine' | 'one-time'
  scheduledAt: string
  duration: number
  status: 'pending' | 'done' | 'skipped'
  streakId?: number
  sourceModule: string
  updatedAt: string
}

export interface RoutineSchedule {
  id?: number
  userId: string
  dayOfWeek: number // 0-6
  taskId: number
  startTime: string
  isRitual: 'morning' | 'evening' | null
}

export interface Streak {
  id?: number
  userId: string
  routineId: number
  currentCount: number
  bestCount: number
  lastCompletedAt: string
}

export interface Subject {
  id?: number
  userId: string
  name: string
  category: 'study' | 'english' | 'aviation'
}

export interface Topic {
  id?: number
  subjectId: number
  title: string
  notes: string
  masteryLevel: number
}

export interface Flashcard {
  id?: number
  topicId: number
  front: string
  back: string
  nextReviewAt: string
  interval: number
  easeFactor: number // SM-2 algorithm
}

export interface AiMemoryEntry {
  id?: number
  userId: string
  key: string
  value: string
  updatedAt: string
}

export interface AiChatMessage {
  id?: number
  userId: string
  role: 'user' | 'assistant'
  content: string
  contextSnapshot?: string
  createdAt: string
}

export interface HealthLog {
  id?: number
  userId: string
  date: string
  sleepHours?: number
  waterMl?: number
  weight?: number
  mood?: number
  workout?: string
}

export interface FinanceTransaction {
  id?: number
  userId: string
  type: 'income' | 'expense'
  amount: number
  category: string
  date: string
}

class AscendDB extends Dexie {
  tasks!: Table<Task>
  routineSchedule!: Table<RoutineSchedule>
  streaks!: Table<Streak>
  subjects!: Table<Subject>
  topics!: Table<Topic>
  flashcards!: Table<Flashcard>
  aiMemory!: Table<AiMemoryEntry>
  aiChatHistory!: Table<AiChatMessage>
  healthLogs!: Table<HealthLog>
  financeTransactions!: Table<FinanceTransaction>

  constructor() {
    super('ascend-ai')
    this.version(1).stores({
      tasks: '++id, userId, scheduledAt, status, sourceModule',
      routineSchedule: '++id, userId, dayOfWeek, taskId',
      streaks: '++id, userId, routineId',
      subjects: '++id, userId, category',
      topics: '++id, subjectId',
      flashcards: '++id, topicId, nextReviewAt',
      aiMemory: '++id, userId, key',
      aiChatHistory: '++id, userId, createdAt',
      healthLogs: '++id, userId, date',
      financeTransactions: '++id, userId, date, type'
    })
  }
}

export const db = new AscendDB()
