// Music for the Christmas finale.
// If you put a song at assets/finale-music.mp3 (or .m4a, what iTunes gives you) it plays that (the file is git-ignored: only use music
// you have the right to play, and don't publish someone else's song with the app).
// Without the file, a little music box plays "Silent Night" (Gruber, 1818, public domain).
// Browsers only allow sound after a tap, so play() may return false until the next tap.

const FILES = ['assets/finale-music.mp3', 'assets/finale-music.m4a'];

// Silent Night in C, 6/8. Each note: [name, length in eighth notes].
export const SILENT_NIGHT = [
  ['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6], ['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6],
  ['D5', 4], ['D5', 2], ['B4', 6], ['C5', 4], ['C5', 2], ['G4', 6],
  ['A4', 4], ['A4', 2], ['C5', 3], ['B4', 1], ['A4', 2], ['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6],
  ['A4', 4], ['A4', 2], ['C5', 3], ['B4', 1], ['A4', 2], ['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6],
  ['D5', 4], ['D5', 2], ['F5', 3], ['D5', 1], ['B4', 2], ['C5', 6], ['E5', 6],
  ['C5', 3], ['G4', 1], ['E4', 2], ['G4', 3], ['F4', 1], ['D4', 2], ['C4', 12],
];
// One bass note per bar (6 eighths).
export const SILENT_NIGHT_BASS = ['C', 'C', 'C', 'C', 'G', 'G', 'C', 'C', 'F', 'F', 'C', 'C', 'F', 'F', 'C', 'C', 'G', 'G', 'C', 'C', 'C', 'G', 'C', 'C'];

const STEPS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
// 'A4' → 440 Hz. Pure, so tests can check it.
export function noteFreq(name) {
  const semis = STEPS[name[0]] + (Number(name.slice(1)) - 4) * 12 - 9;
  return 440 * 2 ** (semis / 12);
}

const EIGHTH = 0.34; // seconds
let audio = null, fileIndex = 0, box = null, playing = false;
export let userOff = false; // the listener turned the music off on purpose
const subs = new Set();
const setPlaying = (v) => { playing = v; subs.forEach((f) => f(v)); };

function fadeAudio(el, to, ms, done) {
  const from = el.volume, start = performance.now();
  const step = (now) => {
    const k = Math.min((now - start) / ms, 1);
    el.volume = from + (to - from) * k;
    if (k < 1) requestAnimationFrame(step); else done?.();
  };
  requestAnimationFrame(step);
}

// Tries each file name in turn; returns false when none of them exists.
async function playFile() {
  while (fileIndex < FILES.length) {
    audio ??= Object.assign(new Audio(FILES[fileIndex]), { loop: true, volume: 0 });
    try {
      await audio.play();
      fadeAudio(audio, 0.75, 2500);
      return true;
    } catch (err) {
      if (err.name === 'NotAllowedError') throw err; // blocked until a tap: try again later
      fileIndex += 1;                                 // this file isn't there: try the next one
      audio = null;
    }
  }
  return false; // no file: use the music box
}

// ---------- the music box ----------
function tine(ctx, out, freq, t, vol) {
  const env = ctx.createGain();
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(vol, t + 0.006);
  env.gain.exponentialRampToValueAtTime(0.0008, t + 2.4);
  env.connect(out);
  for (const [mult, amp] of [[1, 1], [2, 0.22], [4.2, 0.06]]) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq * mult;
    g.gain.value = amp;
    osc.connect(g).connect(env);
    osc.start(t);
    osc.stop(t + 2.5);
  }
}

function scheduleSong(b, start) {
  let t = start;
  for (const [name, len] of SILENT_NIGHT) {
    tine(b.ctx, b.out, noteFreq(name), t, 0.22);
    t += len * EIGHTH;
  }
  SILENT_NIGHT_BASS.forEach((n, bar) => tine(b.ctx, b.out, noteFreq(`${n}3`), start + bar * 6 * EIGHTH, 0.1));
  return t - start;
}

async function startBox() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  const ctx = new AC();
  if (ctx.state !== 'running') await Promise.race([ctx.resume(), new Promise((r) => setTimeout(r, 300))]);
  if (ctx.state !== 'running') { ctx.close(); return false; } // blocked until a tap
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 2);
  // a soft echo so it sounds like it's playing in a snowy room
  const delay = ctx.createDelay();
  const feedback = ctx.createGain();
  const wet = ctx.createGain();
  delay.delayTime.value = EIGHTH * 1.5;
  feedback.gain.value = 0.32;
  wet.gain.value = 0.3;
  master.connect(ctx.destination);
  master.connect(delay);
  delay.connect(feedback).connect(delay);
  delay.connect(wet).connect(ctx.destination);
  box = { ctx, out: master, timer: 0 };
  const loop = () => {
    const len = scheduleSong(box, ctx.currentTime + 0.2);
    box.timer = setTimeout(loop, (len + 3) * 1000);
  };
  loop();
  return true;
}

function stopBox() {
  if (!box) return;
  const b = box;
  box = null;
  clearTimeout(b.timer);
  b.out.gain.cancelScheduledValues(b.ctx.currentTime);
  b.out.gain.setValueAtTime(b.out.gain.value, b.ctx.currentTime);
  b.out.gain.linearRampToValueAtTime(0, b.ctx.currentTime + 1);
  setTimeout(() => b.ctx.close(), 1200);
}

export const music = {
  get playing() { return playing; },
  get userOff() { return userOff; },
  onChange(f) { subs.add(f); return () => subs.delete(f); },
  // Returns true if music is now playing; false if the browser wants a tap first.
  async play() {
    if (playing) return true;
    try {
      const ok = (await playFile()) || (await startBox());
      setPlaying(ok);
      return ok;
    } catch {
      setPlaying(false);
      return false;
    }
  },
  stop() {
    if (!playing) return;
    setPlaying(false);
    if (audio) { const el = audio; fadeAudio(el, 0, 900, () => el.pause()); }
    stopBox();
  },
  toggle() {
    if (playing) { userOff = true; this.stop(); return Promise.resolve(false); }
    userOff = false;
    return this.play();
  },
};
