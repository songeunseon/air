import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import type { AirRecord } from '@/api/airApi'

interface AirChartsProps {
  items: AirRecord[]
}

function formatTime(ts: string) {
  const d = new Date(ts)
  return `${d.getHours().toString().padStart(2, '0')}:00`
}

const tooltipStyle = {
  backgroundColor: 'var(--color-card)',
  borderColor: 'var(--color-border)',
  borderRadius: '12px',
  fontSize: '11px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
}

export function AirCharts({ items }: AirChartsProps) {
  const data = items.map((r) => ({
    time: formatTime(r.ts),
    PM10: r.pm10,
    'PM2.5': r.pm25,
    O3: r.o3,
    NO2: r.no2,
  }))

  return (
    <div className="bg-card rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm border border-border">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-8 gap-2">
        <div>
          <h3 className="text-base sm:text-lg font-bold">시간별 추이</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">지난 24시간 동안의 대기질 변화</p>
        </div>
      </div>

      <div className="h-48 sm:h-56 lg:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="pmGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#13ec13" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#13ec13" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="pm25Grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 10 }}
              interval="preserveStartEnd"
              className="text-muted-foreground"
            />
            <YAxis tick={{ fontSize: 10 }} width={40} className="text-muted-foreground" />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
            <Area type="monotone" dataKey="PM2.5" stroke="#f59e0b" fill="url(#pm25Grad)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="PM10" stroke="#13ec13" fill="url(#pmGrad)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="O3" stroke="#3b82f6" fill="transparent" strokeWidth={1.5} dot={false} />
            <Area type="monotone" dataKey="NO2" stroke="#a855f7" fill="transparent" strokeWidth={1.5} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
