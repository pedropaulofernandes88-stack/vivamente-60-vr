// Original synthesized demonstration; no recordings or remote services.
export function createDemoUrl() {
  const rate=22050, notes=[261.63,329.63,392,329.63,293.66,349.23,440,349.23,329.63,392,523.25,392,293.66,349.23,261.63,0];
  const samples=rate*notes.length, buffer=new ArrayBuffer(44+samples*2), view=new DataView(buffer);
  const text=(offset,value)=>[...value].forEach((c,i)=>view.setUint8(offset+i,c.charCodeAt(0)));
  text(0,'RIFF');view.setUint32(4,36+samples*2,true);text(8,'WAVE');text(12,'fmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,rate,true);view.setUint32(28,rate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);text(36,'data');view.setUint32(40,samples*2,true);
  for(let i=0;i<samples;i++){const t=(i%rate)/rate,envelope=Math.min(1,t*30)*Math.max(0,1-t);view.setInt16(44+i*2,Math.round(Math.sin(2*Math.PI*notes[Math.floor(i/rate)]*t)*envelope*9000),true);}
  return URL.createObjectURL(new Blob([buffer],{type:'audio/wav'}));
}
