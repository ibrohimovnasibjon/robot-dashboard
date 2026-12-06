import type { RobotTransport, Telemetry, Connection } from '../types/robot'
import { nextSample } from '../mocks/simulator'
import { useRobotStore } from '../stores/robotStore'
// Replace with a rosbridge/FastAPI WebSocket transport implementing RobotTransport.
export class MockTransport implements RobotTransport {
  private timer?: number
  connect(onMessage: (t: Telemetry) => void, onStatus: (c: Connection) => void) {
    onStatus('connecting')
    setTimeout(() => onStatus('connected'), 800)
    this.timer = window.setInterval(() => {
      const s = useRobotStore.getState()
      if (s.connection === 'connected') onMessage(nextSample(s.direction, s.speed, s.estop))
    }, 1000)
  }
  send() { /* simulation: commands are applied in the store */ }
  disconnect() { clearInterval(this.timer) }
}
