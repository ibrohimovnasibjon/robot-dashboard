import TelemetryChart from '../components/telemetry/TelemetryChart'
import { useRobotStore } from '../stores/robotStore'
export default function TelemetryPage() {
  const d = useRobotStore(s => s.telemetry)
  return (<div className="grid gap-4 lg:grid-cols-2">
    <TelemetryChart title="Linear velocity (m/s)" k="linear" data={d} color="#22C55E" />
    <TelemetryChart title="Angular velocity (rad/s)" k="angular" data={d} color="#3B82F6" />
    <TelemetryChart title="Battery (%)" k="battery" data={d} color="#EAB308" />
    <TelemetryChart title="Motor temperature (°C)" k="motorTemp" data={d} color="#EF4444" />
    <TelemetryChart title="CPU usage (%)" k="cpu" data={d} color="#A78BFA" />
  </div>)
}
