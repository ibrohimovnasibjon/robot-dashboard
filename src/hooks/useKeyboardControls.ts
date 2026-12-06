import { useEffect } from 'react'
import { useRobotStore } from '../stores/robotStore'
const map = { w: 'forward', s: 'backward', a: 'left', d: 'right' } as const
export function useKeyboardControls() {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const s = useRobotStore.getState(); const k = e.key.toLowerCase()
      if (e.code === 'Space') { e.preventDefault(); s.emergencyStop() }
      else if (k in map) s.move(map[k as keyof typeof map])
    }
    const up = (e: KeyboardEvent) => { if (e.key.toLowerCase() in map) useRobotStore.getState().move('stop') }
    window.addEventListener('keydown', down); window.addEventListener('keyup', up)
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up) }
  }, [])
}
