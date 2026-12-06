import type { LucideIcon } from 'lucide-react'
import { Card } from './Card'
export const StatCard = ({ icon: Icon, label, value, tone = 'text-white' }: { icon: LucideIcon; label: string; value: string; tone?: string }) => (
  <Card><div className="flex items-center gap-3"><Icon className="h-5 w-5 text-info" aria-hidden />
    <div><p className="text-xs text-slate-400">{label}</p><p className={`text-xl font-semibold ${tone}`}>{value}</p></div></div></Card>
)
