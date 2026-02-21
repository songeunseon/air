import { useState } from 'react'
import { AlertTriangle, X } from 'lucide-react'

interface AlertBannerProps {
  pm25: number
}

export function AlertBanner({ pm25 }: AlertBannerProps) {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed || pm25 <= 35) return null

  return (
    <div className="bg-card border-l-4 border-amber-400 rounded-xl shadow-lg p-3 sm:p-4 flex items-start gap-3 sm:gap-4 ring-1 ring-border">
      <div className="bg-amber-100 dark:bg-amber-900/30 p-2 rounded-full shrink-0">
        <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-amber-600" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-bold text-sm">대기질 경보</h4>
          <button
            className="text-muted-foreground hover:text-foreground shrink-0"
            onClick={() => setDismissed(true)}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          초미세먼지 농도가 <span className="font-bold text-foreground">{pm25} µg/m³</span>를 기록했습니다.
          외출 시 마스크 착용을 권장합니다.
        </p>
      </div>
    </div>
  )
}
