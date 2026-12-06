import { useEffect, useState } from 'react'
import { Bell } from 'lucide-react'
import { useRobotStore } from '../../stores/robotStore'
import { hms } from '../../utils/format'
const tone = { connected: 'bg-ok', connecting: 'bg-info', disconnected: 'bg-danger' }
export default function TopBar() {
  const { name, connection, simulation, startedAt, toggleLink } = useRobotStore()
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i) }, [])
  return (
    <header className="flex h-14 items-center gap-4 border-b border-line bg-card px-4 text-sm">
      <strong>{name}</strong>
      <button onClick={toggleLink} title="Toggle link (simulates connection loss)" className="flex items-center gap-2 rounded border border-line px-2 py-1">
        <span className={`h-2 w-2 rounded-full ${tone[connection]}`} />{connection}</button>
      {simulation && <span className="rounded bg-info/15 px-2 py-1 text-info">Simulation mode: no real hardware</span>}
      <span className="ml-auto text-slate-400">Uptime {hms(now - startedAt)}</span>
      <time className="text-slate-400">{new Date(now).toLocaleTimeString()}</time>
      <button aria-label="Notifications"><Bell className="h-4 w-4" /></button>
      <span className="grid h-8 w-8 place-items-center rounded-full bg-line">OP</span>
    </header>)
}
