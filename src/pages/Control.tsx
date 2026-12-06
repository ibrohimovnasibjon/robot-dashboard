import EmergencyStop from '../components/robot-control/EmergencyStop'
import DrivePad from '../components/robot-control/DrivePad'
import { Card } from '../components/dashboard/Card'
import { useRobotStore } from '../stores/robotStore'
export default function Control() {
  const { connection, estop } = useRobotStore()
  return (<div className="mx-auto max-w-xl space-y-4">
    <EmergencyStop />
    {connection !== 'connected' && <p role="alert" className="rounded border border-danger p-3 text-sm text-danger">Link lost. Movement is disabled. Reconnect, then give a new command.</p>}
    <Card title="Drive (W A S D, hold to move)"><DrivePad /></Card>
    {estop && <p className="text-sm text-slate-400">Release the E-stop to drive again. The robot will not resume by itself.</p>}
  </div>)
}
