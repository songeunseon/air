// src/api/airApi.js
import axios from 'axios'
import { CITIES } from '../constants/cities'

/** 공통 상수 */
const AK_BASE = '/airkorea/B552584/ArpltnInforInqireSvc'
const DATA_KEY = __DATA_PORTAL_KEY__
const OW_KEY = __OPENWEATHER_KEY__

/* ---------------- 도시/즐겨찾기 ---------------- */

export async function listCities() {
  return CITIES
}
export async function toggleFavorite() {
  return { ok: true }
}

/* ---------------- 현재 날씨(OpenWeather) ---------------- */

export async function getWeatherNow(cityId) {
  const city = CITIES.find(c => c.id === cityId) || CITIES[0]
  if (!OW_KEY) {
    // 키 없을 때는 에러 던지지 않고 빈값
    return { temp: null, humidity: null, wind: null, icon: '', desc: '' }
  }
  const { lat, lon } = city
  const { data } = await axios.get('/ow/data/2.5/weather', {
    params: { lat, lon, units: 'metric', lang: 'kr', appid: OW_KEY }
  })
  return {
    temp: data?.main?.temp ?? null,
    humidity: data?.main?.humidity ?? null,
    wind: data?.wind?.speed ?? null,
    icon: data?.weather?.[0]?.icon ?? '',
    desc: data?.weather?.[0]?.description ?? ''
  }
}

/* ---------------- 대기질(에어코리아) ---------------- */

/** 측정소별 실시간 시계열 */
export async function getAirSeriesByStation(stationName, rows = 24) {
  if (!DATA_KEY) throw new Error('DATA_PORTAL_KEY 누락')

  // serviceKey는 URL에 직접 붙여 재인코딩 방지
  const url = `${AK_BASE}/getMsrstnAcctoRltmMesureDnsty?serviceKey=${DATA_KEY}`
  const { data } = await axios.get(url, {
    params: {
      returnType: 'json',
      numOfRows: rows,
      pageNo: 1,
      stationName,       // 예: '종로구'
      dataTerm: 'DAILY',
      ver: '1.3'
    }
  })

  const items = data?.response?.body?.items || []
  const sorted = [...items]
    .sort((a, b) => toDate(a.dataTime) - toDate(b.dataTime))
    .slice(-rows)

  return sorted.map(it => ({
    ts: toIso(it.dataTime),
    pm10: toNum(it.pm10Value),
    pm25: toNum(it.pm25Value),
    o3:   toNum(it.o3Value),
    no2:  toNum(it.no2Value)
  }))
}

/** 시·도별 실시간 목록에서 '값이 있는' 측정소 하나 고르기 (폴백용) */
async function pickStationWithData(sidoName) {
  if (!DATA_KEY) throw new Error('DATA_PORTAL_KEY 누락')

  const url = `${AK_BASE}/getCtprvnRltmMesureDnsty?serviceKey=${DATA_KEY}`
  const { data } = await axios.get(url, {
    params: {
      returnType: 'json',
      numOfRows: 100,
      pageNo: 1,
      sidoName, // 예: '서울', '대전', ...
      ver: '1.0'
    }
  })
  const items = data?.response?.body?.items || []
  // PM/O3/NO2 중 하나라도 숫자인 첫 측정소 선택
  const ok = items.find(hasAnyValue) || items[0]
  return ok?.stationName
}

/** 도시 -> 대표 측정소 조회 + 폴백(같은 시·도에서 데이터 있는 측정소 자동 선택) */
export async function getAirSeries(cityId, rows = 24) {
  const city = CITIES.find(c => c.id === cityId)
  if (!city) throw new Error(`도시 ${cityId}를 찾을 수 없습니다`)
  if (!DATA_KEY) throw new Error('DATA_PORTAL_KEY 누락')

  const preferred = city.stationName
  // 1차: 선호 측정소
  let s = []
  if (preferred) {
    s = await getAirSeriesByStation(preferred, rows)
    if (s.length) return s
  }

  // 2차: 같은 시·도에서 데이터 있는 측정소 자동 선택 후 재시도
  const sidoName = city.name // CITIES에서 name을 '서울/대전...'로 사용 중
  const alt = await pickStationWithData(sidoName)
  if (alt && alt !== preferred) {
    s = await getAirSeriesByStation(alt, rows)
    if (s.length) return s
  }

  // 그래도 없으면 빈 배열
  return []
}

/* ---------------- 유틸 ---------------- */

function toNum(v) {
  const n = Number(v)
  return Number.isFinite(n) ? n : 0
}
function toDate(dataTime) {
  if (!dataTime) return new Date(NaN)
  const t = dataTime.replace(' ', 'T')
  const iso = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(t) ? `${t}:00` : t
  return new Date(iso)
}
function toIso(dataTime) {
  const d = toDate(dataTime)
  return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString()
}
function hasAnyValue(it) {
  return ['pm10Value', 'pm25Value', 'o3Value', 'no2Value']
    .some(k => Number.isFinite(Number(it?.[k])))
}
