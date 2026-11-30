import { useCallback, useEffect, useRef, useState } from 'react'
import { speechLocale, type Lang } from './i18n'

type Recognition = {
  lang: string
  continuous: boolean
  interimResults: boolean
  maxAlternatives: number
  start: () => void
  stop: () => void
  onresult: ((e: any) => void) | null
  onerror: ((e: any) => void) | null
  onend: (() => void) | null
}

export function useSpeech(lang: Lang, onFinal?: (text: string) => void) {
  const [supported] = useState(() => typeof window !== 'undefined' && Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition))
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState<string | null>(null)
  const rec = useRef<Recognition | null>(null)
  const finalCb = useRef(onFinal)
  finalCb.current = onFinal

  const stop = useCallback(() => {
    rec.current?.stop()
    setListening(false)
  }, [])

  const start = useCallback(() => {
    setError(null)
    setTranscript('')
    if (!supported) { setError('unsupported'); return }
    const Ctor = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    const r: Recognition = new Ctor()
    r.lang = speechLocale[lang]
    r.continuous = true
    r.interimResults = true
    r.maxAlternatives = 1
    let finalText = ''
    r.onresult = (e: any) => {
      let interim = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const result = e.results[i]
        if (result.isFinal) finalText += `${result[0].transcript} `
        else interim += result[0].transcript
      }
      setTranscript(`${finalText}${interim}`.trim())
    }
    r.onerror = (e: any) => {
      setError(e.error ?? 'error')
      setListening(false)
    }
    r.onend = () => {
      setListening(false)
      if (finalText.trim()) finalCb.current?.(finalText.trim())
    }
    rec.current = r
    try { r.start(); setListening(true) } catch { setError('already-started') }
  }, [lang, supported])

  useEffect(() => () => rec.current?.stop(), [])
  return { supported, listening, transcript, error, start, stop, setTranscript }
}

export function useSpeak() {
  return useCallback((text: string, lang: Lang) => {
    if (!('speechSynthesis' in window) || !text) return
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = speechLocale[lang]
    u.rate = 0.98
    u.pitch = 1.04
    window.speechSynthesis.speak(u)
  }, [])
}
