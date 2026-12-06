import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { LayoutDashboard, Gamepad2, Activity, ChevronLeft, Bot } from 'lucide-react'
const items = [{ to: '/', label: 'Overview', icon: LayoutDashboard }, { to: '/control', label: 'Robot Control', icon: Gamepad2 }, { to: '/telemetry', label: 'Live Telemetry', icon: Activity }]
export default function Sidebar() {
  const [open, setOpen] = useState(true)
  return (
    <aside className={`${open ? 'w-56' : 'w-16'} shrink-0 border-r border-line bg-card transition-all`}>
      <div className="flex h-14 items-center justify-between px-4"><span className="flex items-center gap-2 font-semibold"><Bot className="text-ok" />{open && 'Atlas Ops'}</span>
        <button aria-label="Toggle sidebar" onClick={() => setOpen(!open)}><ChevronLeft className={`h-4 w-4 transition ${open ? '' : 'rotate-180'}`} /></button></div>
      <nav className="space-y-1 p-2">{items.map(({ to, label, icon: I }) => (
        <NavLink key={to} to={to} end className={({ isActive }) => `flex items-center gap-3 rounded-md px-3 py-2 text-sm ${isActive ? 'bg-ok/10 text-ok' : 'text-slate-400 hover:bg-white/5'}`}>
          <I className="h-4 w-4" />{open && label}</NavLink>))}</nav>
    </aside>)
}
