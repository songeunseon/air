import { Routes, Route } from 'react-router-dom'
import { Header } from '@/components/Header'
import { MobileBottomNav } from '@/components/MobileHeader'
import Dashboard from '@/pages/Dashboard'
import Compare from '@/pages/Compare'
import Settings from '@/pages/Settings'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <div className="flex flex-col h-dvh bg-background">
      <Header />
      <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <MobileBottomNav />
    </div>
  )
}
