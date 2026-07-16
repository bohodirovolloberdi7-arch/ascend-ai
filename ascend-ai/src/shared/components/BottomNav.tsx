import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Home, CalendarClock, BookOpen, Sparkles, Grid2x2 } from 'lucide-react'

const items = [
  { to: '/', icon: Home, key: 'home' },
  { to: '/routine', icon: CalendarClock, key: 'routine' },
  { to: '/study', icon: BookOpen, key: 'study' },
  { to: '/assistant', icon: Sparkles, key: 'assistant' },
  { to: '/more', icon: Grid2x2, key: 'more' }
]

export default function BottomNav() {
  const { t } = useTranslation()
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex justify-around border-t border-black/5 bg-surface-light/90 py-2 backdrop-blur dark:border-white/5 dark:bg-surface-dark/90">
      {items.map(({ to, icon: Icon, key }) => (
        <NavLink
          key={key}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 px-3 py-1 text-xs font-body ${
              isActive ? 'text-accent' : 'text-slate-400'
            }`
          }
        >
          <Icon size={22} />
          {t(`nav.${key}`)}
        </NavLink>
      ))}
    </nav>
  )
}
