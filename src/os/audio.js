/*
 * Tiny Web Audio engine for original XP-inspired interface sounds.
 * Nothing plays until the visitor has interacted with the page.
 */

let audioContext = null
let masterGain = null
let unlocked = false
let settings = { enabled: true, volume: 0.7 }

/* Rain ambience state (3D room only). */
let rainSource = null
let rainGain = null
let rainBuffer = null
let rainMuted = false
const RAIN_LEVEL = 0.16

function applyGain() {
  if (!masterGain || !audioContext) return
  const target = settings.enabled ? settings.volume * 0.55 : 0
  masterGain.gain.setTargetAtTime(target, audioContext.currentTime, 0.02)
}

export function configureAudio(next) {
  settings = { ...settings, ...next }
  applyGain()
}

export function unlockAudio() {
  if (typeof window === 'undefined') return false
  const AudioCtor = window.AudioContext || window.webkitAudioContext
  if (!AudioCtor) return false
  if (!audioContext) {
    audioContext = new AudioCtor()
    masterGain = audioContext.createGain()
    masterGain.gain.value = 0
    masterGain.connect(audioContext.destination)
    applyGain()
  }
  if (audioContext.state === 'suspended') audioContext.resume()
  unlocked = true
  return true
}

export function isAudioUnlocked() {
  return unlocked
}

function tone({ freq, endFreq, start = 0, duration = 0.18, type = 'sine', gain = 0.16, attack = 0.012 }) {
  if (!audioContext || !masterGain) return
  const t0 = audioContext.currentTime + start
  const oscillator = audioContext.createOscillator()
  const envelope = audioContext.createGain()

  oscillator.type = type
  oscillator.frequency.setValueAtTime(freq, t0)
  if (endFreq) oscillator.frequency.exponentialRampToValueAtTime(endFreq, t0 + duration)

  envelope.gain.setValueAtTime(0.0001, t0)
  envelope.gain.exponentialRampToValueAtTime(gain, t0 + attack)
  envelope.gain.exponentialRampToValueAtTime(0.0001, t0 + duration)

  oscillator.connect(envelope)
  envelope.connect(masterGain)
  oscillator.start(t0)
  oscillator.stop(t0 + duration + 0.05)
}

function noise({ start = 0, duration = 0.16, gain = 0.06, frequency = 1200 }) {
  if (!audioContext || !masterGain) return
  const frameCount = Math.floor(audioContext.sampleRate * duration)
  const buffer = audioContext.createBuffer(1, frameCount, audioContext.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < frameCount; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / frameCount)
  }
  const source = audioContext.createBufferSource()
  const filter = audioContext.createBiquadFilter()
  const envelope = audioContext.createGain()
  filter.type = 'bandpass'
  filter.frequency.value = frequency
  envelope.gain.value = gain
  source.buffer = buffer
  source.connect(filter)
  filter.connect(envelope)
  envelope.connect(masterGain)
  source.start(audioContext.currentTime + start)
}

const SOUNDS = {
  startup: () => {
    tone({ freq: 130.81, duration: 1.6, type: 'sine', gain: 0.07 })
    ;[523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
      tone({ freq, start: 0.12 + index * 0.16, duration: 0.9, type: 'triangle', gain: 0.1 })
      tone({ freq: freq * 2, start: 0.12 + index * 0.16, duration: 0.5, type: 'sine', gain: 0.03 })
    })
  },
  shutdown: () => {
    ;[783.99, 622.25, 523.25, 392].forEach((freq, index) => {
      tone({ freq, start: index * 0.18, duration: 0.8, type: 'triangle', gain: 0.09 })
    })
    tone({ freq: 196, endFreq: 98, start: 0.3, duration: 1.2, type: 'sine', gain: 0.06 })
  },
  logoff: () => {
    ;[659.25, 523.25, 392].forEach((freq, index) => {
      tone({ freq, start: index * 0.12, duration: 0.5, type: 'triangle', gain: 0.08 })
    })
  },
  open: () => {
    tone({ freq: 880, duration: 0.07, type: 'sine', gain: 0.1 })
    tone({ freq: 1174.66, start: 0.05, duration: 0.14, type: 'sine', gain: 0.07 })
  },
  close: () => {
    tone({ freq: 660, endFreq: 440, duration: 0.12, type: 'sine', gain: 0.08 })
  },
  minimize: () => {
    tone({ freq: 720, endFreq: 340, duration: 0.12, type: 'sine', gain: 0.06 })
  },
  restore: () => {
    tone({ freq: 340, endFreq: 720, duration: 0.12, type: 'sine', gain: 0.06 })
  },
  error: () => {
    tone({ freq: 196, duration: 0.18, type: 'square', gain: 0.06 })
    tone({ freq: 155.56, start: 0.2, duration: 0.26, type: 'square', gain: 0.05 })
  },
  notify: () => {
    tone({ freq: 1046.5, duration: 0.2, type: 'sine', gain: 0.09 })
    tone({ freq: 1318.5, start: 0.1, duration: 0.3, type: 'sine', gain: 0.06 })
  },
  menu: () => {
    tone({ freq: 1250, duration: 0.03, type: 'sine', gain: 0.03 })
  },
  click: () => {
    tone({ freq: 950, duration: 0.025, type: 'sine', gain: 0.025 })
  },
  recycle: () => {
    noise({ duration: 0.25, gain: 0.05, frequency: 900 })
    tone({ freq: 300, endFreq: 140, duration: 0.25, type: 'triangle', gain: 0.05 })
  },
}

export function playSound(name) {
  if (!unlocked || !settings.enabled || !audioContext) return
  if (audioContext.state === 'suspended') audioContext.resume()
  SOUNDS[name]?.()
}

/*
 * Rainfall ambience for the 3D room. No rain asset ships with the project,
 * so the loop is synthesized once: pink-ish noise with slow gusts and
 * scattered droplets, and the tail is crossfaded into the head so the
 * 8-second buffer loops without a seam.
 */
function buildRainBuffer(ctx) {
  const seconds = 8
  const fadeSeconds = 1.2
  const rate = ctx.sampleRate
  const length = Math.floor(rate * seconds)
  const fade = Math.floor(rate * fadeSeconds)
  const total = length + fade
  const buffer = ctx.createBuffer(2, length, rate)

  for (let channel = 0; channel < 2; channel += 1) {
    const raw = new Float32Array(total)
    let b0 = 0
    let b1 = 0
    let b2 = 0
    for (let i = 0; i < total; i += 1) {
      const white = Math.random() * 2 - 1
      b0 = 0.99765 * b0 + white * 0.099046
      b1 = 0.963 * b1 + white * 0.2965164
      b2 = 0.57 * b2 + white * 1.0526913
      raw[i] = (b0 + b1 + b2 + white * 0.1848) * 0.08
    }
    for (let i = 0; i < total; i += 1) {
      const t = i / rate
      raw[i] *= 0.72 + 0.18 * Math.sin(t * 0.7 + channel * 2.1) + 0.1 * Math.sin(t * 0.23 + 1.7)
    }
    for (let d = 0; d < 140; d += 1) {
      const start = Math.floor(Math.random() * (total - 2200))
      const amp = 0.03 + Math.random() * 0.08
      const len = 150 + Math.floor(Math.random() * 700)
      for (let j = 0; j < len; j += 1) {
        raw[start + j] += (Math.random() * 2 - 1) * amp * Math.exp(-j / (len * 0.3))
      }
    }
    const data = buffer.getChannelData(channel)
    for (let i = 0; i < length; i += 1) {
      if (i < fade) {
        const k = i / fade
        data[i] = raw[i] * k + raw[length + i] * (1 - k)
      } else {
        data[i] = raw[i]
      }
    }
  }
  return buffer
}

export function startRain() {
  if (!audioContext || !masterGain || rainSource) return
  if (!rainBuffer) rainBuffer = buildRainBuffer(audioContext)
  rainSource = audioContext.createBufferSource()
  rainSource.buffer = rainBuffer
  rainSource.loop = true
  const highpass = audioContext.createBiquadFilter()
  highpass.type = 'highpass'
  highpass.frequency.value = 140
  const lowpass = audioContext.createBiquadFilter()
  lowpass.type = 'lowpass'
  lowpass.frequency.value = 2400
  rainGain = audioContext.createGain()
  rainGain.gain.value = 0
  rainSource.connect(highpass)
  highpass.connect(lowpass)
  lowpass.connect(rainGain)
  rainGain.connect(masterGain)
  rainSource.start()
  rainGain.gain.setTargetAtTime(rainMuted ? 0 : RAIN_LEVEL, audioContext.currentTime, 0.8)
}

export function stopRain() {
  if (!rainSource || !rainGain) return
  const source = rainSource
  const gain = rainGain
  rainSource = null
  rainGain = null
  gain.gain.setTargetAtTime(0, audioContext.currentTime, 0.35)
  window.setTimeout(() => {
    try {
      source.stop()
    } catch {
      /* already stopped */
    }
    source.disconnect()
    gain.disconnect()
  }, 1800)
}

export function setRainMuted(muted) {
  rainMuted = Boolean(muted)
  if (rainGain && audioContext) {
    rainGain.gain.setTargetAtTime(rainMuted ? 0 : RAIN_LEVEL, audioContext.currentTime, 0.2)
  }
}

export function getRainMuted() {
  return rainMuted
}

export const SOUND_NAMES = Object.keys(SOUNDS)
