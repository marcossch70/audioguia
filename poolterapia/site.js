const one=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
function toggle(el,state){
 el.classList.toggle('open',state);
 el.querySelector('button').setAttribute('aria-expanded',state);
}
function closeMenus(){
 all('.drop').forEach(d=>toggle(d,false));
 one('nav').classList.remove('show');
 one('#menu').setAttribute('aria-expanded','false');
}
one('#menu').onclick=()=>one('#menu').setAttribute('aria-expanded',one('nav').classList.toggle('show'));
all('.drop').forEach(d=>d.querySelector('button').onclick=()=>{
 const open=!d.classList.contains('open');
 all('.drop').forEach(x=>toggle(x,x===d&&open));
});
document.addEventListener('click',e=>{if(!e.target.closest('header'))closeMenus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});
let current=0;
function photo(n){
 current=(n+3)%3;
 all('.slide').forEach((img,i)=>img.style.opacity=+(i===current));
 all('.dots button').forEach((b,i)=>b.classList.toggle('on',i===current));
 one('.step span').textContent=all('.slide')[current].alt;
 one('.dots b').textContent='0'+(current+1);
}
if(one('.hero')){
 photo(0);
 all('.dots button').forEach((b,i)=>b.onclick=()=>photo(i));
 all('.step button').forEach((b,i)=>b.onclick=()=>photo(current+(i?1:-1)));
}
const dialog=one('dialog');
all('.gallery button').forEach(b=>b.onclick=()=>{
 one('dialog img').src=b.firstElementChild.src;
 one('dialog img').alt=b.firstElementChild.alt;
 dialog.showModal();
});
dialog.onclick=()=>dialog.close();
if(one('form'))one('form').onsubmit=e=>{
 e.preventDefault();
 one('output').textContent='Simulação concluída. Nenhuma inscrição foi enviada.';
};

