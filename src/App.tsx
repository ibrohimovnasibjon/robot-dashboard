import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/layout/Sidebar'
import TopBar from './components/layout/TopBar'
import Overview from './pages/Overview'
import Control from './pages/Control'
import TelemetryPage from './pages/Telemetry'
import { useRobotLink } from './hooks/useRobotLink'
import { useKeyboardControls } from './hooks/useKeyboardControls'
export default function App() {
  useRobotLink(); useKeyboardControls()
  return (<div className="flex h-screen bg-bg text-slate-200"><Sidebar />
    <div className="flex min-w-0 flex-1 flex-col"><TopBar />
      <main className="flex-1 overflow-auto p-4"><Routes>
        <Route path="/" element={<Overview />} /><Route path="/control" element={<Control />} /><Route path="/telemetry" element={<TelemetryPage />} />
        <Route path="*" element={<p className="text-slate-400">Page not found.</p>} /></Routes></main></div></div>)
}
