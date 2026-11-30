import { createApp } from '../server/src/app'

// Vercel Node functions receive (req, res). An Express app is exactly that,
// so it can be exported directly. vercel.json routes every /api/* call here.
const app = createApp()

export default app
