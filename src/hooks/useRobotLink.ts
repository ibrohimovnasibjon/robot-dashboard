import { useEffect } from 'react'
import { MockTransport } from '../services/mockTransport'
import { useRobotStore } from '../stores/robotStore'
export function useRobotLink() {
  useEffect(() => {
    const tr = new MockTransport()
    const { pushTelemetry, setConnection } = useRobotStore.getState()
    tr.connect(pushTelemetry, setConnection)
    return () => tr.disconnect()
  }, [])
}
