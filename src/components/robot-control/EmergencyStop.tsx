import { OctagonX } from 'lucide-react'
import { useRobotStore } from '../../stores/robotStore'
export default function EmergencyStop() {
  const { estop, emergencyStop, releaseEstop } = useRobotStore()
  return estop
    ? <button onClick={releaseEstop} className="w-full rounded-lg border border-danger bg-danger/10 p-4 font-semibold text-danger">E-STOP ACTIVE. Release (robot stays stopped)</button>
    : <button onClick={emergencyStop} className="flex w-full items-center justify-center gap-2 rounded-lg bg-danger p-4 text-lg font-bold text-white hover:bg-red-600"><OctagonX />EMERGENCY STOP (Space)</button>
}
