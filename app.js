
const O=window.OUT,$=id=>document.getElementById(id); let style='streetwear', cur={}, locks={}, pal=O.pal[0];
const CATS=[['top','Arriba'],['bottom','Abajo'],['shoes','Calzado'],['extra','Accesorio']];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function gen(){ const st=style==='random'?rnd(Object.keys(O.sty)):style; cur.style=st;
  CATS.forEach(([k])=>{ if(!locks[k]) cur[k]=rnd(O.sty[st][k]); }); if(!locks.pal) pal=rnd(O.pal); cur.pal=pal[0]; render(); window.siteTrack&&siteTrack('gen-'+st); }
function render(){ $('o-style').textContent='Estilo: '+O.names[cur.style]+' · Paleta: '+pal[0];
  $('o-pal').innerHTML=pal.slice(1).map(c=>`<span class="pal" style="background:${c}"></span>`).join('')+`<button type="button" class="secondary" id="lk-pal" style="padding:.3rem .6rem">${locks.pal?'🔒':'🔓'}</button>`;
  $('lk-pal').onclick=()=>{locks.pal=!locks.pal;render();};
  const C=window.SITE_CONFIG||{};
  $('o-items').innerHTML=CATS.map(([k,lab],i)=>{ const q=cur[k]; let u='https://www.amazon.es/s?k='+encodeURIComponent(q); if(C.amazonTag) u+='&tag='+encodeURIComponent(C.amazonTag);
    return `<div class="item"><button type="button" class="lock" data-k="${k}" aria-label="Bloquear">${locks[k]?'🔒':'🔓'}</button><div class="cat">${lab}</div><div class="name"><span class="dot" style="background:${pal[1+(i%3)]}"></span>${q}</div><a href="${u}" target="_blank" rel="${C.amazonTag?'sponsored ':''}nofollow noopener">Ver ideas →</a></div>`; }).join('');
  document.querySelectorAll('.lock').forEach(b=>b.onclick=()=>{locks[b.dataset.k]=!locks[b.dataset.k];render();});
  history.replaceState(null,'','#'+encodeURIComponent(JSON.stringify(cur))); }
document.querySelectorAll('#styles button').forEach(b=>b.onclick=()=>{style=b.dataset.st; document.querySelectorAll('#styles button').forEach(x=>x.classList.toggle('on',x===b)); gen();});
$('gen').onclick=gen; $('gen2').onclick=gen;
$('share').onclick=async()=>{ const t=`Mi outfit ${O.names[cur.style]}: ${cur.top} + ${cur.bottom} + ${cur.shoes} + ${cur.extra} 👕`; try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
try{ const h=JSON.parse(decodeURIComponent(location.hash.slice(1))); if(h.style&&O.sty[h.style]){ cur=h; style=h.style; pal=O.pal.find(p=>p[0]===h.pal)||O.pal[0]; } }catch(e){}
document.querySelector(`#styles button[data-st="${style}"]`).classList.add('on');
if(cur.top) render(); else gen();
