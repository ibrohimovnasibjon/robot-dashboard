# Robot Control Dashboard
npm install && npm run dev
Simulation mode only. To connect real hardware, implement `RobotTransport` (src/types/robot.ts) for rosbridge / FastAPI WebSocket and swap it in src/hooks/useRobotLink.ts.
