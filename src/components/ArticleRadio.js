import React, { useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { Link } from "gatsby"
import { getPostTitle } from "../utils/content"
import "../styles/radio.css"

const SPEED = { min: 0.75, max: 2, step: 0.25 }
const DIAL_ARC = 240
const labels = {
  en: {
    name: "Audio articles",
    minutes: "min",
    previous: "Previous recording",
    next: "Next recording",
    play: "Play",
    pause: "Pause",
    seek: "Playback position",
    speed: "Playback speed",
    error: "Audio unavailable. Try again.",
  },
  ja: {
    name: "記事の音声",
    minutes: "分",
    previous: "前の音声",
    next: "次の音声",
    play: "再生",
    pause: "一時停止",
    seek: "再生位置",
    speed: "再生速度",
    error: "音声を再生できません。もう一度お試しください。",
  },
}

// The scale shows real minutes: at most six labels, on a round step.
const LABEL_STEPS = [1, 2, 5, 10, 15, 20, 30, 60]
const minuteScale = (duration) => {
  const minutes = duration / 60
  const step = LABEL_STEPS.find((size) => minutes / size <= 5) || 60
  const marks = []
  // A label too close to the end would run off the scale, so it is left out.
  for (let minute = 0; minute / minutes < 0.94; minute += step) {
    marks.push({ minute, at: (minute / minutes) * 100 })
  }
  return { marks, step }
}

const pad = (value) => String(value).padStart(2, "0")
const clock = (seconds) =>
  `${Math.floor(seconds / 60)}:${pad(Math.floor(seconds % 60))}`

const ArticleRadio = ({ recordings, locale }) => {
  const copy = labels[locale]
  const audioRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [position, setPosition] = useState(0)
  const [speed, setSpeed] = useState(1)
  const { node } = recordings[index]
  const duration = node.fields.audioDuration
  const title = getPostTitle(node)

  useEffect(() => {
    const audio = audioRef.current
    return () => audio.pause()
  }, [])

  const play = () => {
    const audio = audioRef.current
    if (audio.error) {
      audio.load()
    }

    setFailed(false)
    audio.playbackRate = speed
    audio.play().catch((error) => {
      if (error.name !== "AbortError") {
        setPlaying(false)
        setFailed(true)
      }
    })
  }

  const changeTrack = (step) => {
    const next = (index + step + recordings.length) % recordings.length
    // Commit the new source before play(), still inside the user gesture.
    flushSync(() => {
      setIndex(next)
      setPosition(0)
      setFailed(false)
    })

    if (playing) {
      play()
    }
  }

  const seek = (event) => {
    const seconds = event.target.valueAsNumber
    audioRef.current.currentTime = seconds
    setPosition(seconds)
  }

  const changeSpeed = (event) => {
    const rate = event.target.valueAsNumber
    audioRef.current.defaultPlaybackRate = rate
    audioRef.current.playbackRate = rate
    setSpeed(rate)
  }

  const action = playing ? copy.pause : copy.play
  const fraction = (speed - SPEED.min) / (SPEED.max - SPEED.min)
  const angle = DIAL_ARC * (fraction - 0.5)
  const time = `${clock(position)} / ${clock(duration)}`
  const scale = minuteScale(duration)

  return (
    <figure className="radio" aria-label={copy.name}>
      {/* Each recording has a full text equivalent linked in the caption. */}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio
        ref={audioRef}
        preload="none"
        src={node.fields.audio.publicURL}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setPosition(event.target.currentTime)}
        onEnded={() => {
          audioRef.current.currentTime = 0
          setPlaying(false)
        }}
        onError={() => {
          setFailed(true)
          setPlaying(false)
        }}
      />
      <div className="radio-body">
        <div className="radio-grille" aria-hidden="true" />
        <div className="radio-panel">
          <div className="radio-label">
            <span>
              <i className={playing ? "lit" : ""} /> {copy.name}
            </span>
            <span className="radio-time">{time}</span>
          </div>
          <div
            className="radio-scale"
            style={{
              "--minute": `${6000 / duration}%`,
              "--step": `${(scale.step * 6000) / duration}%`,
            }}
          >
            <div aria-hidden="true">
              {scale.marks.map(({ minute, at }) => (
                <span key={minute} style={{ left: `${at}%` }}>
                  {minute || `0 ${copy.minutes}`}
                </span>
              ))}
            </div>
            <input
              type="range"
              min="0"
              max={duration}
              value={position}
              onChange={seek}
              aria-label={copy.seek}
              aria-valuetext={time}
            />
          </div>
          <div className="radio-controls">
            <button
              aria-label={copy.previous}
              title={copy.previous}
              onClick={() => changeTrack(-1)}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 4h2v12H4zM16 4 7 10l9 6z" />
              </svg>
            </button>
            <button
              className="radio-play"
              aria-label={action}
              title={action}
              onClick={playing ? () => audioRef.current.pause() : play}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path
                  d={playing ? "M5 4h4v12H5zM11 4h4v12h-4z" : "M6 3v14l11-7z"}
                />
              </svg>
            </button>
            <button
              aria-label={copy.next}
              title={copy.next}
              onClick={() => changeTrack(1)}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M14 4h2v12h-2zM4 4v12l9-6z" />
              </svg>
            </button>
            <label className="radio-speed" title={copy.speed}>
              <span style={{ "--angle": `${angle}deg` }}>{speed}×</span>
              <input
                type="range"
                {...SPEED}
                value={speed}
                onChange={changeSpeed}
                aria-label={copy.speed}
                aria-valuetext={`${speed}×`}
              />
            </label>
          </div>
        </div>
      </div>
      <figcaption aria-live="polite">
        <span>
          {failed
            ? copy.error
            : `${pad(index + 1)} / ${pad(recordings.length)}`}
        </span>
        <Link to={node.fields.slug} lang="en" title={title}>
          {title}
        </Link>
      </figcaption>
    </figure>
  )
}

export default ArticleRadio
