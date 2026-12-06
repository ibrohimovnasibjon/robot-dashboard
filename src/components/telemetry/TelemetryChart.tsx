import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Card } from '../dashboard/Card'
import type { Telemetry } from '../../types/robot'
export default function TelemetryChart({ title, k, data, color }: { title: string; k: keyof Telemetry; data: Telemetry[]; color: string }) {
  return (<Card title={title}>{data.length < 2 ? <p className="py-10 text-center text-sm text-slate-500">Waiting for telemetry…</p> :
    <div className="h-44"><ResponsiveContainer><LineChart data={data}><CartesianGrid stroke="#242D38" />
      <XAxis dataKey="t" hide /><YAxis stroke="#64748b" width={36} /><Tooltip contentStyle={{ background: '#151B23', border: '1px solid #242D38' }} labelFormatter={v => new Date(v as number).toLocaleTimeString()} />
      <Line dataKey={k} stroke={color} dot={false} isAnimationActive={false} /></LineChart></ResponsiveContainer></div>}</Card>)
}
