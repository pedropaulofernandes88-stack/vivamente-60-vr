export const questions = [
  {id:'rug',label:'Há tapete solto, dobrado ou que desliza?',action:'Avaliar retirada ou fixação adequada do tapete.'},
  {id:'obstacle',label:'Há fios, objetos ou móveis atrapalhando a passagem?',action:'Reorganizar a passagem com ajuda, sem criar outro obstáculo.'},
  {id:'light',label:'Há iluminação insuficiente no trajeto?',action:'Revisar iluminação e acesso aos interruptores, inclusive à noite.'},
  {id:'floor',label:'Há piso irregular, molhado ou com escorregamento relatado?',action:'Revisar a superfície. Material antiderrapante deve ser compatível e instalado adequadamente.'},
  {id:'support',label:'Há necessidade de apoio/barra/corrimão ainda não avaliada?',action:'Solicitar avaliação de apoio e instalação por pessoa qualificada.'},
  {id:'corner',label:'Há quina ou móvel no trajeto com risco de colisão relatado?',action:'Revisar posição do móvel e a circulação; não inferir risco de queda só pela presença da quina.'}
];
export const rooms=['Sala','Quarto','Banheiro','Cozinha','Corredor / escada'];
export const validAnswer = value => ['unknown','yes','no','review'].includes(value);
export function summarize(answers={}) {
  const values=questions.map(q=>validAnswer(answers[q.id])?answers[q.id]:'unknown');
  const flagged=values.filter(v=>v==='yes').length,unknown=values.filter(v=>v==='unknown').length,review=values.filter(v=>v==='review').length;
  return {flagged,unknown,review,status:flagged?'Achados relatados':unknown?'Avaliação incompleta':review?'Correções a revisar':'Sem achados relatados neste checklist'};
}
export function report(records){return {schemaVersion:1,type:'manual-home-review',createdAt:new Date().toISOString(),automatedDetection:false,safetyCertification:false,rooms:rooms.map(room=>({room,answers:Object.fromEntries(questions.map(q=>[q.id,validAnswer(records[room]?.[q.id])?records[room][q.id]:'unknown'])),...summarize(records[room])}))};}
