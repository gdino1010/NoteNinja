// Short interface effects, generated locally without audio downloads.
const cues = {
  correct: { type: "sine", from: 880, to: 1250, duration: 0.14, volume: 0.22 },
  wrong: { type: "triangle", from: 170, to: 95, duration: 0.22, volume: 0.22 },
  start: { type: "sine", from: 450, to: 1000, duration: 0.2, volume: 0.2 },
  finish: { type: "sine", from: 1300, to: 650, duration: 0.45, volume: 0.2 },
};

let enabled = true;
let context;
let output;

export function setSoundEnabled(value) {
  enabled = value;
  // Also silence any effect that is already playing or scheduled.
  if (output) output.gain.value = enabled ? 0.25 : 0;
}

export async function playSound(name, delay = 0) {
  if (!enabled || document.hidden || !cues[name]) return;
  try {
    // Create/resume only from a user action, to respect browser autoplay rules.
    if (!context) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      context = new AudioContext();
      output = context.createGain();
      output.gain.value = 0.25;
      output.connect(context.destination);
    }
    if (context.state === "suspended") await context.resume();
    if (!enabled || document.hidden || context.state !== "running") return;

    const cue = cues[name];
    const start = context.currentTime + delay;
    const end = start + cue.duration;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = cue.type;
    oscillator.frequency.setValueAtTime(cue.from, start);
    oscillator.frequency.exponentialRampToValueAtTime(cue.to, end);
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(cue.volume, start + 0.01);
    envelope.gain.exponentialRampToValueAtTime(0.001, end);
    oscillator.connect(envelope);
    envelope.connect(output);
    oscillator.onended = () => {
      oscillator.disconnect();
      envelope.disconnect();
    };
    oscillator.start(start);
    oscillator.stop(end);
  } catch {
    // Audio support or permission failures must never interrupt the exercise.
  }
}
