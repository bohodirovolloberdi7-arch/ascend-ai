# Server

Заготовка под Этап 17 (API Layer) и связанные бэкенд-слои.
Пока не реализовано — папки существуют, чтобы контракт "клиент ходит только
через /api/*" соблюдался с первого модуля (см. src/api-client/).

- api/            — /api/tasks, /api/study, /api/ai, /api/routine, /api/finance
- ai-proxy/       — провайдер-агностичный вызов AI (Anthropic/OpenAI/Gemini/OpenRouter/Ollama), ключи не покидают сервер
- automation/     — движок автоматизаций (Этап 19)
- backup/         — резервные копии (Этап 20)
- sync-webhooks/  — синхронизация с Supabase
- push/           — Web Push уведомления
