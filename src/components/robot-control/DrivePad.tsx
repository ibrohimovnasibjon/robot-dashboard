import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Square } from 'lucide-react'
import { useRobotStore } from '../../stores/robotStore'
import type { Direction } from '../../types/robot'
const B = ({ d, icon: I, pos }: { d: Direction; icon: typeof Square; pos: string }) => {
  const { move, direction, estop, connection } = useRobotStore()
  const off = estop || connection !== 'connected'
  return <button disabled={off} aria-label={d} onPointerDown={() => move(d)} onPointerUp={() => move('stop')} onPointerLeave={() => direction === d && move('stop')}
    className={`${pos} grid h-16 w-16 place-items-center rounded-lg border border-line ${direction === d ? 'bg-ok text-black' : 'bg-bg'} disabled:opacity-40`}><I /></button>
}
export default function DrivePad() {
  const { speed, setSpeed } = useRobotStore()
  return (<div className="space-y-4">
    <div className="mx-auto grid w-fit grid-cols-3 gap-2">
      <B d="forward" icon={ArrowUp} pos="col-start-2" /><B d="left" icon={ArrowLeft} pos="col-start-1 row-start-2" />
      <B d="stop" icon={Square} pos="row-start-2" /><B d="right" icon={ArrowRight} pos="row-start-2" /><B d="backward" icon={ArrowDown} pos="col-start-2 row-start-3" />
    </div>
    <label className="block text-sm text-slate-400">Speed: {speed}%<input type="range" min={0} max={100} value={speed} onChange={e => setSpeed(+e.target.value)} className="w-full accent-green-500" /></label>
  </div>)
}
