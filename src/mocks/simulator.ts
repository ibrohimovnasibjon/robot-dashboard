import type { Telemetry, Direction } from '../types/robot'
let battery = 87, temp = 41
export const nextSample = (dir: Direction, speed: number, estop: boolean): Telemetry => {
  const moving = !estop && dir !== 'stop'
  const lin = moving ? (dir === 'forward' ? 1 : dir === 'backward' ? -1 : 0.2) * speed * 0.012 : 0
  const ang = moving && (dir === 'left' || dir === 'right') ? (dir === 'left' ? 1 : -1) * speed * 0.015 : 0
  battery = Math.max(0, battery - (moving ? 0.03 : 0.005))
  temp += ((moving ? 58 : 38) - temp) * 0.05 + (Math.random() - 0.5) * 0.3
  const j = (n: number) => n + (Math.random() - 0.5) * 0.04
  return { t: Date.now(), linear: +j(lin).toFixed(2), angular: +j(ang).toFixed(2), battery: +battery.toFixed(1),
    motorTemp: +temp.toFixed(1), cpu: Math.round(22 + (moving ? 25 : 0) + Math.random() * 8), wifi: Math.round(-52 - Math.random() * 6) }
}
