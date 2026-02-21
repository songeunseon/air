interface PollutantCardProps {
  label: string
  value: number | null
  unit: string
  max: number
}

function getStatus(ratio: number) {
  if (ratio <= 0.3) return { label: '좋음', bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', bar: 'bg-emerald-400' }
  if (ratio <= 0.6) return { label: '보통', bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-400', bar: 'bg-amber-400' }
  if (ratio <= 0.85) return { label: '나쁨', bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400', bar: 'bg-orange-400' }
  return { label: '매우나쁨', bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', bar: 'bg-red-500' }
}

function formatValue(value: number | null, max: number): string {
  if (value == null) return '-'
  // ppm 단위 (O3, NO2)는 소수점 3자리, µg/m³ 단위는 소수점 없이 표시
  if (max < 1) return value.toFixed(3)
  return Math.round(value).toString()
}

export function PollutantCard({ label, value, unit, max }: PollutantCardProps) {
  const safeValue = value ?? 0
  const ratio = Math.min(safeValue / max, 1)
  const status = getStatus(ratio)

  return (
    <div className="bg-card p-4 sm:p-6 rounded-2xl shadow-sm border border-border flex flex-col">
      <div className="flex justify-between items-start mb-3 sm:mb-4">
        <span className="text-muted-foreground font-semibold text-xs sm:text-sm">{label}</span>
        <span className={`${status.bg} ${status.text} text-[10px] font-bold px-2 py-0.5 rounded-full uppercase`}>
          {status.label}
        </span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl sm:text-3xl font-bold">{formatValue(value, max)}</span>
        <span className="text-muted-foreground text-xs sm:text-sm font-medium">{unit}</span>
      </div>
      <div className="mt-3 sm:mt-4 w-full bg-muted h-1.5 rounded-full overflow-hidden">
        <div
          className={`${status.bar} h-full rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${Math.max(ratio * 100, 2)}%` }}
        />
      </div>
    </div>
  )
}
