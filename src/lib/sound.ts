// Press sounds, made in the browser so there is nothing to download.
const KEY = "noted:quiet";
let ctx: AudioContext | null = null;

export const isQuiet = () => { try { return localStorage.getItem(KEY) === "1"; } catch { return false; } };
export const setQuiet = (q: boolean) => { try { localStorage.setItem(KEY, q ? "1" : "0"); } catch {} };

// Browsers only allow sound after a press, so the first call must come from one.
function audio() {
  if (isQuiet() || typeof AudioContext === "undefined") return null;
  ctx ??= new AudioContext();
  void ctx.resume();
  return ctx;
}

function noise(a: AudioContext, secs: number, from: number, to: number, loud: number) {
  const buf = a.createBuffer(1, Math.ceil(a.sampleRate * secs), a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource(), band = a.createBiquadFilter(), gain = a.createGain(), t = a.currentTime;
  src.buffer = buf;
  band.type = "bandpass";
  band.frequency.setValueAtTime(from, t);
  band.frequency.linearRampToValueAtTime(to, t + secs);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(loud, t + secs * 0.2);
  gain.gain.linearRampToValueAtTime(0, t + secs);
  src.connect(band).connect(gain).connect(a.destination);
  src.start();
}

export function rollerSound() { const a = audio(); if (a) noise(a, 1, 260, 700, 0.22); }
export function rubSound() { const a = audio(); if (a) noise(a, 0.14, 1800, 2600, 0.07); }
export function stampSound() {
  const a = audio();
  if (!a) return;
  const osc = a.createOscillator(), gain = a.createGain(), t = a.currentTime;
  osc.frequency.setValueAtTime(130, t);
  osc.frequency.exponentialRampToValueAtTime(45, t + 0.16);
  gain.gain.setValueAtTime(0.5, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
  osc.connect(gain).connect(a.destination);
  osc.start();
  osc.stop(t + 0.23);
  noise(a, 0.05, 900, 400, 0.25);
}
