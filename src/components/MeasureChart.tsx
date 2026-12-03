import { format } from 'date-fns'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { fromIsoDate } from '../domain/dates'
import type { MetricPoint } from '../domain/measurements'

/** Gráfico de evolução de uma métrica do corpo. */
export function MeasureChart({ points, unit }: { points: MetricPoint[]; unit: string }) {
  const rows = points.map((p) => ({ ...p, label: format(fromIsoDate(p.date), 'dd/MM') }))
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={rows} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
          <defs>
            <linearGradient id="measure-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff3e8a" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#ff3e8a" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#1a1230" strokeOpacity={0.12} strokeDasharray="3 4" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: '#1a1230', fontSize: 11, fontWeight: 700 }} axisLine={false} tickLine={false} />
          <YAxis
            domain={['dataMin - 1', 'dataMax + 1']}
            tick={{ fill: '#1a1230', fontSize: 11, fontWeight: 700 }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <Tooltip
            formatter={(v) => [`${v} ${unit}`, '']}
            separator=""
            contentStyle={{
              background: '#1a1230',
              border: 'none',
              borderRadius: 8,
              color: '#f6ebd9',
              fontWeight: 700,
            }}
            labelStyle={{ color: '#ffd23f' }}
            itemStyle={{ color: '#f6ebd9' }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#1a1230"
            strokeWidth={3}
            fill="url(#measure-fill)"
            dot={{ r: 4, fill: '#ffd23f', stroke: '#1a1230', strokeWidth: 2 }}
            activeDot={{ r: 6, fill: '#ff3e8a', stroke: '#1a1230', strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
