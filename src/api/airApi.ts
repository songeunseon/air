import axios from 'axios'
import { CITIES, type City } from '@/constants/cities'

const AK_BASE = '/airkorea/B552584/ArpltnInforInqireSvc'
const DATA_KEY = __DATA_PORTAL_KEY__
const OW_KEY = __OPENWEATHER_KEY__

export interface AirRecord {
  ts: string
  pm10: number
  pm25: number
  o3: number
  no2: number
}

export interface WeatherInfo {
  temp: number | null
  humidity: number | null
  wind: number | null
  icon: string
  desc: string
}

export async function listCities(): Promise<City[]> {
  return CITIES
}

export async function getWeatherNow(cityId: string): Promise<WeatherInfo> {
  const city = CITIES.find(c => c.id === cityId) || CITIES[0]
  if (!OW_KEY) {
    return { temp: null, humidity: null, wind: null, icon: '', desc: '' }
  }
  const { lat, lon } = city
  const { data } = await axios.get('/ow/data/2.5/weather', {
    params: { lat, lon, units: 'metric', lang: 'kr', appid: OW_KEY },
  })
  return {
    temp: data?.main?.temp ?? null,
    humidity: data?.main?.humidity ?? null,
    wind: data?.wind?.speed ?? null,
    icon: data?.weather?.[0]?.icon ?? '',
    desc: data?.weather?.[0]?.description ?? '',
  }
}

export async function getAirSeriesByStation(stationName: string, rows = 24): Promise<AirRecord[]> {
  if (!DATA_KEY) throw new Error('DATA_PORTAL_KEY 누락')

  const url = `${AK_BASE}/getMsrstnAcctoRltmMesureDnsty?serviceKey=${DATA_KEY}`
  const { data } = await axios.get(url, {
    params: {
      returnType: 'json',
      numOfRows: rows,
      pageNo: 1,
      stationName,
      dataTerm: 'DAILY',
      ver: '1.3',
    },
  })

  const items: any[] = data?.response?.body?.items || []
  const sorted = [...items]
    .sort((a: any, b: any) => toDate(a.dataTime).getTime() - toDate(b.dataTime).getTime())
    .slice(-rows)

  return sorted.map((it: any) => ({
    ts: toIso(it.dataTime),
    pm10: toNum(it.pm10Value),
    pm25: toNum(it.pm25Value),
    o3: toNum(it.o3Value),
    no2: toNum(it.no2Value),
  }))
}

async function pickStationWithData(sidoName: string): Promise<string | undefined> {
  if (!DATA_KEY) throw new Error('DATA_PORTAL_KEY 누락')

  const url = `${AK_BASE}/getCtprvnRltmMesureDnsty?serviceKey=${DATA_KEY}`
  const { data } = await axios.get(url, {
    params: {
      returnType: 'json',
      numOfRows: 100,
      pageNo: 1,
      sidoName,
      ver: '1.0',
    },
  })
  const items: any[] = data?.response?.body?.items || []
  const ok = items.find(hasAnyValue) || items[0]
  return ok?.stationName
}

export async function getAirSeries(cityId: string, rows = 24): Promise<AirRecord[]> {
  const city = CITIES.find(c => c.id === cityId)
  if (!city) throw new Error(`도시 ${cityId}를 찾을 수 없습니다`)
  if (!DATA_KEY) throw new Error('DATA_PORTAL_KEY 누락')

  const preferred = city.stationName
  let s: AirRecord[] = []
  if (preferred) {
    s = await getAirSeriesByStation(preferred, rows)
    if (s.length) return s
  }

  const sidoName = city.name
  const alt = await pickStationWithData(sidoName)
  if (alt && alt !== preferred) {
    s = await getAirSeriesByStation(alt, rows)
    if (s.length) return s
  }

  return []
}

function toNum(v: unknown): number {
  const n = Number(v)
  return Number.isFinite(n) ? n : 0
}

function toDate(dataTime: string): Date {
  if (!dataTime) return new Date(NaN)
  const t = dataTime.replace(' ', 'T')
  const iso = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(t) ? `${t}:00` : t
  return new Date(iso)
}

function toIso(dataTime: string): string {
  const d = toDate(dataTime)
  return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString()
}

function hasAnyValue(it: Record<string, unknown>): boolean {
  return ['pm10Value', 'pm25Value', 'o3Value', 'no2Value']
    .some(k => Number.isFinite(Number(it?.[k])))
}
