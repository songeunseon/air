import { Thermometer, Droplets, Wind } from 'lucide-react'
import type { WeatherInfo } from '@/api/airApi'

interface WeatherCardProps {
  weather: WeatherInfo | null
  cityName: string
}

export function WeatherCard({ weather, cityName }: WeatherCardProps) {
  return (
    <div className="bg-card rounded-2xl p-4 sm:p-6 shadow-sm border border-border">
      <h4 className="text-xs sm:text-sm font-semibold text-muted-foreground mb-3 sm:mb-4">
        현재 날씨 — {cityName}
      </h4>
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <div className="flex flex-col items-center gap-1.5">
          <div className="bg-orange-100 dark:bg-orange-900/20 p-2 rounded-xl">
            <Thermometer className="h-4 w-4 sm:h-5 sm:w-5 text-orange-500" />
          </div>
          <span className="text-base sm:text-xl font-bold">
            {weather?.temp != null ? `${weather.temp.toFixed(1)}°` : '-'}
          </span>
          <span className="text-[10px] sm:text-xs text-muted-foreground">온도</span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <div className="bg-blue-100 dark:bg-blue-900/20 p-2 rounded-xl">
            <Droplets className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500" />
          </div>
          <span className="text-base sm:text-xl font-bold">
            {weather?.humidity != null ? `${weather.humidity}%` : '-'}
          </span>
          <span className="text-[10px] sm:text-xs text-muted-foreground">습도</span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <div className="bg-emerald-100 dark:bg-emerald-900/20 p-2 rounded-xl">
            <Wind className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-500" />
          </div>
          <span className="text-base sm:text-xl font-bold">
            {weather?.wind != null ? `${weather.wind}` : '-'}
          </span>
          <span className="text-[10px] sm:text-xs text-muted-foreground">풍속 m/s</span>
        </div>
      </div>
    </div>
  )
}
