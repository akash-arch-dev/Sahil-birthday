/**
 * Lightweight Web Audio API sound-effect synthesizer.
 * Produces subtle, warm, non-intrusive SFX layered over the continuous
 * background music without external audio requests or blocking loads.
 */

let audioCtx = null;
let sfxMuted = false;

function getContext() {
  if (typeof window === 'undefined' || sfxMuted) {
    return null;
  }

  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    return null;
  }

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }

  return audioCtx;
}

export function setSfxMuted(muted) {
  sfxMuted = Boolean(muted);
}

export function getSfxMuted() {
  return sfxMuted;
}

function playTone({
  freq = 440,
  endFreq = null,
  type = 'sine',
  duration = 0.25,
  volume = 0.08,
  delay = 0,
  attack = 0.015,
}) {
  const ctx = getContext();
  if (!ctx) {
    return;
  }

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(20, endFreq),
      now + duration
    );
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.03);
}

function playFilteredNoise({
  duration = 0.6,
  volume = 0.035,
  filterFreq = 500,
  filterType = 'lowpass',
  delay = 0,
}) {
  const ctx = getContext();
  if (!ctx) {
    return;
  }

  const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  let lastOut = 0;
  for (let i = 0; i < sampleCount; i += 1) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + 0.03 * white) / 1.03;
    data[i] = lastOut * 2.8;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.value = filterFreq;

  const now = ctx.currentTime + delay;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + duration * 0.25);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  source.start(now);
  source.stop(now + duration + 0.02);
}

function playSoftFootsteps(count = 2, startDelay = 0) {
  for (let i = 0; i < count; i += 1) {
    playFilteredNoise({
      duration: 0.09,
      volume: 0.055,
      filterFreq: 320,
      filterType: 'lowpass',
      delay: startDelay + i * 0.28,
    });
  }
}

function playSchoolBell(delay = 0) {
  playTone({ freq: 1180, type: 'sine', duration: 0.45, volume: 0.045, delay });
  playTone({ freq: 1770, type: 'sine', duration: 0.4, volume: 0.028, delay: delay + 0.02 });
  playTone({ freq: 1180, type: 'sine', duration: 0.55, volume: 0.04, delay: delay + 0.24 });
}

export function playStorySfx(effectName) {
  if (!effectName || sfxMuted) {
    return;
  }

  try {
    switch (effectName) {
      case 'windAmbience':
        playFilteredNoise({ duration: 1.4, volume: 0.04, filterFreq: 380, delay: 0.1 });
        break;

      case 'footstepsWarmNote':
        playSoftFootsteps(2, 0.15);
        playTone({ freq: 392, type: 'triangle', duration: 0.9, volume: 0.055, delay: 0.72, attack: 0.04 });
        playTone({ freq: 493.88, type: 'sine', duration: 1.0, volume: 0.04, delay: 0.88, attack: 0.05 });
        break;

      case 'courtyardWarmth':
        playTone({ freq: 329.63, type: 'sine', duration: 0.85, volume: 0.038, delay: 0.2, attack: 0.05 });
        playTone({ freq: 440, type: 'sine', duration: 0.85, volume: 0.032, delay: 0.35, attack: 0.05 });
        break;

      case 'playfulAccent':
        playTone({ freq: 523.25, type: 'triangle', duration: 0.2, volume: 0.055, delay: 0.25 });
        playTone({ freq: 659.25, type: 'triangle', duration: 0.28, volume: 0.055, delay: 0.4 });
        playTone({ freq: 783.99, type: 'sine', duration: 0.36, volume: 0.048, delay: 0.55 });
        break;

      case 'schoolBellTransition':
        playSchoolBell(0.05);
        break;

      case 'chalkAndStamp':
        playFilteredNoise({ duration: 0.22, volume: 0.045, filterFreq: 1800, filterType: 'bandpass', delay: 0.15 });
        playTone({ freq: 240, endFreq: 520, type: 'sine', duration: 0.12, volume: 0.075, delay: 1.15, attack: 0.008 });
        playTone({ freq: 140, endFreq: 75, type: 'triangle', duration: 0.16, volume: 0.085, delay: 1.22, attack: 0.005 });
        break;

      case 'quietGratitude':
        // Intentionally soft & free of comedic sounds
        playTone({ freq: 293.66, type: 'sine', duration: 1.1, volume: 0.028, delay: 0.2, attack: 0.08 });
        break;

      case 'chapterWhoosh':
        playSoftFootsteps(2, 0.05);
        playFilteredNoise({ duration: 0.75, volume: 0.055, filterFreq: 700, filterType: 'bandpass', delay: 0.3 });
        break;

      case 'dramaticQuestion':
        playTone({ freq: 349.23, endFreq: 415.3, type: 'triangle', duration: 0.24, volume: 0.055, delay: 0.35 });
        playTone({ freq: 523.25, type: 'sine', duration: 0.28, volume: 0.042, delay: 0.75 });
        break;

      case 'cartoonPop':
        playTone({ freq: 260, endFreq: 680, type: 'sine', duration: 0.11, volume: 0.08, delay: 0.35, attack: 0.006 });
        playTone({ freq: 310, endFreq: 780, type: 'sine', duration: 0.12, volume: 0.075, delay: 0.65, attack: 0.006 });
        playTone({ freq: 587.33, type: 'triangle', duration: 0.22, volume: 0.05, delay: 0.92 });
        break;

      case 'schoolRoad':
        playSchoolBell(0.1);
        playSoftFootsteps(3, 0.7);
        break;

      case 'gameUiBlip':
        playTone({ freq: 880, type: 'sine', duration: 0.1, volume: 0.055, delay: 0.22, attack: 0.006 });
        playTone({ freq: 1174.66, type: 'sine', duration: 0.16, volume: 0.055, delay: 0.32, attack: 0.006 });
        playTone({ freq: 659.25, type: 'triangle', duration: 0.14, volume: 0.042, delay: 0.65, attack: 0.006 });
        break;

      case 'nostalgicWarmth':
        playTone({ freq: 349.23, type: 'sine', duration: 1.0, volume: 0.045, delay: 0.25, attack: 0.06 });
        playTone({ freq: 440, type: 'sine', duration: 1.0, volume: 0.038, delay: 0.42, attack: 0.06 });
        playTone({ freq: 523.25, type: 'sine', duration: 1.1, volume: 0.032, delay: 0.58, attack: 0.06 });
        break;

      case 'duoSyncBeat':
        playSoftFootsteps(2, 0.18);
        playTone({ freq: 196, endFreq: 130, type: 'sine', duration: 0.18, volume: 0.065, delay: 0.2, attack: 0.01 });
        playTone({ freq: 523.25, type: 'triangle', duration: 0.25, volume: 0.045, delay: 0.55 });
        break;

      case 'victoryChime':
        playTone({ freq: 523.25, type: 'triangle', duration: 0.22, volume: 0.055, delay: 0.2 });
        playTone({ freq: 659.25, type: 'triangle', duration: 0.22, volume: 0.055, delay: 0.34 });
        playTone({ freq: 783.99, type: 'triangle', duration: 0.3, volume: 0.06, delay: 0.48 });
        playTone({ freq: 1046.5, type: 'sine', duration: 0.55, volume: 0.05, delay: 0.64 });
        break;

      case 'unbreakableDuo':
        playSchoolBell(0.05);
        playSoftFootsteps(2, 0.55);
        playTone({ freq: 330, endFreq: 660, type: 'sine', duration: 0.12, volume: 0.065, delay: 1.35, attack: 0.008 });
        break;

      case 'pankajSirClass':
        playFilteredNoise({ duration: 0.26, volume: 0.045, filterFreq: 1900, filterType: 'bandpass', delay: 0.15 });
        playFilteredNoise({ duration: 0.18, volume: 0.04, filterFreq: 2600, filterType: 'highpass', delay: 0.65 });
        playTone({ freq: 220, endFreq: 146.83, type: 'sawtooth', duration: 0.26, volume: 0.04, delay: 1.25, attack: 0.01 });
        playTone({ freq: 196, type: 'triangle', duration: 0.32, volume: 0.055, delay: 1.26, attack: 0.01 });
        break;

      case 'examPartnership':
        playSchoolBell(0.08);
        playFilteredNoise({ duration: 0.22, volume: 0.045, filterFreq: 1400, filterType: 'bandpass', delay: 0.65 });
        playTone({ freq: 523.25, type: 'triangle', duration: 0.18, volume: 0.05, delay: 1.15 });
        playTone({ freq: 659.25, type: 'triangle', duration: 0.24, volume: 0.055, delay: 1.3 });
        break;

      case 'codingStartup':
        playTone({ freq: 440, type: 'sine', duration: 0.35, volume: 0.045, delay: 0.15, attack: 0.02 });
        playTone({ freq: 659.25, type: 'sine', duration: 0.45, volume: 0.045, delay: 0.28, attack: 0.02 });
        for (let k = 0; k < 5; k += 1) {
          playFilteredNoise({
            duration: 0.03,
            volume: 0.035,
            filterFreq: 2400,
            filterType: 'bandpass',
            delay: 0.85 + k * 0.14,
          });
        }
        break;

      case 'newSchoolPaths':
        playSchoolBell(0.08);
        playSoftFootsteps(3, 0.55);
        break;

      case 'distantSchoolAmbience':
        playFilteredNoise({ duration: 1.3, volume: 0.032, filterFreq: 420, delay: 0.1 });
        break;

      case 'nostalgicPiano':
        playTone({ freq: 293.66, type: 'triangle', duration: 1.15, volume: 0.042, delay: 0.15, attack: 0.02 });
        playTone({ freq: 440, type: 'sine', duration: 1.15, volume: 0.036, delay: 0.35, attack: 0.025 });
        playTone({ freq: 523.25, type: 'sine', duration: 1.25, volume: 0.032, delay: 0.6, attack: 0.03 });
        break;

      case 'pianoResolution':
        playTone({ freq: 261.63, type: 'triangle', duration: 1.2, volume: 0.045, delay: 0.12, attack: 0.02 });
        playTone({ freq: 329.63, type: 'sine', duration: 1.2, volume: 0.04, delay: 0.32, attack: 0.025 });
        playTone({ freq: 392.0, type: 'sine', duration: 1.3, volume: 0.038, delay: 0.52, attack: 0.025 });
        playTone({ freq: 523.25, type: 'sine', duration: 1.5, volume: 0.036, delay: 0.74, attack: 0.03 });
        break;

      // Chapter 5 — Stage 1: Intro challenge
      case 'challengeIntro':
        playTone({ freq: 110, endFreq: 58, type: 'triangle', duration: 0.45, volume: 0.09, delay: 0.05, attack: 0.01 });
        playSchoolBell(0.45);
        playTone({ freq: 340, endFreq: 210, type: 'sawtooth', duration: 0.22, volume: 0.045, delay: 1.0, attack: 0.01 });
        break;

      case 'countdownBeep':
        playTone({ freq: 587.33, type: 'sine', duration: 0.14, volume: 0.065, delay: 0, attack: 0.008 });
        break;

      case 'countdownGo':
        playTone({ freq: 880, type: 'triangle', duration: 0.28, volume: 0.075, delay: 0, attack: 0.008 });
        break;

      // Chapter 5 — Stage 2: Escape game
      case 'runStep':
        playFilteredNoise({ duration: 0.055, volume: 0.04, filterFreq: 420, filterType: 'lowpass', delay: 0 });
        break;

      case 'teacherStep':
        playTone({ freq: 155, endFreq: 115, type: 'triangle', duration: 0.09, volume: 0.035, delay: 0, attack: 0.005 });
        break;

      case 'jump':
        playTone({ freq: 260, endFreq: 640, type: 'sine', duration: 0.16, volume: 0.07, delay: 0, attack: 0.006 });
        break;

      case 'land':
        playTone({ freq: 140, endFreq: 68, type: 'triangle', duration: 0.1, volume: 0.06, delay: 0, attack: 0.005 });
        break;

      case 'collision':
        playTone({ freq: 240, endFreq: 85, type: 'sawtooth', duration: 0.32, volume: 0.055, delay: 0, attack: 0.008 });
        playTone({ freq: 170, endFreq: 72, type: 'triangle', duration: 0.36, volume: 0.07, delay: 0.08, attack: 0.008 });
        break;

      case 'escapeVictory':
        playTone({ freq: 523.25, type: 'triangle', duration: 0.18, volume: 0.07, delay: 0.02, attack: 0.008 });
        playTone({ freq: 659.25, type: 'triangle', duration: 0.18, volume: 0.07, delay: 0.16, attack: 0.008 });
        playTone({ freq: 783.99, type: 'triangle', duration: 0.36, volume: 0.075, delay: 0.3, attack: 0.008 });
        break;

      // Chapter 5 — Stage 3: Birthday surprise & confetti
      case 'confettiSparkle':
        [880, 1046.5, 1318.5, 1567.98].forEach((f, idx) => {
          playTone({
            freq: f,
            type: 'sine',
            duration: 0.22,
            volume: 0.035,
            delay: idx * 0.09,
            attack: 0.006,
          });
        });
        break;

      // Chapter 5 — Stage 4: Interactive birthday cake
      case 'flameCrackle':
        playFilteredNoise({ duration: 0.16, volume: 0.018, filterFreq: 2800, filterType: 'bandpass', delay: 0 });
        break;

      case 'candleBlow':
        playFilteredNoise({ duration: 0.24, volume: 0.065, filterFreq: 1100, filterType: 'bandpass', delay: 0 });
        playTone({ freq: 440, endFreq: 210, type: 'sine', duration: 0.22, volume: 0.04, delay: 0.06, attack: 0.008 });
        break;

      case 'allCandlesOut':
        playTone({ freq: 587.33, type: 'sine', duration: 0.28, volume: 0.05, delay: 0.05, attack: 0.01 });
        playTone({ freq: 880, type: 'sine', duration: 0.45, volume: 0.05, delay: 0.2, attack: 0.015 });
        break;

      case 'cakeCut':
        playFilteredNoise({ duration: 0.32, volume: 0.055, filterFreq: 2200, filterType: 'bandpass', delay: 0.04 });
        playTone({ freq: 523.25, type: 'triangle', duration: 0.2, volume: 0.055, delay: 0.38 });
        playTone({ freq: 659.25, type: 'triangle', duration: 0.24, volume: 0.055, delay: 0.52 });
        playTone({ freq: 783.99, type: 'sine', duration: 0.42, volume: 0.055, delay: 0.66 });
        break;

      // Chapter 5 — Stage 5: Final thank-you chord
      case 'finalRevealChord':
        playTone({ freq: 261.63, type: 'sine', duration: 1.8, volume: 0.04, delay: 0.1, attack: 0.08 });
        playTone({ freq: 329.63, type: 'sine', duration: 1.8, volume: 0.036, delay: 0.22, attack: 0.08 });
        playTone({ freq: 392.0, type: 'sine', duration: 1.9, volume: 0.034, delay: 0.35, attack: 0.08 });
        playTone({ freq: 523.25, type: 'triangle', duration: 2.0, volume: 0.03, delay: 0.5, attack: 0.1 });
        break;

      default:
        break;
    }
  } catch {
    // Fail quietly if Web Audio is restricted
  }
}

export function resumeSfxContext() {
  getContext();
}

