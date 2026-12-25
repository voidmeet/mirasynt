/** Soft wooden clicks, made in the browser. Only ever played in answer to a visitor moving a block. */
let ctx: AudioContext | null = null;
let muted = false;
const KEY = "mirasynt-sound";

try {
  muted = localStorage.getItem(KEY) === "off";
} catch {
  /* storage can be blocked: sound just starts on */
}

export const isMuted = () => muted;
export function setMuted(v: boolean) {
  muted = v;
  try {
    localStorage.setItem(KEY, v ? "off" : "on");
  } catch {
    /* not remembered, still applied */
  }
}

/** strength 0–1, pitch around 1, delay in seconds. */
export function click(strength = 0.6, pitch = 1, delay = 0) {
  if (muted) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const t = ctx.currentTime + delay;
    const out = ctx.createGain();
    out.gain.value = Math.min(1, strength) * 0.22;
    out.connect(ctx.destination);
    for (const [f, len, level] of [[410, 0.055, 1], [980, 0.028, 0.45], [175, 0.09, 0.5]] as const) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.setValueAtTime(f * pitch * 1.12, t);
      o.frequency.exponentialRampToValueAtTime(f * pitch, t + 0.02);
      g.gain.setValueAtTime(level, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      o.connect(g).connect(out);
      o.start(t);
      o.stop(t + len + 0.01);
    }
  } catch {
    /* no audio available */
  }
}
