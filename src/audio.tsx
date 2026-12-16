import { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react'
import { tracks } from './config'

type AudioContextValue = {
  i: number
  playing: boolean
  missing: boolean
  toggle: () => void
  select: (n: number) => void
  next: () => void
}

const Ctx = createContext<AudioContextValue>(null!)
export const useAudio = () => useContext(Ctx)

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const expectedSrc = new URL(tracks[i].src, window.location.href).href
    if (audio.src !== expectedSrc) audio.src = tracks[i].src

    if (playing) {
      audio.play().then(() => setMissing(false)).catch(() => {
        setPlaying(false)
        setMissing(true)
      })
    }
  }, [i, playing])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      try {
        await audio.play()
        setPlaying(true)
        setMissing(false)
      } catch {
        setPlaying(false)
        setMissing(true)
      }
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  const next = () => setI((current) => (current + 1) % tracks.length)
  const select = (n: number) => {
    if (n < 0 || n >= tracks.length) return
    setI(n)
    setPlaying(true)
    setMissing(false)
  }

  return (
    <Ctx.Provider value={{ i, playing, missing, toggle, select, next }}>
      {children}
      <audio
        ref={audioRef}
        preload="none"
        onError={() => { setMissing(true); setPlaying(false) }}
        onEnded={next}
      />
    </Ctx.Provider>
  )
}
