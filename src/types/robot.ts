export type Connection = 'connected' | 'disconnected' | 'connecting'
export type Direction = 'forward' | 'backward' | 'left' | 'right' | 'stop'
export interface Telemetry { t: number; linear: number; angular: number; battery: number; motorTemp: number; cpu: number; wifi: number }
export interface RobotState {
  name: string; connection: Connection; simulation: boolean; estop: boolean
  direction: Direction; speed: number; telemetry: Telemetry[]; startedAt: number; mission: string
}
export interface RobotTransport {
  connect(onMessage: (t: Telemetry) => void, onStatus: (c: Connection) => void): void
  send(cmd: { type: 'move'; direction: Direction; speed: number } | { type: 'estop' }): void
  disconnect(): void
}
