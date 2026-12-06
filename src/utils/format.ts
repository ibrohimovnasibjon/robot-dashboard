export const hms = (ms: number) => { const s = Math.floor(ms / 1000); return [s / 3600, (s / 60) % 60, s % 60].map(n => String(Math.floor(n)).padStart(2, '0')).join(':') }
