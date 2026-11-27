import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MemoryRound, Phase } from '../game-state.js';
import { SessionStore, validSession } from '../session-store.js';
test('tempo inclui apresentação e exclui pausa inclusive relógio zero', () => {
  const r = new MemoryRound(); r.start([0,1],0); r.pause(100); assert.equal(r.snapshot(999).activeMs,100);
  r.resume(1000); r.beginInput(); r.select(0,1100); r.select(1,1200);
  assert.equal(r.snapshot(5000).activeMs,300); assert.equal(r.phase,Phase.COMPLETE); assert.equal(r.select(1,5000).accepted,false);
});
test('apresentação e pausa bloqueiam seleção; erro não avança; repetição preserva progresso', () => {
  const r = new MemoryRound(); r.start([0,1],0); assert.equal(r.select(0).accepted,false); r.beginInput(); r.pause(50);
  assert.equal(r.select(0).accepted,false); r.resume(100); r.select(3,120); assert.equal(r.cursor,0); assert.equal(r.mistakes,1);
  r.select(0,130); r.replay(); assert.equal(r.cursor,1); assert.equal(r.repeatCount,1); r.beginInput(); r.select(1,140); assert.equal(r.attempts,3); assert.equal(r.correct,2);
});
test('reset, entrada inválida e cópia defensiva', () => {
  const r = new MemoryRound(); const input=[0,1]; r.start(input,0); input[0]=3;
  assert.equal(r.snapshot().sequence[0],0); r.reset(); assert.equal(r.phase,Phase.IDLE); assert.throws(()=>r.start([])); assert.throws(()=>r.start([0,NaN]));
});
const row={schemaVersion:1,sessionId:'session-1',roundId:'round-1',experienceId:'jardim_memoria',startedAt:'2026-10-27T18:00:00Z',endedAt:'2026-10-27T18:01:00Z',activeDurationMs:2000,pauseCount:1,completed:true,endReason:'completed',sequenceLength:2,pace:'calmo',attemptCount:3,correctSelections:2,incorrectSelections:1,repeatCount:0};
function memoryStorage(){const values=new Map();return {getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};}
test('métricas opt-in, recarga, deduplicação e apagar', () => {
  const storage=memoryStorage(),s=new SessionStore(storage); s.add(row); assert.equal(new SessionStore(storage).rows.length,0); s.setEnabled(true);
  assert.equal(new SessionStore(storage).rows.length,1); assert.equal(s.add(row),false); s.clear(); assert.equal(new SessionStore(storage).rows.length,0); assert.equal(s.enabled,false);
});
test('métricas inválidas rejeitadas; export não contém campos extras', () => {
  assert.equal(validSession({...row,attemptCount:99}),false); const s=new SessionStore(memoryStorage()); s.add({...row,personalName:'not exported'}); assert.equal('personalName' in s.export().records[0],false);
});
