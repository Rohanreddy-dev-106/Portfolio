/*
 * Tiny Web Audio engine for original XP-inspired interface sounds.
 * Nothing plays until the visitor has interacted with the page.
 */

let audioContext = null
let masterGain = null
let unlocked = false
let settings = { enabled: true, volume: 0.7 }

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

export const SOUND_NAMES = Object.keys(SOUNDS)
