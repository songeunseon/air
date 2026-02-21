interface AqiGaugeProps {
  pm25: number
  pm10: number
}

function getAqi(pm25: number, pm10: number) {
  const score = Math.max(pm25, pm10)
  if (score <= 15) return { value: Math.round(score * 2), label: '좋음', color: '#13ec13' }
  if (score <= 35) return { value: Math.round(30 + (score - 15) * 1.5), label: '보통', color: '#f59e0b' }
  if (score <= 75) return { value: Math.round(60 + (score - 35) * 0.75), label: '나쁨', color: '#ef4444' }
  return { value: Math.min(Math.round(90 + (score - 75) * 0.1), 100), label: '매우나쁨', color: '#991b1b' }
}

export function AqiGauge({ pm25, pm10 }: AqiGaugeProps) {
  const aqi = getAqi(pm25, pm10)
  const circumference = 2 * Math.PI * 110
  const offset = circumference - (aqi.value / 100) * circumference

  return (
    <div className="bg-card rounded-3xl p-6 sm:p-8 shadow-sm border border-border flex flex-col items-center justify-center text-center">
      <h3 className="text-sm sm:text-lg font-semibold text-muted-foreground mb-4 sm:mb-8 tracking-tight">
        통합대기환경지수
      </h3>

      <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 256 256">
          <circle
            cx="128" cy="128" r="110"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="20"
            className="text-muted"
          />
          <circle
            cx="128" cy="128" r="110"
            fill="transparent"
            stroke={aqi.color}
            strokeWidth="20"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-5xl sm:text-7xl font-black leading-none">{aqi.value}</span>
          <span className="text-lg sm:text-xl font-bold mt-1 sm:mt-2" style={{ color: aqi.color }}>
            {aqi.label}
          </span>
        </div>
      </div>

      <div className="mt-6 sm:mt-8 grid grid-cols-2 w-full gap-3 sm:gap-4">
        <div className="bg-muted p-3 sm:p-4 rounded-2xl border border-border">
          <p className="text-[10px] sm:text-xs font-medium text-muted-foreground">PM2.5</p>
          <p className="text-base sm:text-lg font-bold">{pm25 > 0 ? `${pm25} µg/m³` : '-'}</p>
        </div>
        <div className="bg-muted p-3 sm:p-4 rounded-2xl border border-border">
          <p className="text-[10px] sm:text-xs font-medium text-muted-foreground">PM10</p>
          <p className="text-base sm:text-lg font-bold">{pm10 > 0 ? `${pm10} µg/m³` : '-'}</p>
        </div>
      </div>
    </div>
  )
}
