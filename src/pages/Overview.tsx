import { Battery, Cpu, Thermometer, Gauge, Wifi, Target, Power } from 'lucide-react'
import { useRobotStore } from '../stores/robotStore'
import { StatCard } from '../components/dashboard/StatCard'
export default function Overview() {
  const { telemetry, connection, estop, mission } = useRobotStore(); const t = telemetry[telemetry.length - 1]
  const v = (x: number | undefined, u: string) => (x === undefined ? '…' : `${x}${u}`)
  return (<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <StatCard icon={Power} label="Robot status" value={connection === 'connected' ? (estop ? 'E-Stopped' : 'Online') : 'Offline'} tone={connection === 'connected' && !estop ? 'text-ok' : 'text-danger'} />
    <StatCard icon={Battery} label="Battery" value={v(t?.battery, '%')} />
    <StatCard icon={Cpu} label="CPU usage" value={v(t?.cpu, '%')} />
    <StatCard icon={Thermometer} label="Motor temperature" value={v(t?.motorTemp, ' °C')} />
    <StatCard icon={Gauge} label="Speed" value={v(t?.linear, ' m/s')} />
    <StatCard icon={Wifi} label="Wi-Fi signal" value={v(t?.wifi, ' dBm')} />
    <StatCard icon={Target} label="Active mission" value={mission} />
  </div>)
}
