import { MemoryRound, Phase } from './game-state.js';
import { SessionStore } from './session-store.js';
import { createDemoUrl } from './audio-demo.js';

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const id=()=>crypto.randomUUID(), sessionId=id();
let storage;try{storage=localStorage;}catch{}
const store=new SessionStore(storage);
let round=new MemoryRound(), roundMeta=null, activeView='garden';
let showIndex=0, showStep='lead', remaining=700, lastFrame=performance.now(), roundPace=850;
const audio=new Audio();audio.preload='metadata';audio.hidden=true;audio.id='session-audio';document.body.append(audio);
let tracks=[], trackIndex=0, vinylMeta=null, vinylActive=0, vinylSince=null, vinylPauses=0, vinylPlays=0, playbackRequest=0;

function metadata(experienceId){return {schemaVersion:1,sessionId,roundId:id(),experienceId,startedAt:new Date().toISOString()};}
function message(value,status){$('#garden-instruction').textContent=value;$('#garden-status').textContent=status;}
function flowersOff(){$$('.flower').forEach(f=>f.classList.remove('active','success','mistake'));}
function controls(){
  const active=[Phase.SHOWING,Phase.INPUT,Phase.PAUSED].includes(round.phase);
  $('#start-round').disabled=active;$('#pause-round').disabled=!active;$('#repeat-round').disabled=round.phase!==Phase.INPUT;
  $('#pause-round').textContent=round.phase===Phase.PAUSED?'Retomar':'Pausar';
  $('#difficulty').disabled=$('#pace').disabled=active;
  $$('.flower').forEach(f=>f.setAttribute('aria-disabled',String(round.phase!==Phase.INPUT)));
}
function startRound(){
  if([Phase.SHOWING,Phase.INPUT,Phase.PAUSED].includes(round.phase))return;
  round=new MemoryRound({length:Number($('#difficulty').value)});round.start();
  roundMeta={...metadata('jardim_memoria'),pace:$('#pace').value==='850'?'calmo':'lento'};
  roundPace=Number($('#pace').value);showIndex=0;showStep='lead';remaining=700;flowersOff();
  message('Observe as flores e seus números. Depois, repita a ordem.','Observando');controls();
}
function tick(time){
  const delta=Math.max(0,time-lastFrame);lastFrame=time;
  if(round.phase===Phase.SHOWING){
    remaining-=delta;
    if(remaining<=0){
      flowersOff();
      if(showStep==='lit'){showIndex++;showStep='gap';remaining=400;}
      else if(showIndex>=round.sequence.length){round.beginInput();message(`Sua vez. Escolha a flor ${round.cursor+1} de ${round.sequence.length} da sequência.`,'Sua vez');controls();}
      else{$(`[data-flower="${round.sequence[showIndex]}"]`).classList.add('active');showStep='lit';remaining=roundPace;message(`Observe: flor ${round.sequence[showIndex]+1}.`,'Observando');}
    }
  }
  requestAnimationFrame(tick);
}
function recordGarden(reason){
  if(!roundMeta)return;
  const s=round.snapshot();
  store.add({...roundMeta,endedAt:new Date().toISOString(),activeDurationMs:s.activeMs,pauseCount:s.pauseCount,completed:s.completed,endReason:reason,sequenceLength:s.sequence.length,attemptCount:s.attempts,correctSelections:s.correct,incorrectSelections:s.mistakes,repeatCount:s.repeatCount});
  roundMeta=null;renderMetrics();
}
function chooseFlower(value){
  const result=round.select(value);if(!result.accepted)return;
  flowersOff();
  if(result.completed){recordGarden('completed');message('Sequência concluída. Faça uma pausa ou comece outra rodada.','Concluído');}
  else message(result.correct?`Acertou. Agora escolha a flor ${round.cursor+1} de ${round.sequence.length} da sequência.`:'Tudo bem. Tente a mesma etapa novamente ou use Repetir sequência.','Sua vez');
  controls();
}
function pauseRound(){
  if(round.phase===Phase.PAUSED){round.resume();if(round.phase===Phase.SHOWING){message('Continue observando a sequência.','Observando');if(showStep==='lit')$(`[data-flower="${round.sequence[showIndex]}"]`).classList.add('active');}else message(`Sua vez. Continue na etapa ${round.cursor+1}.`,'Sua vez');}
  else if(round.pause()){flowersOff();message('Atividade pausada. Retome quando estiver confortável.','Pausado');}
  controls();
}
function resetRound(reason='ended_by_person'){recordGarden(reason);round.reset();flowersOff();message('Ajuste a atividade e escolha “Começar”.','Pronto');controls();}
function repeatRound(){if(round.replay()){showIndex=0;showStep='lead';remaining=700;flowersOff();message('Observe novamente. Seus acertos já feitos serão preservados.','Observando');controls();}}

function ensureDemo(){if(!tracks.length)tracks.push({name:'Melodia de demonstração',url:createDemoUrl(),demo:true});}
function renderTrack(){
  $('#track-name').textContent=tracks[trackIndex]?.name||'Melodia de demonstração';
  $('#track-note').textContent=tracks[trackIndex]?.demo===false?'Arquivo local — não enviado':'Áudio sintético local · 16 segundos';
}
function vinylState(status){
  const playing=!audio.paused&&!audio.ended;
  $('#record').classList.toggle('spinning',playing);
  $('#play-track').textContent=playing?'Pausar':(audio.currentTime>0&&!audio.ended?'Retomar':'Ouvir');
  $('#vinyl-status').textContent=status||(playing?'Tocando':'Em pausa');
}
function accrueVinyl(){if(vinylSince!==null){vinylActive+=Math.max(0,performance.now()-vinylSince);vinylSince=null;}}
function pauseVinyl(){playbackRequest++;if(!audio.paused){audio.pause();accrueVinyl();vinylPauses++;}vinylState();}
async function playPauseTrack(){
  if(!audio.paused){pauseVinyl();return;}
  ensureDemo();const track=tracks[trackIndex];if(audio.src!==track.url){audio.src=track.url;}audio.volume=Number($('#volume').value)/100;
  const request=++playbackRequest;$('#play-track').disabled=true;
  try{
    await audio.play();
    if(request!==playbackRequest){audio.pause();return;}
    if(!vinylMeta)vinylMeta=metadata('sala_vinil');vinylPlays++;vinylSince=performance.now();vinylState('Tocando');
  }catch{vinylState('Não foi possível tocar');$('#track-note').textContent='Escolha outro arquivo de áudio compatível.';}
  finally{$('#play-track').disabled=false;}
}
function stopVinyl(reason='ended_by_person'){
  playbackRequest++;audio.pause();accrueVinyl();
  if(vinylMeta){store.add({...vinylMeta,endedAt:new Date().toISOString(),activeDurationMs:Math.round(vinylActive),pauseCount:vinylPauses,completed:reason==='completed',endReason:reason,sequenceLength:null,pace:null,attemptCount:null,correctSelections:null,incorrectSelections:null,playCount:vinylPlays,stopCount:reason==='ended_by_person'?1:0});renderMetrics();}
  vinylMeta=null;vinylActive=vinylPauses=vinylPlays=0;audio.currentTime=0;vinylState(reason==='completed'?'Faixa concluída':'Encerrado');
}
function changeTrack(step){stopVinyl('navigation');ensureDemo();trackIndex=(trackIndex+step+tracks.length)%tracks.length;audio.removeAttribute('src');renderTrack();}
audio.addEventListener('ended',()=>stopVinyl('completed'));
audio.addEventListener('error',()=>{if(vinylMeta)stopVinyl('ended_by_person');vinylState('Áudio indisponível');});

function renderMetrics(){
  $('#metrics-empty').hidden=store.rows.length>0;$('#metrics-data').hidden=!store.rows.length;
  $('#metrics-data').replaceChildren();
  for(const s of store.rows){
    const article=document.createElement('article');article.className='metric-row';
    const heading=document.createElement('div'),title=document.createElement('b'),detail=document.createElement('small');
    title.textContent=s.experienceId==='jardim_memoria'?'Jardim da Memória':'Sala de Vinil';
    detail.textContent=`${s.completed?'Concluída':'Encerrada'} · ${new Date(s.startedAt).toLocaleString('pt-BR')}`;
    heading.append(title,detail);article.append(heading);
    const values=[`${Math.round(s.activeDurationMs/1000)}s ativos`,...(s.experienceId==='jardim_memoria'?[`${s.attemptCount} tentativas`,`${s.correctSelections} acertos`,`${s.incorrectSelections} erros`]:[`${s.playCount} reproduções`,`${s.pauseCount} pausas`])];
    for(const value of values){const span=document.createElement('span');span.textContent=value;article.append(span);}
    $('#metrics-data').append(article);
  }
  $('#save-opt-in').checked=store.enabled;$('#storage-status').textContent=store.error||'Até 200 registros locais. Nenhum dado é enviado.';
}
function showView(view){
  if(!['garden','vinyl'].includes(view))return;
  if(view===activeView)return;
  if(activeView==='garden')resetRound('navigation');else stopVinyl('navigation');
  activeView=view;
  $$('.experience').forEach(s=>{s.hidden=s.id!==view;s.classList.toggle('active',s.id===view);});
  $$('.nav-card').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);b.setAttribute('aria-pressed',String(b.dataset.view===view));});
}
function navigateView(view){
  showView(view);
  const heading=$(`#${view} h1`);
  heading.tabIndex=-1;
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:'start',behavior:'instant'});
}
$$('.nav-card').forEach(b=>b.addEventListener('click',()=>{
  const view=b.dataset.view;
  history.pushState(null,'',`#${view}`);
  navigateView(view);
}));
window.addEventListener('hashchange',()=>{
  const view=location.hash.slice(1);
  if(['garden','vinyl'].includes(view))navigateView(view);
});
showView(location.hash.slice(1));
$('#start-round').addEventListener('click',startRound);$('#pause-round').addEventListener('click',pauseRound);$('#repeat-round').addEventListener('click',repeatRound);$('#reset-round').addEventListener('click',()=>resetRound());
$$('.flower').forEach(f=>f.addEventListener('click',()=>chooseFlower(Number(f.dataset.flower))));
$('#play-track').addEventListener('click',playPauseTrack);$('#stop-track').addEventListener('click',()=>stopVinyl());
$('#previous-track').addEventListener('click',()=>changeTrack(-1));$('#next-track').addEventListener('click',()=>changeTrack(1));
$('#volume').addEventListener('input',e=>{audio.volume=e.target.value/100;$('#volume-output').textContent=`${e.target.value}%`;});
$('#audio-upload').addEventListener('change',e=>{
  const files=[...e.target.files];stopVinyl('navigation');ensureDemo();
  let rejected=0;
  for(const file of files){if(tracks.length>=21||!file.type.startsWith('audio/')||file.size>25*1024*1024){rejected++;continue;}tracks.push({name:file.name.replace(/\.[^.]+$/,''),url:URL.createObjectURL(file),demo:false});}
  if(tracks.length>1)trackIndex=tracks.length-1;audio.removeAttribute('src');renderTrack();
  if(rejected)$('#track-note').textContent='Alguns arquivos não foram aceitos: limite de 20 áudios, 25 MB cada.';e.target.value='';
});
$('#apply-profile').addEventListener('click',()=>{const name=$('#room-name').value.trim(),prompt=$('#room-prompt').value.trim();$('#vinyl-title').textContent=name||'Minha sala de vinil';$('#vinyl-prompt').textContent=prompt||'Que música faz parte da sua história?';document.documentElement.style.setProperty('--room-color',$('#room-color').value);});
$('#reset-profile').addEventListener('click',()=>{$('#room-name').value=$('#room-prompt').value='';$('#room-color').value='#274a40';$('#apply-profile').click();});
$('#save-opt-in').addEventListener('change',e=>{store.setEnabled(e.target.checked);renderMetrics();});
$('#clear-data').addEventListener('click',()=>{store.clear();renderMetrics();});
$('#export-data').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(store.export(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='vivamente-sessoes.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
document.addEventListener('keydown',event=>{if(event.repeat||event.target.matches('input,select,textarea,button,summary'))return;if(event.code==='Space'){event.preventDefault();if(activeView==='garden')pauseRound();else playPauseTrack();}if(activeView==='garden'&&/^[1-4]$/.test(event.key))chooseFlower(Number(event.key)-1);});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if([Phase.INPUT,Phase.SHOWING].includes(round.phase))pauseRound();pauseVinyl();}});
window.addEventListener('pagehide',()=>{recordGarden('page_hidden');round.reset();stopVinyl('page_hidden');});
renderMetrics();renderTrack();controls();requestAnimationFrame(tick);
