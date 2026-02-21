import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center p-6">
      <p className="text-7xl font-black text-muted-foreground/20">404</p>
      <p className="text-lg text-muted-foreground">페이지를 찾을 수 없습니다</p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold shadow-sm hover:bg-primary/90 transition-colors"
      >
        <Home className="h-4 w-4" />
        홈으로 돌아가기
      </Link>
    </div>
  )
}
