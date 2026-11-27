export function createSpeaker(statusElement) {
  let selectedVoice;
  const supported = 'speechSynthesis' in window;
  function localVoice() {
    if (!supported) return null;
    const voices = speechSynthesis.getVoices().filter(v=>v.localService);
    return voices.find(v=>v.lang.startsWith('pt')) || null;
  }
  function stop(){if(supported)speechSynthesis.cancel();statusElement.textContent='Leitura interrompida.';}
  function speak(text){
    selectedVoice=localVoice();
    if(!selectedVoice){statusElement.textContent='Nenhuma voz local em português disponível. Instale uma voz no sistema ou use seu leitor de tela. Nenhum texto foi enviado.';return false;}
    speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(text);
    utterance.voice=selectedVoice;utterance.lang=selectedVoice.lang;utterance.rate=.9;
    utterance.onstart=()=>{statusElement.textContent='Lendo em voz alta…';};
    utterance.onend=()=>{statusElement.textContent='Leitura concluída.';};
    utterance.onerror=()=>{statusElement.textContent='Não foi possível concluir a leitura.';};
    speechSynthesis.speak(utterance);return true;
  }
  window.addEventListener('pagehide',()=>{if(supported)speechSynthesis.cancel();});
  return {speak,stop};
}
