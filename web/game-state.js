export const Phase = Object.freeze({ IDLE: 'idle', SHOWING: 'showing', INPUT: 'input', PAUSED: 'paused', COMPLETE: 'complete' });
export class MemoryRound {
  constructor({ length = 3, random = Math.random } = {}) {
    this.length = Math.max(2, Math.min(5, Math.trunc(Number(length)) || 3));
    this.random = random;
    this.reset();
  }
  start(sequence, now = performance.now()) {
    const values = sequence ? [...sequence] : Array.from({ length: this.length }, () => Math.floor(this.random() * 4));
    if (values.length < 2 || values.length > 5 || values.some(v => !Number.isInteger(v) || v < 0 || v > 3)) throw new Error('Sequência inválida');
    this.reset(); this.sequence = values; this.phase = Phase.SHOWING; this.runningSince = now;
    return [...values];
  }
  beginInput() { if (this.phase !== Phase.SHOWING) return false; this.phase = Phase.INPUT; return true; }
  pause(now = performance.now()) {
    if (![Phase.SHOWING, Phase.INPUT].includes(this.phase)) return false;
    this.accrue(now); this.pausedFrom = this.phase; this.phase = Phase.PAUSED; this.pauseCount++; return true;
  }
  resume(now = performance.now()) {
    if (this.phase !== Phase.PAUSED) return false;
    this.phase = this.pausedFrom; this.runningSince = now; return true;
  }
  replay() { if (this.phase !== Phase.INPUT) return false; this.phase = Phase.SHOWING; this.repeatCount++; return true; }
  accrue(now) { if (this.runningSince !== null) this.activeMs += Math.max(0, now - this.runningSince); this.runningSince = null; }
  select(value, now = performance.now()) {
    if (this.phase !== Phase.INPUT || !Number.isInteger(value) || value < 0 || value > 3) return { accepted: false, correct: false, completed: false };
    this.attempts++;
    if (value !== this.sequence[this.cursor]) { this.mistakes++; return { accepted: true, correct: false, completed: false }; }
    this.correct++; this.cursor++;
    const completed = this.cursor === this.sequence.length;
    if (completed) { this.accrue(now); this.phase = Phase.COMPLETE; }
    return { accepted: true, correct: true, completed };
  }
  snapshot(now = performance.now()) {
    const activeMs = this.activeMs + (this.runningSince === null ? 0 : Math.max(0, now - this.runningSince));
    return { phase: this.phase, sequence: [...this.sequence], cursor: this.cursor, attempts: this.attempts, correct: this.correct, mistakes: this.mistakes, activeMs: Math.round(activeMs), pauseCount: this.pauseCount, repeatCount: this.repeatCount, completed: this.phase === Phase.COMPLETE };
  }
  reset() {
    this.sequence = []; this.cursor = this.mistakes = this.correct = this.attempts = this.activeMs = this.pauseCount = this.repeatCount = 0;
    this.runningSince = null; this.pausedFrom = null; this.phase = Phase.IDLE;
  }
}
