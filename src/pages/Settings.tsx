import { Moon, Sun, Monitor } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useThemeStore } from '@/hooks/use-theme'
import { cn } from '@/lib/utils'

const themes = [
  { value: 'light' as const, label: '라이트', icon: Sun },
  { value: 'dark' as const, label: '다크', icon: Moon },
  { value: 'system' as const, label: '시스템', icon: Monitor },
]

export default function Settings() {
  const { theme, setTheme } = useThemeStore()

  return (
    <div className="flex-1 p-3 sm:p-6 lg:p-10 max-w-3xl mx-auto w-full space-y-4 sm:space-y-6 lg:space-y-8">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold">설정</h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">앱 환경을 설정하세요</p>
      </div>

      <div className="bg-card rounded-2xl p-4 sm:p-6 shadow-sm border border-border space-y-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold">테마</h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">대시보드의 외관을 변경합니다</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {themes.map(({ value, label, icon: Icon }) => (
            <Button
              key={value}
              variant={theme === value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTheme(value)}
              className={cn('gap-2 text-xs sm:text-sm', theme === value && 'pointer-events-none')}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Button>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-2xl p-4 sm:p-6 shadow-sm border border-border space-y-3">
        <div>
          <h3 className="text-sm sm:text-base font-bold">API 키 설정</h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">환경 변수로 API 키를 관리합니다</p>
        </div>
        <div className="text-xs sm:text-sm text-muted-foreground space-y-2">
          <p>
            프로젝트 루트의{' '}
            <code className="rounded bg-muted px-1.5 py-0.5 text-[10px] sm:text-xs font-mono">.env</code>{' '}
            파일에 다음 키를 추가하세요:
          </p>
          <pre className="rounded-xl bg-muted p-3 sm:p-4 text-[10px] sm:text-xs font-mono overflow-x-auto">
{`DATA_PORTAL_KEY=공공데이터포털_API_키
OPENWEATHER_KEY=OpenWeather_API_키`}
          </pre>
        </div>
      </div>
    </div>
  )
}
