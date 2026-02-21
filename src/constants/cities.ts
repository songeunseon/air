export interface City {
  id: string
  name: string
  country: string
  lat: number
  lon: number
  stationName: string
}

export const CITIES: City[] = [
  { id: 'seoul',   name: '서울', country: 'KR', lat: 37.5665, lon: 126.9780, stationName: '종로구' },
  { id: 'daejeon', name: '대전', country: 'KR', lat: 36.3504, lon: 127.3845, stationName: '문창동' },
  { id: 'busan',   name: '부산', country: 'KR', lat: 35.1796, lon: 129.0756, stationName: '부산진구' },
  { id: 'incheon', name: '인천', country: 'KR', lat: 37.4563, lon: 126.7052, stationName: '계양구' },
  { id: 'jeju',    name: '제주', country: 'KR', lat: 33.4996, lon: 126.5312, stationName: '제주시' },
]
