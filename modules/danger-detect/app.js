import {questions,rooms,summarize,report} from './model.js';
const $=s=>document.querySelector(s);let records={},current=rooms[0];
function render(){
  $('#room-title').textContent=current;$('#rooms').replaceChildren();$('#questions').replaceChildren();
  for(const room of rooms){const b=document.createElement('button');b.textContent=room;b.setAttribute('aria-pressed',String(room===current));b.addEventListener('click',()=>{current=room;render();});$('#rooms').append(b);}
  for(const q of questions){const label=document.createElement('label'),select=document.createElement('select');label.textContent=q.label;select.id=q.id;
    for(const [value,text] of [['unknown','Não avaliado / não sei'],['yes','Sim, observado ou relatado'],['no','Não observado nesta vistoria'],['review','Correção relatada — precisa revisão']]){const option=document.createElement('option');option.value=value;option.textContent=text;select.append(option);}
    select.value=records[current]?.[q.id]||'unknown';select.addEventListener('change',()=>{records[current]??={};records[current][q.id]=select.value;summary();});label.append(select);$('#questions').append(label);}
  summary();
}
function summary(){const s=summarize(records[current]);$('#status').textContent=s.status;$('#counts').textContent=`${s.flagged} achados · ${s.unknown} não avaliados`;$('#findings').replaceChildren();
  for(const q of questions){const value=records[current]?.[q.id];if(!['yes','review'].includes(value))continue;const article=document.createElement('div');article.className='finding';const title=document.createElement('b'),text=document.createElement('p');title.textContent=q.label;text.textContent=value==='review'?'Correção relatada. Conferir novamente antes de encerrar este item.':q.action;article.append(title,text);$('#findings').append(article);}}
$('#clear').addEventListener('click',()=>{records={};render();$('#feedback').textContent='Vistoria em memória limpa.';});
$('#export').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(report(records),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='vistoria-manual.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('#feedback').textContent='Cópia local solicitada. Nenhum dado foi enviado.';});render();
