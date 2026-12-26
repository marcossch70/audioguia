(()=>{
'use strict';
const $=id=>document.getElementById(id), bar=$('ag-bar'), status=$('ag-status'), read=$('ag-read'), stop=$('ag-stop'), pause=$('ag-pause'), sign=$('ag-sign');
const synth=window.speechSynthesis;
let seq=0, current, paused=false;
function finish(msg){
 seq++;current=null;paused=false;pause.textContent='Pausar';pause.hidden=stop.hidden=true;read.disabled=false;status.textContent=msg;
}
function cancel(){finish('Leitura encerrada.');synth?.cancel()}
const players=[...document.querySelectorAll('audio,video')];
players.forEach(a=>a.addEventListener('play',()=>{if(current)cancel();players.forEach(b=>{if(a!==b)b.pause()})}));
if(read&&synth&&window.SpeechSynthesisUtterance){
 read.hidden=false;
 read.onclick=()=>{
 const parts=[...document.querySelectorAll('h1,h2,h3,main p,.ag-note,main li,main dd,main dt,.texto p,.transcricao p,.transcricao2 p,body>p,.ag-track')].filter(n=>!bar.contains(n)&&!n.closest('footer,footer-component,[vw],nav,[hidden]')&&n.getClientRects().length).map(n=>n.innerText.trim()).filter(Boolean);
 const lines=parts.flatMap(t=>t.match(/.{1,150}(?:\s+|$)|\S+/gu)||[t]);
 if(!lines.length){status.textContent='Use os controles da gravação nesta página.';return}
 players.forEach(a=>a.pause());synth.cancel();synth.resume();const run=++seq;
 read.disabled=true;pause.hidden=stop.hidden=false;pause.focus();status.textContent='Lendo o texto em português.';
 function next(){if(run!==seq)return;if(!lines.length){finish('Leitura concluída.');read.focus();return}
 current=new SpeechSynthesisUtterance(lines.shift());current.lang='pt-BR';current.onend=next;current.onerror=()=>{if(run===seq)finish('Voz indisponível. Confira as opções de voz do dispositivo.')};synth.speak(current)}
 next()};
 pause.onclick=()=>{paused=!paused;if(paused)synth.pause();else synth.resume();pause.textContent=paused?'Continuar':'Pausar';status.textContent=paused?'Leitura pausada.':'Leitura retomada.'};
 stop.onclick=()=>{cancel();read.focus()};window.addEventListener('pagehide',()=>{if(current)cancel()})
}else if(read){status.textContent='Leitura em voz alta indisponível neste navegador.'}
for(const [id,cls] of [['ag-large','ag-large'],['ag-dark','ag-dark']]){
 const b=$(id);function set(v){document.documentElement.classList.toggle(cls,v);b.setAttribute('aria-pressed',String(v))}
 try{set(localStorage.getItem(cls)==='1')}catch{}
 b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';set(v);try{localStorage.setItem(cls,v?'1':'0')}catch{}}
}
sign.onclick=()=>{
 const existing=document.querySelector('#vlibras-button,[vw-access-button] button');
 if(existing){existing.click();return}
 sign.disabled=true;status.textContent='Carregando o VLibras…';
 const s=document.createElement('script');s.src='https://vlibras.gov.br/app/vlibras-plugin.js';
 let done=false;
 function fail(){if(done)return;done=true;sign.disabled=false;s.remove();status.textContent='VLibras indisponível. Tente novamente.'}
 const timer=setTimeout(fail,20000);
 s.onerror=fail;s.onload=()=>{if(done)return;try{new window.VLibras.Widget('https://vlibras.gov.br/app');clearTimeout(timer);done=true;sign.disabled=false;status.textContent='Use o botão lateral do VLibras para traduzir o texto.'}catch{fail()}};
 document.head.append(s)
};
})();
