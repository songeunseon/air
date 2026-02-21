import { useEffect } from 'react'
import { RefreshCw, Wind } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'
import { AqiGauge } from '@/components/AqiGauge'
import { PollutantCard } from '@/components/PollutantCard'
import { WeatherCard } from '@/components/WeatherCard'
import { AirCharts } from '@/components/AirCharts'
import { AlertBanner } from '@/components/AlertBanner'
import { useAirStore, useCityData } from '@/hooks/use-air-data'
import { CITIES } from '@/constants/cities'

export default function Dashboard() {
  const { cityId, loading, loadCity, setCityId } = useAirStore()
  const { city, series, weather, avgPm25, avgPm10 } = useCityData()

  useEffect(() => {
    loadCity(cityId)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // 최신 데이터 (유효한 값이 있는 가장 최근 레코드)
  const latest = series.length > 0
    ? [...series].reverse().find(r => r.pm25 > 0 || r.pm10 > 0) ?? series[series.length - 1]
    : null

  return (
    <div className="flex-1 p-3 sm:p-6 lg:p-10 max-w-7xl mx-auto w-full space-y-4 sm:space-y-6 lg:space-y-8">
      {/* Alert */}
      {avgPm25 > 35 && <AlertBanner pm25={avgPm25} />}

      {/* City Selector (hidden on sm+, visible on desktop via Header) */}
      <div className="hidden sm:flex items-center justify-between">
        <div />
        <div className="flex items-center gap-2">
          <Select
            value={cityId}
            onChange={(e) => setCityId(e.target.value)}
            className="w-32"
          >
            {CITIES.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </Select>
          <Button
            variant="outline"
            size="icon"
            onClick={() => loadCity(cityId)}
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </div>

      {/* Mobile city selector */}
      <div className="flex sm:hidden items-center gap-2">
        <Select
          value={cityId}
          onChange={(e) => setCityId(e.target.value)}
          className="flex-1"
        >
          {CITIES.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </Select>
        <Button
          variant="outline"
          size="icon"
          onClick={() => loadCity(cityId)}
          disabled={loading}
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </Button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center py-16 sm:py-24">
          <RefreshCw className="h-6 w-6 animate-spin text-primary" />
          <span className="ml-3 text-sm text-muted-foreground">데이터를 불러오는 중...</span>
        </div>
      )}

      {/* Main Grid */}
      {!loading && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
          {/* Left: AQI Gauge */}
          <div className="lg:col-span-5">
            <AqiGauge pm25={avgPm25} pm10={avgPm10} />
          </div>

          {/* Right: Pollutant Cards + Weather */}
          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <PollutantCard
                label="초미세먼지 (PM2.5)"
                value={latest?.pm25 ?? null}
                unit="µg/m³"
                max={75}
              />
              <PollutantCard
                label="미세먼지 (PM10)"
                value={latest?.pm10 ?? null}
                unit="µg/m³"
                max={150}
              />
              <PollutantCard
                label="오존 (O₃)"
                value={latest?.o3 ?? null}
                unit="ppm"
                max={0.3}
              />
              <PollutantCard
                label="이산화질소 (NO₂)"
                value={latest?.no2 ?? null}
                unit="ppm"
                max={0.2}
              />
            </div>
            <WeatherCard weather={weather} cityName={city.name} />
          </div>

          {/* Full-width Chart */}
          <div className="lg:col-span-12">
            {series.length > 0 ? (
              <AirCharts items={series} />
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground bg-card rounded-3xl border border-border">
                <Wind className="h-12 w-12 mb-4 opacity-30" />
                <p className="text-sm">데이터가 없습니다. 새로고침을 시도해보세요.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="pt-4 sm:pt-6 border-t border-border text-center">
        <p className="text-xs sm:text-sm text-muted-foreground">
          데이터 제공: 환경부 에어코리아 &amp; OpenWeather
        </p>
      </footer>
    </div>
  )
}
