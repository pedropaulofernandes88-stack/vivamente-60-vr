const KEY = 'vivamente-sessions-v1';
const reasons = new Set(['completed','ended_by_person','navigation','reset','page_hidden']);
const count = n => Number.isSafeInteger(n) && n >= 0;
export function validSession(s) {
  if (!s || s.schemaVersion !== 1 || !['jardim_memoria','sala_vinil'].includes(s.experienceId) || typeof s.roundId !== 'string' || !/^[a-zA-Z0-9-]{1,80}$/.test(s.roundId)) return false;
  if (typeof s.sessionId !== 'string' || !/^[a-zA-Z0-9-]{1,80}$/.test(s.sessionId)) return false;
  if (!Number.isFinite(Date.parse(s.startedAt)) || !Number.isFinite(Date.parse(s.endedAt)) || !count(s.activeDurationMs) || !count(s.pauseCount) || !reasons.has(s.endReason) || typeof s.completed !== 'boolean') return false;
  if (s.experienceId === 'sala_vinil') return s.attemptCount === null && s.correctSelections === null && s.incorrectSelections === null && s.sequenceLength === null && s.pace === null && count(s.playCount) && count(s.stopCount);
  return count(s.sequenceLength) && s.sequenceLength >= 2 && s.sequenceLength <= 5 && ['calmo','lento'].includes(s.pace) && count(s.attemptCount) && count(s.correctSelections) && count(s.incorrectSelections) && count(s.repeatCount) && s.attemptCount === s.correctSelections + s.incorrectSelections && s.correctSelections <= s.sequenceLength && (!s.completed || s.correctSelections === s.sequenceLength);
}
const fields = ['schemaVersion','sessionId','roundId','experienceId','startedAt','endedAt','activeDurationMs','pauseCount','completed','endReason','sequenceLength','pace','attemptCount','correctSelections','incorrectSelections','repeatCount','playCount','stopCount'];
export function cleanSession(s) { return Object.fromEntries(fields.filter(k => Object.hasOwn(s,k)).map(k => [k,s[k]])); }
export class SessionStore {
  constructor(storage) {
    this.storage = storage; this.rows = []; this.enabled = false; this.error = '';
    try {
      const raw = storage?.getItem(KEY);
      if (raw && raw.length <= 2_000_000) {
        const saved = JSON.parse(raw);
        if (saved.enabled === true && Array.isArray(saved.rows)) {
          this.enabled = true; const ids = new Set();
          this.rows = saved.rows.filter(validSession).filter(r => !ids.has(r.roundId) && ids.add(r.roundId)).slice(0,200).map(cleanSession);
        }
      }
    } catch { this.error = 'Armazenamento indisponível. Os registros ficam somente nesta tela.'; }
  }
  persist() {
    try {
      if (this.enabled) this.storage?.setItem(KEY,JSON.stringify({enabled:true,rows:this.rows}));
      else this.storage?.removeItem(KEY);
    } catch { this.enabled = false; this.error = 'Não foi possível salvar. Exporte os registros para guardá-los.'; }
  }
  add(row) {
    if (!validSession(row) || this.rows.some(s => s.roundId === row.roundId)) return false;
    this.rows.unshift(cleanSession(row)); this.rows = this.rows.slice(0,200); this.persist(); return true;
  }
  setEnabled(value) { this.enabled = value; this.persist(); }
  clear() { this.rows = []; this.enabled = false; this.persist(); }
  export() { return {schemaVersion:1,exportedAt:new Date().toISOString(),records:this.rows.map(cleanSession)}; }
}
