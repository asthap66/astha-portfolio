import { useEffect, useRef, useState } from 'react'
import type { MusicTrack } from '../data/music'
import './MusicPlayer.css'

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const wholeSeconds = Math.floor(seconds)
  return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, '0')}`
}

export function MusicPlayer({ track }: { track: MusicTrack }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState(false)

  useEffect(() => {
    setPlaying(false)
    setElapsed(0)
    setDuration(0)
    setError(false)
  }, [track.audioSrc])

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) {
      audio.pause()
      return
    }
    try {
      await audio.play()
    } catch {
      setPlaying(false)
      setError(true)
    }
  }

  const seek = (value: number) => {
    if (!audioRef.current) return
    audioRef.current.currentTime = value
    setElapsed(value)
  }

  return (
    <div className="music-player" role="region" aria-label="Music player">
      {track.audioSrc && (
        <audio
          ref={audioRef}
          src={track.audioSrc}
          preload="metadata"
          onLoadedMetadata={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
          onDurationChange={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
          onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
          onPlay={() => { setPlaying(true); setError(false) }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onError={() => { setPlaying(false); setError(true) }}
        />
      )}
      {track.artworkSrc && <img className="music-artwork" src={track.artworkSrc} alt={track.artworkAlt ?? ''} />}
      <button className="music-toggle" type="button" onClick={togglePlayback} disabled={!track.audioSrc || error} aria-label={playing ? 'Pause music' : 'Play music'}>
        <span aria-hidden="true">{playing ? '\u275a\u275a' : '\u25b6'}</span>
      </button>
      <div className="music-content">
        <div className="music-details"><strong>{track.title}</strong><span>{track.artist}</span></div>
        <div className="music-progress">
          <span aria-hidden="true">{formatTime(elapsed)}</span>
          <input type="range" min="0" max={duration || 0} step="0.1" value={Math.min(elapsed, duration)} onChange={(event) => seek(Number(event.target.value))} disabled={!track.audioSrc || !duration || error} aria-label="Playback position" aria-valuetext={`${formatTime(elapsed)} of ${formatTime(duration)}`} />
          <span aria-hidden="true">{formatTime(duration)}</span>
        </div>
        {(!track.audioSrc || error) && <p className="music-status" role="status">{error ? 'Audio could not be played.' : 'Audio coming soon.'}</p>}
      </div>
    </div>
  )
}
