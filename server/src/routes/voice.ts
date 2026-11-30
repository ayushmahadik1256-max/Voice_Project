import { Router } from 'express'
import { z } from 'zod'
import { emergencyKeywords, parseText } from '../lib/routing'

export const voice = Router()

voice.post('/parse', (req, res) => {
  const body = z.object({ text: z.string().min(1) }).safeParse(req.body)
  if (!body.success) return res.status(400).json({ error: 'Text is required' })
  const parsed = parseText(body.data.text)
  res.json(parsed)
})

voice.get('/guidance', (_req, res) => {
  res.json({
    message: 'For fire or gas leaks, call emergency services first. This is not a civic ticket.',
    numbers: [
      { number: '112', label: 'National emergency' },
      { number: '101', label: 'Fire services' },
      { number: '1906', label: 'Gas leak helpline' },
    ],
    keywords: emergencyKeywords,
  })
})
