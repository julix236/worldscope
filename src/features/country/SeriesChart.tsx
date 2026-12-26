import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { SeriesFormat } from '../../api/types'
import { formatValue } from '../../lib/format'

export type ChartLine = { key: string; name: string; color: string }

export default function SeriesChart({
  data,
  lines,
  format,
  height = 170,
}: {
  data: Record<string, number>[]
  lines: ChartLine[]
  format: SeriesFormat
  height?: number
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid stroke="#dce0e6" vertical={false} />
        <XAxis
          dataKey="year"
          type="number"
          domain={['dataMin', 'dataMax']}
          allowDecimals={false}
          tick={{ fontSize: 11 }}
          stroke="#737c8c"
        />
        <YAxis
          width={58}
          domain={['auto', 'auto']}
          tick={{ fontSize: 11 }}
          stroke="#737c8c"
          tickFormatter={(value: number) => formatValue(value, format, true)}
        />
        <Tooltip formatter={(value) => formatValue(Number(value), format)} />
        {lines.map((line) => (
          <Line
            key={line.key}
            dataKey={line.key}
            name={line.name}
            stroke={line.color}
            strokeWidth={1.6}
            dot={{ r: 1.2 }}
            connectNulls
            isAnimationActive={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}
