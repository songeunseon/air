import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAirStore } from '@/hooks/use-air-data'
import { CITIES } from '@/constants/cities'

function getStatus(pm25: number) {
  if (pm25 <= 15) return { label: '좋음', bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', bar: 'bg-emerald-400' }
  if (pm25 <= 35) return { label: '보통', bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-400', bar: 'bg-amber-400' }
  if (pm25 <= 75) return { label: '나쁨', bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400', bar: 'bg-orange-400' }
  return { label: '매우나쁨', bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', bar: 'bg-red-500' }
}

export default function Compare() {
  const navigate = useNavigate()
  const { series, loadCity, setCityId } = useAirStore()

  useEffect(() => {
    CITIES.forEach((c) => {
      if (!series[c.id]) loadCity(c.id)
    })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex-1 p-3 sm:p-6 lg:p-10 max-w-7xl mx-auto w-full space-y-4 sm:space-y-6 lg:space-y-8">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold">측정소 비교</h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          전국 주요 도시의 대기질을 한눈에 비교하세요
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
        {CITIES.map((city) => {
          const data = series[city.id] || []
          const avgPm25 = data.length
            ? Math.round(data.reduce((s, r) => s + r.pm25, 0) / data.length)
            : 0
          const avgPm10 = data.length
            ? Math.round(data.reduce((s, r) => s + r.pm10, 0) / data.length)
            : 0
          const status = getStatus(avgPm25)
          const ratio = Math.min(avgPm25 / 75, 1)

          return (
            <div key={city.id} className="bg-card rounded-2xl p-4 sm:p-6 shadow-sm border border-border group hover:border-primary/40 transition-colors">
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="font-semibold text-sm sm:text-base">{city.name}</span>
                </div>
                <span className={`${status.bg} ${status.text} text-[10px] font-bold px-2 py-0.5 rounded-full`}>
                  {status.label}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-3 sm:mb-4">
                <div>
                  <p className="text-muted-foreground text-[10px] sm:text-xs">PM2.5</p>
                  <p className="font-bold text-lg sm:text-2xl">{avgPm25 > 0 ? avgPm25 : '-'}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-[10px] sm:text-xs">PM10</p>
                  <p className="font-bold text-lg sm:text-2xl">{avgPm10 > 0 ? avgPm10 : '-'}</p>
                </div>
              </div>

              <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden mb-3 sm:mb-4">
                <div
                  className={`${status.bar} h-full rounded-full transition-all duration-700`}
                  style={{ width: `${Math.max(ratio * 100, 2)}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] sm:text-xs text-muted-foreground">
                <span>{city.lat.toFixed(2)}°N, {city.lon.toFixed(2)}°E</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 text-xs text-primary hover:text-primary"
                  onClick={() => {
                    setCityId(city.id)
                    navigate('/')
                  }}
                >
                  상세 <ArrowRight className="h-3 w-3 ml-1" />
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
