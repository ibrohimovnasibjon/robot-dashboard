import { create } from 'zustand'
import type { RobotState, Direction, Telemetry, Connection } from '../types/robot'
interface Actions {
  move: (d: Direction) => void; setSpeed: (n: number) => void; emergencyStop: () => void; releaseEstop: () => void
  pushTelemetry: (t: Telemetry) => void; setConnection: (c: Connection) => void; toggleLink: () => void
}
export const useRobotStore = create<RobotState & Actions>((set, get) => ({
  name: 'ATLAS-07', connection: 'connecting', simulation: true, estop: false, direction: 'stop', speed: 40,
  telemetry: [], startedAt: Date.now(), mission: 'Warehouse patrol A',
  // E-stop overrides all movement; disconnected robots cannot move.
  move: d => { const s = get(); if (s.estop || s.connection !== 'connected') return; set({ direction: d }) },
  setSpeed: n => set({ speed: n }),
  emergencyStop: () => set({ estop: true, direction: 'stop' }),
  releaseEstop: () => set({ estop: false, direction: 'stop' }), // never resumes motion
  pushTelemetry: t => set(s => ({ telemetry: [...s.telemetry, t].slice(-60) })),
  setConnection: c => set(c === 'connected' ? { connection: c } : { connection: c, direction: 'stop' }),
  toggleLink: () => get().setConnection(get().connection === 'connected' ? 'disconnected' : 'connected'),
}))
