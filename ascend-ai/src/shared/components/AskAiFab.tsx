import { Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function AskAiFab() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  return (
    <button
      onClick={() => navigate('/assistant')}
      aria-label={t('common.askAi')}
      className="fixed bottom-20 right-4 z-50 flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-display text-sm font-medium text-ink shadow-lg shadow-accent/30 active:scale-95"
    >
      <Sparkles size={18} />
      {t('common.askAi')}
    </button>
  )
}
