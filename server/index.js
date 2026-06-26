import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { router } from './routes.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api', router)

app.get('/api/health', (_req, res) => res.json({ ok: true }))

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`✦ Lumé backend jalan di http://localhost:${PORT}`)
  if (!process.env.MIDTRANS_SERVER_KEY) {
    console.warn('⚠️  MIDTRANS_SERVER_KEY belum diisi di server/.env — create-transaction akan gagal.')
  }
})
