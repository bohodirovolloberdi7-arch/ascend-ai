import { Outlet } from 'react-router-dom'
import BottomNav from '@/shared/components/BottomNav'
import AskAiFab from '@/shared/components/AskAiFab'

export default function Layout() {
  return (
    <>
      <Outlet />
      <AskAiFab />
      <BottomNav />
    </>
  )
}
