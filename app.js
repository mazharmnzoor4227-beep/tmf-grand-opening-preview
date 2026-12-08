
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches, HOVER=matchMedia('(hover: hover)').matches;
const WA0='923032823135';
/* ---------- low-end / data-saver detection ---------- */
const NC=navigator.connection||{},LOW=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,SLOW=NC.saveData||/2g|3g/.test(NC.effectiveType||'');
if(LOW||SLOW)document.documentElement.classList.add('lite');

const rs=n=>'Rs\u00a0'+Math.round(n).toLocaleString('en-US');
const EX='cubic-bezier(.16,1,.3,1)';
/* ---------- cart ---------- */
const K='tmf-bag-v1';
let bag=[];try{bag=JSON.parse(localStorage.getItem(K))||[]}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(bag))}catch(e){}};
const count=()=>bag.reduce((a,i)=>a+i.q,0), sub=()=>bag.reduce((a,i)=>a+i.p*i.q,0), save$=()=>bag.reduce((a,i)=>a+((i.c||i.p)-i.p)*i.q,0);
function addItem(it,q=1){const k=it.h+'|'+it.col+'|'+it.s;const f=bag.find(x=>x.k===k);if(f)f.q=Math.min(20,f.q+q);else bag.push({...it,k,q});save();renderBag();}
const bagBtn=$('#bagbtn'),bagN=$('#bagn');
function setCount(){const n=count();if(bagN.textContent!=n){bagN.animate([{transform:'translateY(100%)',opacity:0},{transform:'none',opacity:1}],{duration:450,easing:EX});bagN.textContent=n}bagBtn.setAttribute('aria-label',`Open bag, ${n} item${n==1?'':'s'}`)}
/* ---------- drawer ---------- */
const dr=$('#drawer'),dlist=$('#dlist');
let bagHook=null;
function renderBag(){
 if(bagHook)queueMicrotask(bagHook);setCount();$('#dcount').textContent=`(${count()})`;$('#dsub').textContent=rs(sub());
 $('#dbar').style.transform=`scaleX(${bag.length?Math.min(sub()/5000,1):0})`;
 $('#dfreet').innerHTML=bag.length?(sub()>=5000?`<b>Free delivery unlocked</b> · cash on delivery`:`Add <b>${rs(5000-sub())}</b> more for free delivery · delivery Rs 250`):'Delivery Rs 250 · Free over Rs 5,000';
 $('#dft').style.display=bag.length?'':'none';
 if(!bag.length){dlist.innerHTML=`<div class="dempty"><div><div class="bo"><svg class="ic" viewBox="0 0 24 24"><path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg></div><h3>Your bag is empty</h3><p>Good things take a moment to choose.</p><a href="/shop" class="btn btn-p" style="margin-top:20px" data-close>Shop the edit</a></div></div>`;return}
 dlist.innerHTML='<ul>'+bag.map((i,n)=>`<li class="dli" style="--i:${n}" data-k="${i.k}"><a class="th" href="/product/${i.h}.html" data-close><img src="${i.img}-480.webp" alt="" width="84" height="100" class="mult"></a><div class="bd"><div class="tp"><div><p>${i.t}</p><small>${i.col} · ${i.s}</small></div><button type="button" class="rm" aria-label="Remove ${i.t}" data-rm><svg class="ic s4" viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg></button></div><div class="bt"><div class="qty"><button type="button" aria-label="Decrease" data-dq="-1"><svg class="ic s4" viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button><span>${i.q}</span><button type="button" aria-label="Increase" data-dq="1"><svg class="ic s4" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div><span class="pr tab">${rs(i.p*i.q)}</span></div></div></li>`).join('')+'</ul>';
}
let lastFocus;
function openBag(){toastEl.classList.remove('on');lastFocus=document.activeElement;dr.classList.add('open');dr.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';setTimeout(()=>$('.xb',dr).focus({preventScroll:true}),50)}
function closeBag(){dr.classList.remove('open');dr.setAttribute('aria-hidden','true');document.documentElement.style.overflow='';lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true})}
bagBtn.addEventListener('click',openBag);
dr.addEventListener('click',ev=>{const t=ev.target;
 if(t.closest('[data-close]')){closeBag();return}
 const li=t.closest('.dli');if(!li)return;const it=bag.find(x=>x.k===li.dataset.k);
 if(t.closest('[data-rm]')){li.classList.add('out');setTimeout(()=>{bag=bag.filter(x=>x!==it);save();renderBag();$$('.dli',dr).forEach(l=>l.style.transitionDelay='0s')},230);return}
 const dq=t.closest('[data-dq]');if(dq){it.q=Math.max(1,Math.min(20,it.q+ +dq.dataset.dq));save();renderBag();$$('.dli',dr).forEach(l=>l.style.transitionDelay='0s')}
});
addEventListener('keydown',ev=>{if(ev.key==='Escape'){if(dr.classList.contains('open'))closeBag();if(document.body.classList.contains('menu-open'))toggleMenu(false)}});
/* ---------- toast ---------- */
const toastEl=$('#toast');let tt;
function toast(it){toastEl.innerHTML=`<div><img src="${it.img}-480.webp" alt=""><span>Added · ${it.t}</span><button type="button">View bag</button></div>`;
 $('button',toastEl).onclick=()=>{toastEl.classList.remove('on');openBag()};requestAnimationFrame(()=>toastEl.classList.add('on'));clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove('on'),2600)}
/* ---------- fly to bag ---------- */
function fly(fromEl,src,done){
 if(!fromEl||RM){done();return}
 const f=fromEl.getBoundingClientRect(),t=bagBtn.getBoundingClientRect();
 const n=Math.min(f.width,f.height,220),x0=f.left+f.width/2-n/2,y0=f.top+f.height/2-n/2,x1=t.left+t.width/2-n/2,y1=t.top+t.height/2-n/2;
 const s=Math.min(160,Math.abs(y1-y0)*.35+60),yc=Math.max(y1-50,Math.min(y0,y1)-s);
 const im=new Image();im.src=src;im.className='fly';im.style.width=im.style.height=n+'px';document.body.appendChild(im);
 const steps=24,fr=[];const ein=k=>k*k*k,eio=k=>1-Math.pow(1-k,3);
 for(let i=0;i<=steps;i++){const k=i/steps;const ex=(()=>{const p=[.45,0,.2,1];return cb(p,k)})();
  let y;if(k<.4){y=y0+(yc-y0)*eio(k/.4)}else{y=yc+(y1-yc)*ein((k-.4)/.6)}
  const sc=k<.5?1-(.3)*(ein(k/.5)):.7-(.58)*ein((k-.5)/.5);const r=k<.5?-14*(k/.5):-14+22*((k-.5)/.5);
  fr.push({transform:`translate(${x0+(x1-x0)*ex}px,${y}px) scale(${sc}) rotate(${r}deg)`,opacity:k>.9?.9:1})}
 im.animate(fr,{duration:850,easing:'linear'}).onfinish=()=>{im.remove();bagBtn.classList.remove('bump');void bagBtn.offsetWidth;bagBtn.classList.add('bump');done()};
}
function cb([x1,y1,x2,y2],x){let t=x;for(let i=0;i<6;i++){const cx=3*x1*t*(1-t)**2+3*x2*t*t*(1-t)+t**3-x;const d=3*x1*(1-t)**2+6*(x2-x1)*t*(1-t)+3*(1-x2)*t*t;if(Math.abs(d)<1e-6)break;t-=cx/d}t=Math.min(1,Math.max(0,t));return 3*y1*t*(1-t)**2+3*y2*t*t*(1-t)+t**3}
function addWithFlight(it,fromEl,q=1){fly(fromEl,it.img+'-480.webp',()=>{addItem(it,q);toast(it)})}
/* ---------- header ---------- */
const onScroll=()=>document.body.classList.toggle('scrolled',scrollY>8);addEventListener('scroll',onScroll,{passive:true});onScroll();
const burger=$('#burger');
function toggleMenu(o){document.body.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')}
burger.addEventListener('click',()=>toggleMenu(!document.body.classList.contains('menu-open')));
$('#mscrim').addEventListener('click',()=>toggleMenu(false));
/* sliding pill helper */
function pill(container,ind,el,instant){if(!el||!ind)return;const c=container.getBoundingClientRect(),r=el.getBoundingClientRect();
 if(instant){ind.style.transition='none'}ind.style.width=r.width+'px';ind.style.transform=`translateX(${r.left-c.left+container.scrollLeft}px)`;if(instant){void ind.offsetWidth;ind.style.transition=''}}
const nav=$('#nav');
function navActive(){const u=location.pathname+location.search;let on=null;$$('a',nav).forEach(a=>{const m=a.dataset.nav===u||(u==='/shop'&&a.dataset.nav==='/shop');a.classList.toggle('on',m);if(m)on=a});
 const pl=$('.pl',nav);pl.style.opacity=on?1:0;if(on)pill(nav,pl,on,!pl.dataset.init);pl.dataset.init=1}
nav.addEventListener('mouseover',ev=>{const a=ev.target.closest('a');const hv=$('.hv',nav);if(!a||a.classList.contains('on')){hv.style.opacity=0;return}hv.style.opacity=1;pill(nav,hv,a,hv.style.opacity==0)});
nav.addEventListener('mouseleave',()=>$('.hv',nav).style.opacity=0);
/* ---------- count up ---------- */
function countUp(el){const v=+el.dataset.count;if(RM){el.textContent=v;return}el.textContent=0;const t0=performance.now(),D=1400;const f=t=>{const k=Math.min(1,(t-t0)/D);el.textContent=Math.round(v*cb([.16,1,.3,1],k));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
/* ---------- in-view ---------- */
let io;
function observe(root){
 io&&io.disconnect();
 io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const t=en.target;io.unobserve(t);
  if(t.dataset.count!==undefined)countUp(t);else t.classList.add('in')}),{rootMargin:'0px 0px -12% 0px'});
 $$('[data-r],[data-w],[data-io],[data-count]',root).forEach(el=>io.observe(el));
 $$('.giant[data-io]').forEach(el=>io.observe(el));
}
/* ---------- marquee ---------- */
let mqRaf;
let mqIO;function marquee(root){const m=$('[data-mq]',root);cancelAnimationFrame(mqRaf);mqIO&&mqIO.disconnect();if(!m||RM)return;const tr=$('.tr',m);let x=0,dir=1,last=scrollY,vel=0,prev=performance.now(),vis=false;
 mqIO=new IntersectionObserver(([en])=>{vis=en.isIntersecting;if(vis){prev=performance.now();last=scrollY;cancelAnimationFrame(mqRaf);mqRaf=requestAnimationFrame(f)}else cancelAnimationFrame(mqRaf)});
 const f=t=>{const dt=Math.min(64,t-prev);prev=t;const dy=scrollY-last;last=scrollY;const v=dy/dt*1000;vel+=(v-vel)*.08;const vf=Math.max(-4,Math.min(4,vel/300));if(vf<-.05)dir=-1;else if(vf>.05)dir=1;
  x-=dir*(2.2+Math.abs(vf)*2.2)*(dt/1000);if(x<=-50)x+=50;if(x>0)x-=50;tr.style.transform=`translate3d(${x}%,0,0)`;if(vis)mqRaf=requestAnimationFrame(f)};mqIO.observe(m)}
/* ---------- magnetic / tilt (springs) ---------- */
function springXY(el,apply,k=.18,d=.72){let x=0,y=0,vx=0,vy=0,tx=0,ty=0,run=false;
 const step=()=>{vx=(vx+(tx-x)*k)*d;vy=(vy+(ty-y)*k)*d;x+=vx;y+=vy;apply(x,y);if(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(vx)+Math.abs(vy)>.05)requestAnimationFrame(step);else{run=false;apply(tx,ty)}};
 return (nx,ny)=>{tx=nx;ty=ny;if(!run){run=true;requestAnimationFrame(step)}}}
function magnets(root){if(!HOVER||RM||LOW)return;
 $$('[data-mag]',root).forEach(el=>{const s=+el.dataset.mag||.25;const go=springXY(el,(x,y)=>el.style.transform=`translate(${x}px,${y}px)`,.2,.6);
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();go((e.clientX-r.left-r.width/2)*s,(e.clientY-r.top-r.height/2)*s)});el.addEventListener('pointerleave',()=>go(0,0))});
 $$('[data-tilt],[data-mag2]',root).forEach(el=>{const host=el.matches('[data-mag2]')?el.closest('.stage'):el;const tgt=el.matches('[data-mag2]')?el:$('.media>*',el);if(!tgt)return;const S=el.matches('[data-mag2]')?30:26;
  const go=springXY(tgt,(x,y)=>{tgt.style.setProperty('--mx',x+'px');tgt.style.setProperty('--my',y+'px');if(el.matches('[data-mag2]'))tgt.style.transform=`translate(${x}px,${y}px)`},.12,.7);
  host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();go(((e.clientX-r.left)/r.width-.5)*S,((e.clientY-r.top)/r.height-.5)*S)});host.addEventListener('pointerleave',()=>go(0,0))});
}
/* ---------- scroll-linked (our way + parallax) ---------- */
let scrollFns=[];addEventListener('scroll',()=>{scrollFns.forEach(f=>f())},{passive:true});
function ourWay(root){const s=$('[data-ow]',root);if(!s)return;const ws=$$('.q span',s),img=$('.par',s),vh=()=>innerHeight;
 const f=()=>{const r=s.getBoundingClientRect();const p=Math.min(1,Math.max(0,(vh()*.85-r.top)/(r.height+vh()*.45-vh()*.0)));
  // offset start 85% end 40%
  const st=vh()*.85,en=vh()*.4;const q=$('.q',s).getBoundingClientRect();const prog=Math.min(1,Math.max(0,(st-q.top)/((q.height)+(st-en))));
  ws.forEach((w,i)=>{const a=i/ws.length,b=(i+1)/ws.length;const o=prog<=a?.18:prog>=b?1:.18+.82*(prog-a)/(b-a);w.style.opacity=o});
  if(img){const ri=img.parentNode.getBoundingClientRect();const pp=Math.min(1,Math.max(0,(vh()-ri.top)/(vh()+ri.height)));img.style.transform=`translate3d(0,${-8+16*pp}%,0)`}};
 let on=false,tk=false;const g=()=>{if(!on||tk)return;tk=true;requestAnimationFrame(()=>{tk=false;f()})};const oio=new IntersectionObserver(([en])=>{on=en.isIntersecting;if(on)f()},{rootMargin:'100px 0px'});oio.observe(s);cleanups.push(()=>oio.disconnect());scrollFns.push(g);f()}
/* ---------- segmented filter (home favourites) ---------- */
function flipGrid(grid,apply){const items=$$('.gi',grid);const first=new Map(items.map(i=>[i,i.getBoundingClientRect()]));const wasHidden=new Map(items.map(i=>[i,i.classList.contains('hide')]));
 apply();
 let n=0;items.forEach(i=>{if(i.classList.contains('hide'))return;const a=first.get(i),b=i.getBoundingClientRect();
  if(wasHidden.get(i)||!a.width){i.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:600,delay:n++*40,easing:EX,fill:'backwards'})}
  else{const dx=a.left-b.left,dy=a.top-b.top;if(dx||dy)i.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:620,easing:getComputedStyle(document.documentElement).getPropertyValue('--s-pill')||EX})}})}
function favs(root){const s=$('[data-fav]',root);if(!s)return;const seg=$('[data-seg]',s),pl=seg?$('.pl',seg):null,grid=$('[data-grid]',s),lim=+grid.dataset.limit||8;
 let cur='all';const apply=f=>{cur=f;let n=0;$$('.gi',grid).forEach(i=>{const ok=(f==='all'||i.dataset.cat===f)&&n<lim;if(ok)n++;i.classList.toggle('hide',!ok)})};
 s._re=()=>apply(cur);const saved=(typeof spRestore!=='undefined'&&spRestore!=null)?sessionStorage.getItem('tmf-fav'):null;const start=seg&&saved&&seg.querySelector(`button[data-f="${saved}"]`)?saved:'all';if(seg){$$('button',seg).forEach(x=>x.setAttribute('aria-selected',x.dataset.f===start));requestAnimationFrame(()=>pill(seg,pl,$('[aria-selected=true]',seg),true))}apply(start);
 if(seg)seg.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;try{sessionStorage.setItem('tmf-fav',b.dataset.f)}catch(e){}$$('button',seg).forEach(x=>x.setAttribute('aria-selected',x===b));pill(seg,pl,b);flipGrid(grid,()=>apply(b.dataset.f))})}
/* ---------- product cards (swatches + add) ---------- */
document.addEventListener('click',ev=>{
 const sw=ev.target.closest('.pc .sw button');
 if(sw){const pc=sw.closest('.pc');$$('.sw button',pc).forEach(b=>b.setAttribute('aria-pressed',b===sw));const im=$('img.main',pc);const s=sw.dataset.img;
  im.animate([{opacity:.2,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:450,easing:EX});im.src=s+'-480.webp';im.srcset=`${s}-480.webp 480w, ${s}-900.webp 900w`;
  const ab=$('.addb',pc);const d=JSON.parse(ab.dataset.add);d.col=sw.getAttribute('aria-label');d.img=s;ab.dataset.add=JSON.stringify(d);const alt=$('img.alt',pc);if(alt)alt.remove();return}
 const ad=ev.target.closest('[data-add]');
 if(ad){ev.preventDefault();const d=JSON.parse(ad.dataset.add);const from=ad.closest('.pc')?$('img.main',ad.closest('.pc')):(ad.closest('.hm')?$('.media img',ad.closest('.hm')):ad);addWithFlight(d,from);return}
});
if(HOVER){document.addEventListener('pointerover',ev=>{const pc=ev.target.closest&&ev.target.closest('.pc');if(!pc||pc._h)return;pc._h=1;const alt=$('img.alt',pc);if(!alt)return;
 pc.addEventListener('pointerenter',()=>alt.style.opacity=1);pc.addEventListener('pointerleave',()=>alt.style.opacity=0);alt.style.opacity=1})}
/* ---------- newsletter ---------- */
function letter(root){const f=$('[data-nl]',root);if(!f)return;f.addEventListener('submit',ev=>{ev.preventDefault();const v=$('input',f).value.replace(/\D/g,'');
 if(v.length<10){f.classList.remove('err');void f.offsetWidth;f.classList.add('err');return}
 const ok=document.createElement('p');ok.className='nl-ok';ok.innerHTML='<i><svg class="ic s4" viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg></i>You’re on the list.';f.replaceWith(ok);
 open(`https://wa.me/${WA}?text=${encodeURIComponent('Hi TMF, please add me to new drops: '+v)}`,'_blank','noopener')})}
/* ---------- custom select (our own dropdown — unfolds out of its own box, rolls back into it; never the phone's native picker) ---------- */
const csL=(()=>{const w=document.createElement('div');w.className='csp';w.innerHTML='<div class="scr" data-csx></div><div class="csm"><p class="cst" aria-hidden="true"></p><ul role="listbox" tabindex="-1" id="csl"></ul></div>';document.body.appendChild(w);return w})();
let csCur=null,csAct=0,csTA='',csTT,csR=16,csCT;
const csOpts=c=>JSON.parse(c.dataset.o);
function csSync(inp){const c=inp&&inp.closest('[data-cs]');if(!c)return;const o=csOpts(c).find(o=>o[0]===inp.value)||csOpts(c)[0];inp.value=o[0];$('.cs-v',c).textContent=o[1]}
function csPos(){if(!csCur)return;const m=$('.csm',csL),r=$('.cs-b',csCur).getBoundingClientRect(),vw=document.documentElement.clientWidth,h=Math.min(csOpts(csCur).length,5.5)*42+12,below=innerHeight-r.bottom-14,up=below<h&&r.top-14>below,
 w=Math.min(Math.max(r.width,168),vw-16),l=Math.max(8,Math.min(r.left,vw-w-8)),ox=Math.max(12,Math.min(w-12,r.left+r.width/2-l));
 m.classList.toggle('up',up);csCur.classList.toggle('up',up);
 m.style.cssText=`left:${l}px;width:${w}px;transform-origin:${ox}px ${up?'100%':'0'};`+(up?`bottom:${innerHeight-r.top+6}px;--mh:${Math.min(h,Math.max(120,r.top-14))-2}px`:`top:${r.bottom+6}px;--mh:${Math.min(h,Math.max(120,below))-2}px`)}
function csMark(i,scroll){const li=$$('li',csL);csAct=Math.max(0,Math.min(li.length-1,i));li.forEach((l,k)=>l.classList.toggle('act',k===csAct));const ul=$('ul',csL);ul.setAttribute('aria-activedescendant','cso'+csAct);const l=li[csAct];
 if(scroll&&l){if(l.offsetTop<ul.scrollTop)ul.scrollTop=l.offsetTop-4;else if(l.offsetTop+l.offsetHeight>ul.scrollTop+ul.clientHeight)ul.scrollTop=l.offsetTop+l.offsetHeight-ul.clientHeight+4}}
function csOpen(c){if(csCur===c)return csClose();if(csCur)csClose(false);clearTimeout(csCT);csCur=c;const inp=$('input',c),b=$('.cs-b',c),o=csOpts(c),ul=$('ul',csL);
 $('.cst',csL).textContent=$('[id$="-l"]',c).textContent;ul.setAttribute('aria-labelledby',b.getAttribute('aria-labelledby').split(' ')[0]);
 ul.innerHTML=o.map((x,k)=>`<li role="option" id="cso${k}" data-k="${k}" aria-selected="${x[0]===inp.value}"><span>${x[1]}</span><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg></li>`).join('');ul.scrollTop=0;
 csR=Math.min(parseFloat(getComputedStyle(b).borderTopLeftRadius)||16,b.offsetHeight/2);csPos();b.setAttribute('aria-expanded','true');b.setAttribute('aria-controls','csl');c.classList.add('on');
 csMark(Math.max(0,o.findIndex(x=>x[0]===inp.value)),true);requestAnimationFrame(()=>{csL.classList.add('open');ul.focus({preventScroll:true})})}
function csClose(focus=true){if(!csCur)return;const c=csCur,b=$('.cs-b',c);csCur=null;csL.classList.remove('open');c.classList.remove('on');b.setAttribute('aria-expanded','false');
 clearTimeout(csCT);csCT=setTimeout(()=>{if(csCur!==c)c.classList.remove('att','up')},230);if(focus)b.focus({preventScroll:true})}
function csPick(k){const c=csCur;if(!c)return;const o=csOpts(c)[k],inp=$('input',c);csClose();if(!o||o[0]===inp.value)return;inp.value=o[0];$('.cs-v',c).textContent=o[1];const f=c.closest('.fld');if(f)f.classList.remove('bad');inp.dispatchEvent(new Event('change',{bubbles:true}))}
document.addEventListener('click',ev=>{const b=ev.target.closest('.cs-b');if(b){csOpen(b.closest('[data-cs]'));return}
 const li=ev.target.closest('.csp li');if(li){csPick(+li.dataset.k);return}if(csCur&&(ev.target.closest('[data-csx]')||!ev.target.closest('.csm')))csClose(false)});
document.addEventListener('keydown',ev=>{const b=ev.target.closest&&ev.target.closest('.cs-b');
 if(b&&['ArrowDown','ArrowUp'].includes(ev.key)){ev.preventDefault();csOpen(b.closest('[data-cs]'));return}
 if(!csCur||!ev.target.closest||!ev.target.closest('.csp'))return;const n=$$('li',csL).length;
 const k=ev.key;if(k==='Escape'){ev.preventDefault();ev.stopPropagation();csClose()}else if(k==='ArrowDown'){ev.preventDefault();csMark(csAct+1,true)}else if(k==='ArrowUp'){ev.preventDefault();csMark(csAct-1,true)}
 else if(k==='Home'||k==='PageUp'){ev.preventDefault();csMark(0,true)}else if(k==='End'||k==='PageDown'){ev.preventDefault();csMark(n-1,true)}else if(k==='Enter'||k===' '){ev.preventDefault();csPick(csAct)}else if(k==='Tab'){csClose(false)}
 else if(k.length===1){clearTimeout(csTT);csTA+=k.toLowerCase();csTT=setTimeout(()=>csTA='',600);const o=csOpts(csCur),i=o.findIndex(x=>x[1].toLowerCase().startsWith(csTA));if(i>=0)csMark(i,true)}},true);
addEventListener('resize',csPos);addEventListener('scroll',csPos,{passive:true});
/* ---------- shop ---------- */
const CN={all:'Shop all',shirts:'Shirts',pants:'Pants',jackets:'Jackets',polos:'Polo',tees:'T-Shirts',combos:'Combos',offers:'Offers'};
function wordsHTML(t){return `<span aria-hidden="true" style="--wd:0s;--ws:.06s">${t.split(' ').map((w,i,a)=>`<span class="wr"><span style="--i:${i}">${w}${i<a.length-1?'&nbsp;':''}</span></span>`).join('')}</span>`}
function shop(root){const g=$('#sgrid',root);if(!g)return;const chips=$('#chips',root),pl=$('.pl',chips),q=$('#q',root),sort=$('#sort',root),srch=$('#srch',root);
 const P=new URLSearchParams(location.search);let c=CN[P.get('c')]?P.get('c'):'all';q.value=P.get('q')||'';sort.value=P.get('sort')||'featured';csSync(sort);
 const setUrl=()=>{const u=new URLSearchParams();if(c!=='all')u.set('c',c);if(q.value)u.set('q',q.value);if(sort.value!=='featured')u.set('sort',sort.value);history.replaceState(history.state,'',location.pathname+(u+''?'?'+u:''));navActive()};
 const title=$('#stitle',root);
 const apply=(anim=true)=>{const t=q.value.trim().toLowerCase();let n=0;const items=$$('.gi',g);
  const run=()=>{items.forEach(i=>{const ok=(c==='all'||(c==='offers'?true:i.dataset.cat===c))&&(!t||i.dataset.q.includes(t));i.classList.toggle('hide',!ok);if(ok)n++});
   const s=sort.value,key={'price-asc':i=>+i.dataset.price,'price-desc':i=>-i.dataset.price,rating:i=>-i.dataset.rating,featured:i=>+i.dataset.rank}[s];items.sort((a,b)=>key(a)-key(b)).forEach(i=>g.appendChild(i))};
  if(anim)flipGrid(g,run);else run();
  $('#scount',root).textContent=n;$('#sempty',root).hidden=n>0;srch.classList.toggle('has',!!q.value);
  const nt=CN[c];if(title.getAttribute('aria-label')!==nt){title.setAttribute('aria-label',nt);title.innerHTML=wordsHTML(nt);title.classList.remove('in');requestAnimationFrame(()=>requestAnimationFrame(()=>title.classList.add('in')))}
  $$('button',chips).forEach(b=>{b.setAttribute('aria-selected',b.dataset.f===c);const f=b.dataset.f;if(f&&f!=='all'&&f!=='offers')b.hidden=!items.some(i=>i.dataset.cat===f)});pill(chips,pl,$(`[data-f="${c}"]`,chips),!anim)};
 title.setAttribute('data-w','');root._shopRe=()=>apply(false);apply(false);requestAnimationFrame(()=>{pill(chips,pl,$(`[data-f="${c}"]`,chips),true);title.classList.add('in')});
 chips.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;c=b.dataset.f;apply();setUrl()});
 let qt;q.addEventListener('input',()=>{clearTimeout(qt);qt=setTimeout(()=>{apply();setUrl()},120)});
 $('.clr',srch).addEventListener('click',()=>{q.value='';apply();setUrl();q.focus({preventScroll:true})});sort.addEventListener('change',()=>{apply();setUrl()});
 if(location.hash==='#find'||location.hash==='#q')setTimeout(()=>{q.focus({preventScroll:true});const r=(srch||q).getBoundingClientRect();scrollTo({top:Math.max(0,scrollY+r.top-96),behavior:'smooth'})},400);
}
/* ---------- pdp ---------- */
/* swipe/scroll gallery inside the PDP stage: slides are .gslide figures in #gal; dots + counter live in .gnav */
const galSlides=gal=>$$('.gslide',gal);
function galIndex(gal){const w=gal.clientWidth||1;return Math.max(0,Math.min(galSlides(gal).length-1,Math.round(gal.scrollLeft/w)))}
function galPaint(root,gal){const st=gal.closest('.pdp')||gal.closest('.stage');if(!st)return;const sl=galSlides(gal),n=sl.length,i=galIndex(gal);
 $$('.gdots button',st).forEach((b,k)=>b.setAttribute('aria-pressed',k===i?'true':'false'));
 const pos=$('#gpos',st);if(pos)pos.textContent=n?i+1:0;const cnt=$('.gcount',st);if(cnt&&cnt.lastChild)cnt.lastChild.textContent=n?(' / '+n):'';
 if(gal._slotSync)gal._slotSync(sl[i])}
function galGo(gal,i){if(gal)gal.scrollTo({left:i*(gal.clientWidth||0),behavior:'smooth'})}
function galWire(root){const gal=$('#gal',root);if(!gal)return null;if(gal.dataset.gw)return gal;gal.dataset.gw='1';const st=gal.closest('.pdp')||gal.closest('.stage');
 let raf=0;gal.addEventListener('scroll',()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;galPaint(root,gal)})},{passive:true});
 const dots=st?$('.gdots',st):null;if(dots)dots.addEventListener('click',ev=>{const b=ev.target.closest('[data-g]');if(b)galGo(gal,+b.dataset.g)});
 galSlides(gal).forEach(f=>{const im=f.querySelector('img');if(im){im.loading='eager';const src=im.currentSrc||im.src;if(src){const pre=new Image();pre.src=src}}});
 const stg=gal.parentElement;if(stg&&!$('.zbtn',stg)){const zb=document.createElement('button');zb.type='button';zb.className='zbtn';zb.setAttribute('aria-label','Zoom — bari picture dekhen');zb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg><span>Zoom</span>';zb.addEventListener('click',()=>openZoom(gal));stg.appendChild(zb)}
 galPaint(root,gal);return gal}
function openZoom(gal){const sl=galSlides(gal).filter(f=>f.dataset.b&&f.dataset.slot!=='video');if(!sl.length)return;let i=galIndex(gal);if(i<0||i>=sl.length)i=0;
 const box=document.createElement('div');box.className='zbox';box.setAttribute('role','dialog');box.setAttribute('aria-label','Image zoom');
 box.innerHTML='<div class="zbar"><b></b><button type="button" class="zbtn2" data-z="tog">Zoom 2×</button><button type="button" class="zbtn2" data-z="x" aria-label="Close zoom">✕ Close</button></div><div class="zview"><img alt="" draggable="false"><button type="button" class="zside zl" data-z="p" aria-label="Previous image">‹</button><button type="button" class="zside zr" data-z="n" aria-label="Next image">›</button></div>';
 document.body.appendChild(box);const prevOv=document.body.style.overflow;document.body.style.overflow='hidden';
 const img=box.querySelector('img'),view=box.querySelector('.zview'),cnt=box.querySelector('.zbar b');let sc=1,tx=0,ty=0;
 const ap=()=>{img.style.transform='translate('+tx+'px,'+ty+'px) scale('+sc+')';img.style.cursor=sc>1?'grab':'default';box.querySelector('[data-z="tog"]').textContent=sc>1?'Reset zoom':'Zoom 2×'};
 const draw=()=>{const f=sl[i];img.src=f.dataset.b+'-1200.webp';const im=f.querySelector('img');img.alt=im?im.alt:'';cnt.textContent=(i+1)+' / '+sl.length;sc=1;tx=0;ty=0;ap();box.querySelectorAll('.zside').forEach(b=>b.style.display=sl.length>1?'grid':'none')};
 const close=()=>{box.remove();document.body.style.overflow=prevOv;document.removeEventListener('keydown',kd)};
 const nxt=d=>{i=(i+d+sl.length)%sl.length;draw()};
 const kd=e=>{if(e.key==='Escape')close();else if(e.key==='ArrowRight')nxt(1);else if(e.key==='ArrowLeft')nxt(-1)};
 document.addEventListener('keydown',kd);
 box.addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(!b)return;const z=b.dataset.z;if(z==='x')close();else if(z==='p')nxt(-1);else if(z==='n')nxt(1);else if(z==='tog'){sc=sc>1?1:2;if(sc===1){tx=0;ty=0}ap()}});
 view.addEventListener('wheel',e=>{e.preventDefault();sc=Math.min(3,Math.max(1,sc+(e.deltaY<0?.25:-.25)));if(sc===1){tx=0;ty=0}ap()},{passive:false});
 let dr=null;view.addEventListener('pointerdown',e=>{if(sc<=1||e.target.closest('[data-z]'))return;dr={x:e.clientX-tx,y:e.clientY-ty};try{view.setPointerCapture(e.pointerId)}catch(_){}});
 view.addEventListener('pointermove',e=>{if(!dr)return;tx=e.clientX-dr.x;ty=e.clientY-dr.y;ap()});
 const de=()=>{dr=null};view.addEventListener('pointerup',de);view.addEventListener('pointercancel',de);
 draw()}
function galAddSlide(root,fig){const gal=$('#gal',root);if(!gal)return null;gal.appendChild(fig);
 const st=gal.closest('.pdp')||gal.closest('.stage'),dots=st?$('.gdots',st):null;
 if(dots){const n=galSlides(gal).length-1,b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Image '+(n+1));b.setAttribute('aria-pressed','false');b.dataset.g=n;dots.appendChild(b)}
 galPaint(root,gal);return fig}
function galSlideEl(base,alt,slot){const f=document.createElement('figure');f.className='gslide';if(slot)f.dataset.slot=slot;f.dataset.b=base;
 f.innerHTML=`<img src="${base}-480.webp" srcset="${base}-480.webp 480w, ${base}-900.webp 900w" sizes="(min-width:1024px) 58vw, 100vw" alt="${esc(alt)}" width="900" height="1200" loading="lazy" decoding="async">`;return f}

/* PDP extras: delivery estimate, share, recently viewed */
function pdpExtras(root){const s=$('[data-pdp]',root);if(!s||s.dataset.px)return;s.dataset.px='1';let d;try{d=JSON.parse(s.dataset.pdp)}catch(e){return}
 const pk=$('.perks',root);if(pk){const f=n=>{const x=new Date();x.setDate(x.getDate()+n);return x.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})};
  const w=document.createElement('div');w.className='pxw';w.innerHTML='<p class="eta"><b>Estimated delivery</b> '+f(3)+' – '+f(5)+'</p><button type="button" class="shr" aria-label="Share this product"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/></svg><span>Share</span></button>';
  pk.after(w);$('.shr',w).addEventListener('click',async()=>{const u=location.href,t=document.title;try{if(navigator.share){await navigator.share({title:t,url:u});return}}catch(e){return}try{await navigator.clipboard.writeText(u);$('.shr span',w).textContent='Link copied';setTimeout(()=>{$('.shr span',w).textContent='Share'},1800)}catch(e){}})}
 let rv=[];try{rv=JSON.parse(localStorage.getItem('tmf-rvw')||'[]')}catch(e){}
 const cur=d.h;const others=rv.filter(h=>h!==cur).slice(0,4);
 try{localStorage.setItem('tmf-rvw',JSON.stringify([cur,...rv.filter(h=>h!==cur)].slice(0,8)))}catch(e){}
 if(!others.length)return;dbProducts().then(list=>{if(!list)return;const ps=others.map(h=>list.find(x=>x.handle===h)).filter(Boolean);if(!ps.length)return;
  const sec=document.createElement('section');sec.className='pairs rvwd';sec.innerHTML='<h2 class="disp">Recently viewed</h2><div class="grid">'+ps.map(cardHTML).join('')+'</div>';const anchor=$('.pairs',root)||$('.sticky',root);if(anchor)anchor.before(sec);else root.appendChild(sec)})}
function pdp(root){const s=$('[data-pdp]',root);if(!s)return;const d=JSON.parse(s.dataset.pdp);let ci=0,size='M',qty=1;
 const img=$('#pimg',root),sws=$('#sws',root),ring=$('.ring',sws),szs=$('#szs',root),stage=$('#stage',root);
 const gal=galWire(root);
 const it=()=>({h:d.h,t:d.t,p:d.p,c:d.c,col:d.colors[ci].n,s:size,img:d.colors[ci].img});
 const upd=()=>{$('#cname',root).textContent=d.colors[ci].n;$('#sname',root).textContent=size;$('#qty',root).textContent=qty;
  $('#sinfo',root).textContent=`${rs(d.p*qty)} · ${d.colors[ci].n} · ${size}`;
  $$('button',szs).forEach(b=>{const st=d.stock[d.colors[ci].n+'|'+b.dataset.s];b.disabled=st===0;b.title=st===0?'Sold out':''});
  $('#wabtn',root).href=`https://wa.me/${WA}?text=${encodeURIComponent(`Hi TMF, I want to order: ${d.t} — ${d.colors[ci].n}, size ${size}, qty ${qty} (${rs(d.p*qty)})`)}`};
 const moveRing=(inst)=>{const b=$$('button',sws)[ci];if(inst)ring.style.transition='none';ring.style.transform=`translate(${b.offsetLeft}px,${b.offsetTop}px)`;if(inst){void ring.offsetWidth;ring.style.transition=''}};
 requestAnimationFrame(()=>moveRing(true));
 sws.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;ci=+b.dataset.c;$$('button',sws).forEach(x=>x.setAttribute('aria-pressed',x===b));moveRing();
  const src=d.colors[ci].img;
  if(gal){const sl=galSlides(gal),t=sl.find(x=>+x.dataset.c===ci);if(t)galGo(gal,sl.indexOf(t))}
  else{img.classList.remove('sw-in');void img.offsetWidth;img.src=src+'-900.webp';img.srcset=`${src}-480.webp 480w, ${src}-900.webp 900w`;img.classList.add('sw-in')}
  $('#sthumb',root).src=src+'-480.webp';
  const st=d.stock[d.colors[ci].n+'|'+size];if(st===0){const f=$$('button',szs).find(x=>d.stock[d.colors[ci].n+'|'+x.dataset.s]>0);if(f){size=f.dataset.s;$$('button',szs).forEach(x=>x.setAttribute('aria-pressed',x===f))}}upd()});
 szs.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;size=b.dataset.s;$$('button',szs).forEach(x=>x.setAttribute('aria-pressed',x===b));upd()});
 $$('[data-q]',root).forEach(b=>b.addEventListener('click',()=>{qty=Math.max(1,Math.min(20,qty+ +b.dataset.q));$('#qty',root).animate([{transform:`translateY(${b.dataset.q>0?'':'-'}60%)`,opacity:0},{transform:'none',opacity:1}],{duration:300,easing:EX});upd()}));
 const ab=$('#addbtn',root),ab2=$('#addbtn2',root);let at;
 const add=(from)=>{addWithFlight(it(),from,qty);ab.classList.add('added');ab2.innerHTML='<svg class="ic" viewBox="0 0 24 24" style="stroke-width:3"><path d="m5 12 5 5L20 7"/></svg>';clearTimeout(at);at=setTimeout(()=>{ab.classList.remove('added');ab2.textContent='Add to bag'},1800)};
 ab.addEventListener('click',()=>add(img));
 $('#buynow',root).addEventListener('click',()=>{addItem(it(),qty);go('/checkout')});ab2.addEventListener('click',()=>add($('#sthumb',root)));
 // tabs
 const tl=$('#tl2',root),ul=$('.ul',tl);const setTab=(t,inst)=>{$$('button',tl).forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));$$('.tp2>div',root).forEach(p=>p.hidden=p.dataset.p!==t);pill(tl,ul,$(`[data-t="${t}"]`,tl),inst)};
 requestAnimationFrame(()=>setTab('details',true));tl.addEventListener('click',ev=>{const b=ev.target.closest('button');if(b)setTab(b.dataset.t)});
 $$('[data-tabjump]',root).forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();if(a.dataset.tabjump==='reviews'){const r=$('#reviews',root);if(r)r.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});return}setTab(a.dataset.tabjump);tl.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})}));
 if(location.hash==='#size')setTimeout(()=>{setTab('size');tl.scrollIntoView({block:'center'})},300);
 // sticky bar
 const buy=$('#buy',root);const sio=new IntersectionObserver(([en])=>{const show=!en.isIntersecting&&en.boundingClientRect.top<0;document.body.toggleAttribute('data-cta',show)},{rootMargin:'0px 0px -40px 0px'});sio.observe(buy);cleanups.push(()=>{sio.disconnect();document.body.removeAttribute('data-cta')});
 const onDB=ev=>{const x=ev.detail;if(!x||x.h!==d.h)return;d.p=x.p;d.c=x.c;d.stock=x.stock;const f=$$('button',szs).find(b=>d.stock[d.colors[ci].n+'|'+b.dataset.s]>0);if(d.stock[d.colors[ci].n+'|'+size]===0&&f){size=f.dataset.s;$$('button',szs).forEach(b=>b.setAttribute('aria-pressed',b===f))}upd()};
 document.addEventListener('tmf:pdp',onDB);cleanups.push(()=>document.removeEventListener('tmf:pdp',onDB));
 upd();
}
/* ---------- checkout ---------- */
/* ========== ORDERS DATA LAYER (the only place orders are stored/read) ==========
 Today (no backend yet): an order is kept on THIS device (localStorage 'tmf-orders-v1') and reaches the store
 when the customer taps "Confirm on WhatsApp". Status stays 'placed' until a backend exists.
 Phase 2: replace the bodies of Orders.save / Orders.find with backend calls (e.g. Supabase insert into orders;
 select by id + phone). Nothing else in the site needs to change. Statuses: placed|confirmed|packed|shipped|delivered */
const OK='tmf-orders-v1',STEPS=[['placed','Placed','We’ve received your order'],['confirmed','Confirmed','We confirm it with you on WhatsApp'],['packed','Packed','Your items are packed and ready'],['shipped','Shipped','On the way with our courier'],['delivered','Delivered','Pay cash when it arrives']];
const digits=v=>String(v||'').replace(/\D/g,'').slice(-10);
const localOrders=()=>{try{return JSON.parse(localStorage.getItem(OK))||[]}catch(e){return[]}};
const Orders={
 async save(o){let a=localOrders().filter(x=>x.id!==o.id);a.unshift(o);try{localStorage.setItem(OK,JSON.stringify(a.slice(0,30)))}catch(e){}
  for(let t=0;t<3;t++){try{await dbq('/rest/v1/orders',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(orderRow(o))},t?4000:7000);o.synced=true;break}
   catch(e){if(e.status===409){o.id='TMF-'+String(Date.now()).slice(-6)+Math.floor(Math.random()*10);continue}
    let q=[];try{q=JSON.parse(localStorage.getItem('tmf-orders-pending'))||[]}catch(x){}q.push(o);try{localStorage.setItem('tmf-orders-pending',JSON.stringify(q))}catch(x){}break}}
  const b=localOrders().filter(x=>x.id!==o.id&&!(x.date===o.date&&x.phone===o.phone));b.unshift(o);try{localStorage.setItem(OK,JSON.stringify(b.slice(0,30)))}catch(e){}
  return o},
 async find(id,phone){const I=String(id||'').trim().toUpperCase().replace(/\s+/g,'');
  try{const r=await dbq('/rest/v1/rpc/track_order',{method:'POST',body:JSON.stringify({p_id:I,p_phone:phone})},9000);if(r)return r}catch(e){}
  return localOrders().find(o=>o.id===I&&digits(o.phone)===digits(phone))||null}
};
/* catalogue (for changing colour/size in the order summary) */
let catP=null;const catalog=()=>catP||(catP=dbProducts().then(l=>l&&Object.fromEntries(l.map(p=>[p.handle,p]))).then(d=>d||fetch('/data/products.json').then(r=>r.json()).then(j=>Object.fromEntries(j.products.map(p=>[p.handle,p])))).catch(()=>{catP=null;return null}));
function isel(id,label,opts,val){return `<div class="isel cs" data-cs data-o='${JSON.stringify(opts).replace(/'/g,'&#39;')}'><span class="sr" id="${id}-l">${label}</span><input type="hidden" id="${id}" value="${val}"><button type="button" class="cs-b" id="${id}-b" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="${id}-l ${id}-b"><span class="cs-v">${val}</span><i class="cs-c" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></i></button></div>`}
const IC={rm:'<svg class="ic s4" viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',mi:'<svg class="ic s4" viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',pl:'<svg class="ic s4" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',ck:'<svg class="ic" viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg>',cp:'<svg class="ic s4" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/></svg>'};
/* Place-order animation hook: plays the van component inside the Place order button; resolves when done */
function playOrderSuccess(btn){return new Promise(res=>{
 const q=c=>btn.querySelector(c),van=q('.van'),lbl=q('.lbl'),done=q('.done'),ok=q('.ok'),road=q('.road'),parcel=q('.parcel'),speed=q('.speed');
 if(!van||RM||!btn.animate){btn.classList.add('fin');setTimeout(res,RM?300:600);return}
 const shutter=van.querySelector('.shutter'),beam=van.querySelector('.beam'),wheels=[...van.querySelectorAll('.wheel')],D=4400;
 const A=(el,k,o)=>{const L=k[k.length-1];if(L.offset!=null){const c={...L};delete c.offset;delete c.easing;k.push(c)}return el.animate(k,{duration:D,fill:'forwards',...(o||{})})};
 const W=btn.clientWidth,H=btn.clientHeight,sc=H/78*1.05,VW=150,px=Math.round(W*.6),stop=px-(75+(41-75)*sc),py=H-10-10,pt=n=>`translate(${px-6}px,${n}px)`,vx=n=>`translateX(${n}px) scale(${sc})`;
 btn.classList.add('run');
 A(lbl,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-10px)',offset:.06}]);
 A(road,[{opacity:0},{opacity:1,offset:.08},{opacity:1,offset:.78},{opacity:0,offset:.84}]);
 A(road.firstChild,[{transform:'translateX(0)'},{transform:'translateX(0)',offset:.1},{transform:'translateX(-28px)',offset:.34},{transform:'translateX(-28px)',offset:.58},{transform:'translateX(-140px)',offset:.8}],{easing:'linear'});
 A(parcel,[{opacity:0,transform:pt(-20)},{opacity:0,transform:pt(-20),offset:.05},{opacity:1,transform:pt(py),offset:.13,easing:'cubic-bezier(.3,1.8,.6,1)'},{opacity:1,transform:pt(py-3),offset:.15},{opacity:1,transform:pt(py),offset:.17},{opacity:1,transform:pt(py),offset:.40,easing:'ease-in-out'},{opacity:1,transform:pt(py-14)+' scale(.9)',offset:.45},{opacity:0,transform:pt(py-18)+' scale(.6)',offset:.49},{opacity:0}]);
 A(van,[{transform:vx(-(VW+30))},{transform:vx(-(VW+30)),offset:.1,easing:'cubic-bezier(.2,.8,.3,1)'},{transform:vx(stop),offset:.32},{transform:vx(stop+3),offset:.335},{transform:vx(stop),offset:.35},{transform:vx(stop),offset:.58,easing:'cubic-bezier(.6,0,.9,.5)'},{transform:vx(W+40),offset:.78},{transform:vx(W+40)}]);
 wheels.forEach(w=>A(w,[{transform:'rotate(0)'},{transform:'rotate(0)',offset:.1},{transform:'rotate(720deg)',offset:.32},{transform:'rotate(720deg)',offset:.58},{transform:'rotate(1800deg)',offset:.78}]));
 A(beam,[{opacity:0},{opacity:0,offset:.1},{opacity:1,offset:.14},{opacity:.6,offset:.34},{opacity:1,offset:.58},{opacity:0,offset:.78}]);
 A(shutter,[{transform:'scaleY(1)'},{transform:'scaleY(1)',offset:.36},{transform:'scaleY(.05)',offset:.41},{transform:'scaleY(.05)',offset:.49},{transform:'scaleY(1)',offset:.54}]);
 A(speed,[{opacity:0},{opacity:0,offset:.62},{opacity:1,offset:.66},{opacity:1,offset:.76},{opacity:0,offset:.78}]);
 A(ok,[{opacity:0},{opacity:0,offset:.78},{opacity:1,offset:.86}]);
 A(done,[{opacity:0,transform:'translateY(10px)'},{opacity:0,transform:'translateY(10px)',offset:.8},{opacity:1,transform:'none',offset:.88,easing:'cubic-bezier(.3,1.5,.5,1)'}]);
 A(done.querySelector('path'),[{strokeDashoffset:24},{strokeDashoffset:24,offset:.84},{strokeDashoffset:0,offset:.94}]);
 setTimeout(res,D+500)})}
function copyText(t,btn){const fin=()=>{const o=btn.innerHTML;btn.innerHTML=IC.ck+' Copied';setTimeout(()=>btn.innerHTML=o,1600)};
 if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(t).then(fin,()=>{});else{const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.appendChild(x);x.select();try{document.execCommand('copy');fin()}catch(e){}x.remove()}}
function checkout(root){const f=$('#cof',root);if(!f)return;const cos=$('#cos',root),cot=$('#cot',root);let P=null,busy=false;const t0=Date.now();
 const opts=(it)=>{const p=P&&P[it.h];if(!p)return null;const cols=p.colors.map(c=>c.name),st=v=>{const x=p.variants.find(v2=>v2.option1===it.col&&v2.option2===v);return x?x.inventoryQuantity:0};
  const sz=(p.options.find(o=>o.name==='Size')||{values:[]}).values.filter(v=>v===it.s||st(v)>0);return {cols,sz}};
 const SH={flat:0,freeOver:0};let CPN=null;
 const put=(s,t)=>{const e=$(s,root);if(e)e.textContent=t};
 const ship=()=>{if(!sub())return 0;if(CPN&&CPN.type==='shipping')return 0;return SH.freeOver>0&&sub()>=SH.freeOver?0:SH.flat};
 const disc=()=>{if(!CPN||!CPN.ok)return 0;const s=sub();return CPN.type==='percent'?Math.round(s*CPN.value/100):CPN.type==='fixed'?Math.min(CPN.value,s):0};
 const tot=()=>Math.max(0,sub()-disc()+ship());
 const paint=()=>{const d=disc(),sh=ship();put('#cosub',rs(sub()));put('#coship',sh?rs(sh):'Free');const dr=$('#codiscrow',root);if(dr){dr.hidden=!d;put('#codisc','− '+rs(d))}
  put('#cotot',rs(tot()));put('#cotop',rs(tot()));put('#cototal',rs(tot()));put('#cosave','− '+rs(save$()))};
 dbSettings().then(st=>{const s=st&&st.shipping;if(s){SH.flat=+s.flat||0;SH.freeOver=+s.freeOver||0;paint()}}).catch(()=>{});
 const draw=()=>{if(busy)return;const l=$('#colist',root);if(!l)return;
  l.innerHTML=bag.length?bag.map((i,n)=>{const o=opts(i);const vars=i.combo?`<small>${esc(i.combo.label)}</small>`:o?`<div class="cov">${isel('co'+n+'c','Colour',o.cols.map(c=>[c,c]),i.col)}${isel('co'+n+'s','Size',o.sz.map(s=>[s,s]),i.s)}</div>`:`<small>${i.col} · ${i.s}</small>`;
   return `<li class="coi" data-k="${i.k}"><a class="th" href="${i.combo?'/combo/'+i.combo.id:'/product/'+i.h+'.html'}"><img src="${i.img}-480.webp" alt="" width="64" height="76" class="mult"></a><div class="cobd"><div class="cor"><p>${i.t}</p><button type="button" class="rm" aria-label="Remove ${i.t}" data-rm>${IC.rm}</button></div>${vars}<div class="cor"><div class="qty"><button type="button" aria-label="Decrease quantity" data-cq="-1"${i.q<=1?' disabled':''}>${IC.mi}</button><span>${i.q}</span><button type="button" aria-label="Increase quantity" data-cq="1">${IC.pl}</button></div><span class="pr tab">${rs(i.p*i.q)}</span></div></div></li>`}).join(''):'<li class="coe">Your bag is empty — <a href="/shop" style="text-decoration:underline">shop the edit</a></li>';
  paint()};
 bagHook=draw;cleanups.push(()=>{if(bagHook===draw)bagHook=null});draw();catalog().then(d=>{if(d){P=d;draw()}});
 cot.addEventListener('click',()=>{const o=!cos.classList.toggle('shut');cot.setAttribute('aria-expanded',o);$('#cotl',root).textContent=o?'Hide order summary':'Show order summary'});
 const list=$('#colist',root);
 list.addEventListener('click',ev=>{const li=ev.target.closest('.coi');if(!li)return;const it=bag.find(x=>x.k===li.dataset.k);if(!it)return;
  if(ev.target.closest('[data-rm]')){li.classList.add('out');setTimeout(()=>{bag=bag.filter(x=>x!==it);save();renderBag()},220);return}
  const b=ev.target.closest('[data-cq]');if(b){it.q=Math.max(1,Math.min(20,it.q+ +b.dataset.cq));save();renderBag()}});
 list.addEventListener('change',ev=>{const li=ev.target.closest('.coi');if(!li)return;const it=bag.find(x=>x.k===li.dataset.k);const p=P&&P[it&&it.h];if(!it||!p)return;
  if(ev.target.id.endsWith('c')){it.col=ev.target.value;const c=p.colors.find(c=>c.name===it.col);if(c)it.img=P_(c.images[0].src);
   const ok=v=>{const x=p.variants.find(v2=>v2.option1===it.col&&v2.option2===v);return x&&x.inventoryQuantity>0};if(!ok(it.s)){const f2=p.options.find(o=>o.name==='Size').values.find(ok);if(f2)it.s=f2}}
  else it.s=ev.target.value;
  const k=it.h+'|'+it.col+'|'+it.s,dup=bag.find(x=>x!==it&&x.k===k);if(dup){dup.q=Math.min(20,dup.q+it.q);bag=bag.filter(x=>x!==it)}else it.k=k;save();renderBag()});
 const cf=$('#cpnf',root);if(cf)cf.addEventListener('submit',async ev=>{ev.preventDefault();const code=$('#cpni',root).value.trim(),m=$('#cpnm',root);m.classList.remove('err');
  if(!code){CPN=null;m.textContent='';paint();return}
  m.textContent='Checking…';
  try{const r=await dbq('/rest/v1/rpc/check_coupon',{method:'POST',body:JSON.stringify({p_code:code,p_subtotal:sub(),p_phone:(($('input[name="phone"]',root)||{}).value||null)})},9000);
   if(r&&r.ok){CPN=r;m.textContent=r.type==='shipping'?'Free delivery applied.':r.type==='percent'?r.value+'% off applied.':rs(r.value)+' off applied.'}
   else{CPN=null;const why={inactive:'That code is not active.',expired:'That code has expired.',used_up:'That code has been used up.',per_customer:'You have already used this code.',min_not_met:'Spend '+rs(r.min||0)+' or more to use this code.'}[r&&r.reason]||'That code is not valid.';m.textContent=why;m.classList.add('err')}}
  catch(e){CPN=null;m.textContent='Could not check the code right now. Try again.';m.classList.add('err')}
  paint()});
 f.addEventListener('submit',async ev=>{ev.preventDefault();if(busy)return;const hp=f.querySelector('[name="website"]');if((hp&&hp.value)||Date.now()-t0<2500){return}
  const phoneOk=v=>{let d=String(v||'').replace(/\D/g,'');if(d.startsWith('92')&&d.length===12)d='0'+d.slice(2);return /^03\d{9}$/.test(d)};
  let bad=null;$$('[required]',f).forEach(i=>{const ok=i.name==='phone'?phoneOk(i.value):i.value.trim().length>1;i.closest('.fld').classList.toggle('bad',!ok);if(!ok&&!bad)bad=i});
  if(bad){bad.focus();return}if(!bag.length){openBag();return}
  busy=true;const btn=$('#place',root);btn.setAttribute('aria-label','Placing your order');
  try{const cat=await catalog();if(cat)bag.forEach(i=>{const p=cat[i.h];if(p){i.p=p.price;i.t=p.title}});paint()}catch(e){}
  if(CPN&&CPN.ok){try{const r=await dbq('/rest/v1/rpc/check_coupon',{method:'POST',body:JSON.stringify({p_code:CPN.code,p_subtotal:sub(),p_phone:(($('input[name="phone"]',root)||{}).value||null)})},9000);if(!r||!r.ok){CPN=null;paint()}}catch(e){}}
  const v=Object.fromEntries(new FormData(f));const no='TMF-'+String(Date.now()).slice(-6)+Math.floor(Math.random()*10);
  const order={id:no,date:new Date().toISOString(),status:'placed',name:v.name,phone:v.phone,city:v.city,zip:v.zip||'',address:v.address,notes:v.notes||'',items:bag.map(i=>({h:i.h,t:i.t,col:i.col,s:i.s,q:i.q,p:i.p,img:i.img,...(i.combo?{combo:i.combo}:{})})),subtotal:sub(),discount:disc(),shipping:ship(),coupon:(CPN&&CPN.ok?CPN.code:''),total:tot(),save:save$(),payment:(v.paymethod==='online'?'Online Payment':'COD')};const online=v.paymethod==='online';
  const lines=bag.map(i=>i.combo?`• ${i.t} (${i.combo.label}) × ${i.q} = ${rs(i.p*i.q)}`:`• ${i.t} — ${i.col}, ${i.s} × ${i.q} = ${rs(i.p*i.q)}`).join('\n')+(order.discount?`\nDiscount${order.coupon?' ('+order.coupon+')':''}: − ${rs(order.discount)}`:'')+`\nDelivery: ${order.shipping?rs(order.shipping):'Free'}`;
  const AB='https://themensfashion.shop',ilink=i=>{const b=String(i.img||'');return !b?'':b.startsWith('http')?b:AB+'/'+b.replace(/^\//,'')+'-800.webp'},plink=i=>i.combo?AB+'/product.html?h='+i.h:AB+'/product/'+i.h+'.html';
  const msg=online?`New order ${no} — ONLINE PAYMENT\n\n${bag.map(i=>`• ${i.t}\n${i.combo?i.combo.label:i.col+' · Size '+i.s} × ${i.q} = ${rs(i.p*i.q)}\nProduct: ${plink(i)}\nImage: ${ilink(i)}`).join('\n\n')}${order.discount?`\n\nDiscount${order.coupon?' ('+order.coupon+')':''}: − ${rs(order.discount)}`:''}\nDelivery: ${order.shipping?rs(order.shipping):'Free'}\nTotal: ${rs(order.total)} (Online Payment)\n\nName: ${v.name}\nPhone: ${v.phone}\nCity: ${v.city}\nAddress: ${v.address}${v.notes?'\nNotes: '+v.notes:''}\n\nMain online payment karna chahta hoon — payment details bhej dein. Shukriya!`:`New order ${no}\n${lines}\nTotal: ${rs(order.total)} (Cash on Delivery)\n\nName: ${v.name}\nPhone: ${v.phone}\nCity: ${v.city}\nAddress: ${v.address}${v.notes?'\nNotes: '+v.notes:''}`;
  const total=rs(order.total);
  await Promise.all([Orders.save(order),playOrderSuccess(btn)]);const no2=order.id;
  bag=[];save();busy=false;bagHook=null;renderBag();
  const waURL=`https://wa.me/${WA}?text=${encodeURIComponent(msg.replace(no,no2))}`;
  $('#co',root).innerHTML=online?`<div class="tile done" style="grid-column:1/-1"><div class="ck"><svg class="ic" viewBox="0 0 24 24" style="width:32px;height:32px;stroke-width:2.5"><path d="m5 12 5 5L20 7"/></svg></div><h1 class="disp">Order placed.</h1><div class="oid"><span>Order ID</span><b class="tab">${no2}</b><button type="button" class="oidc" id="oidc">${IC.cp} Copy</button></div><p>${total} · Online Payment. Ab apna order WhatsApp par bhej dein — payment details (bank transfer / Easypaisa / JazzCash) wahi milengi aur order wahi confirm hoga.</p><div class="btns"><a class="btn btn-p" href="${waURL}" target="_blank" rel="noopener">Send order on WhatsApp</a><a class="btn btn-s" href="/track?id=${no2}">Track order</a><a class="lnk" href="/shop">Keep shopping</a></div></div>`:`<div class="tile done" style="grid-column:1/-1"><div class="ck"><svg class="ic" viewBox="0 0 24 24" style="width:32px;height:32px;stroke-width:2.5"><path d="m5 12 5 5L20 7"/></svg></div><h1 class="disp">Order placed.</h1><div class="oid"><span>Order ID</span><b class="tab">${no2}</b><button type="button" class="oidc" id="oidc">${IC.cp} Copy</button></div><p>${total} · Cash on Delivery. We’ll confirm on WhatsApp and deliver in 3–5 days. Keep your order ID to track your order.</p><div class="btns"><a class="btn btn-p" href="${waURL}" target="_blank" rel="noopener">Confirm on WhatsApp</a><a class="btn btn-s" href="/track?id=${no2}">Track order</a><a class="lnk" href="/shop">Keep shopping</a></div></div>`;
  if(online){try{window.open(waURL,'_blank')}catch(e){}}
  $('#oidc',root).addEventListener('click',ev=>copyText(no2,ev.currentTarget));scrollTo(0,0)})}
/* ---------- track order ---------- */
function track(root){const f=$('#trf',root);if(!f)return;const out=$('#trr',root);const id0=new URLSearchParams(location.search).get('id');if(id0)f.elements.id.value=id0;
 const dt=s=>{try{return new Date(s).toLocaleString('en-PK',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})}catch(e){return ''}};
 f.addEventListener('submit',async ev=>{ev.preventDefault();let bad=null;[['id',v=>v.trim().length>3],['phone',v=>v.replace(/\D/g,'').length>=10]].forEach(([n,t])=>{const i=f.elements[n],ok=t(i.value);i.closest('.fld').classList.toggle('bad',!ok);if(!ok&&!bad)bad=i});if(bad){bad.focus();return}
  const o=await Orders.find(f.elements.id.value,f.elements.phone.value);
  if(!o){out.innerHTML=`<div class="tile trres trno"><h2 class="disp">We couldn’t find that order</h2><p>Check the order ID and phone number, or message us on WhatsApp with your order ID and we’ll tell you where it is.</p><a class="btn btn-s" href="https://wa.me/${WA}?text=${encodeURIComponent('Hi TMF, I want to track my order '+f.elements.id.value.trim().toUpperCase())}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>`;out.scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest'});return}
  const hist={};(o.history||[]).forEach(h=>{if(!hist[h.status])hist[h.status]=h.at});
  const idx=STEPS.findIndex(s=>s[0]===o.status);let cur=idx;if(idx<0){cur=0;STEPS.forEach((s,i)=>{if(hist[s[0]])cur=i})}
  const lbl=idx>=0?STEPS[cur][1]:o.status.charAt(0).toUpperCase()+o.status.slice(1);
  const at=k=>hist[k]?' · '+dt(hist[k]):'';
  out.innerHTML=`<div class="tile trres"><div class="trh"><div><p class="eb">Order</p><b class="tab">${esc(o.id)}</b></div><span class="trst">${lbl}</span></div><small class="trd">Placed ${dt(o.date)} · ${o.payment==='Online Payment'?'Online Payment':'Cash on Delivery'}</small>
<ol class="tl3">${STEPS.map((s,i)=>`<li class="${i<cur?'on':''}${i===cur?' cur':''}" style="--i:${i}"><i></i><div><b>${s[1]}</b><small>${s[2]}${at(s[0])}</small></div></li>`).join('')}</ol>
<ul class="tri">${o.items.map(i=>`<li><span class="th"><img src="${esc(i.img)}-480.webp" alt="" class="mult"><b>${i.q}</b></span><div><p>${esc(i.t)}</p><small>${esc(i.col)} · ${esc(i.s)}</small></div><span class="pr tab">${rs(i.p*i.q)}</span></li>`).join('')}</ul>
<div class="tot"><div class="g"><span>Total</span><b class="tab">${rs(o.total)}</b></div></div></div>`;out.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})})}
/* ---------- hero video slot ---------- */
function heroVideo(root){const m=$('#hmedia',root);if(!m||!m.dataset.video||SLOW||RM)return;
 const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload=LOW?'none':'metadata';v.poster=$('img',m).currentSrc||$('img',m).src;
 v.src=m.dataset.video;v.style.opacity=0;v.addEventListener('playing',()=>{v.style.transition='opacity .6s';v.style.opacity=1},{once:true});
 const start=()=>{m.appendChild(v);v.play().catch(()=>{})};('requestIdleCallback' in window?requestIdleCallback:setTimeout)(start,LOW?2500:600);
 const vio=new IntersectionObserver(([en])=>{en.isIntersecting?v.play().catch(()=>{}):v.pause()});vio.observe(m);cleanups.push(()=>vio.disconnect())}

/* ========== BACKEND (Supabase) — public key only; every table is guarded by row-level security ==========
 Products, reviews and settings are read here; orders are inserted here and tracked with the track_order function.
 If the database can't be reached the static pages (and the local order copy) keep working. */
const DBU='https://qrdtcnqrvuqbshpxwcrm.supabase.co',DBK='sb_publishable_LRMBNa3T5p5Gyr9QrC51ig_QpGJJlhg';
const dbq=async(path,o={},ms=9000)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(DBU+path,{...o,headers:{apikey:DBK,'Content-Type':'application/json',...(o.headers||{})},signal:c.signal});
  if(!r.ok){const e=new Error('db '+r.status);e.status=r.status;throw e}const x=await r.text();return x?JSON.parse(x):null}finally{clearTimeout(t)}};
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P_=s=>/^(https?:|data:|blob:)/.test(s||'')?s:'/'+String(s||'').replace(/^\//,'');
const baseOf=s=>String(s||'').replace(/-(480|900)\.webp$/,'');
const ST_='<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/></svg>';
const TN={shirts:'var(--t1)',pants:'var(--t2)',jackets:'var(--t5)',polos:'var(--t3)',tees:'var(--t4)',combos:'var(--t2)'},CNM={shirts:'Shirts',pants:'Pants',jackets:'Jackets',polos:'Polo',tees:'T-Shirts',offers:'Offers',combos:'Combos'};
const STATIC_H=new Set(["cuban-collar-shirt", "knitted-polo", "linen-band-collar-shirt", "nylon-bomber-jacket", "oxford-shirt", "pique-polo", "pleated-tailored-trousers", "relaxed-cargo-pants", "slim-stretch-chinos", "suede-trucker-jacket"]);const purl=h=>STATIC_H.has(h)?'/product/'+h+'.html':'/product.html?h='+encodeURIComponent(h);
const pctOff=p=>p.compareAtPrice>p.price?Math.round((1-p.price/p.compareAtPrice)*100):0;
const shape=r=>{const cols=(r.colors||[]).map(c=>({name:c.name,swatch:c.swatch||{type:'hex',value:'#ddd'},images:(c.images||[]).map(m=>({src:baseOf(m.src).replace(/^\//,''),alt:m.alt||''}))}));
 const sizes=r.sizes&&r.sizes.length?r.sizes:['S','M','L','XL','XXL'],inv=r.inventory||{};
 return {handle:r.handle,title:r.title,media:r.media||{},category:r.category,subcategory:r.subcategory||'',tags:r.tags||[],price:r.price,compareAtPrice:r.compare_at_price,rating:+r.rating||0,reviewCount:r.review_count||0,sortRank:r.sort_rank??99,newRank:r.new_rank??99,badge:r.badge||(r.best_seller?'Best Seller':(r.is_new?'New':'')),
  description:r.description||'',fabric:r.fabric||'',care:r.care||[],colors:cols,options:[{name:'Color',values:cols.map(c=>c.name)},{name:'Size',values:sizes}],
  variants:cols.flatMap(c=>sizes.map(z=>({option1:c.name,option2:z,inventoryQuantity:+(inv[c.name+'|'+z]||0)})))}};
let DBL=null,DBT=0,DBP=null;
const PCKEY='tmf-pc-v1';
const pcRead=()=>{try{const o=JSON.parse(localStorage.getItem(PCKEY));if(o&&o.rows&&Date.now()-o.t<600000)return o.rows}catch(e){}return null};
const pcWrite=rows=>{try{const s=JSON.stringify({t:Date.now(),rows});if(s.length<1500000)localStorage.setItem(PCKEY,s)}catch(e){}};
const dbProducts=()=>{if(DBL&&Date.now()-DBT<60000)return Promise.resolve(DBL);
 if(DBP)return DBP;
 const cached=pcRead();
 const fp=dbq('/rest/v1/products?select=handle,title,category,subcategory,tags,price,compare_at_price,colors,sizes,inventory,description,fabric,care,badge,rating,review_count,sort_rank,new_rank,is_new,best_seller,media&status=eq.active&order=sort_rank.asc,created_at.desc&limit=500').then(r=>{DBL=r.map(shape);DBT=Date.now();DBP=null;pcWrite(DBL);return DBL}).catch(()=>{DBP=null;return DBL||cached||[]});
 DBP=fp;if(cached){DBL=cached;DBT=Date.now();return Promise.resolve(cached)}return fp};
let DBS=null;const dbSettings=()=>DBS||(DBS=dbq('/rest/v1/settings?select=value&key=eq.public').then(r=>(r&&r[0]&&r[0].value)||{}).catch(()=>{DBS=null;return null}));
let WA=WA0;
function applyWA(st){const d=String(st&&st.whatsapp||'').replace(/\D/g,'');if(d.length<10||d===WA)return;const o=WA;WA=d;$$('a[href*="wa.me/"]').forEach(a=>{a.href=a.href.replace('wa.me/'+o,'wa.me/'+d)})}
const dbReviews=(pid,lim)=>dbq('/rest/v1/reviews?select=customer_name,city,rating,text,product,reply,created_at,photo,photos,video&order=created_at.desc&limit='+(lim||50)+(pid?'&product_id=eq.'+encodeURIComponent(pid):'')).catch(()=>null);
const dbRevStats=()=>dbq('/rest/v1/reviews?select=rating&limit=1000').then(r=>({n:r.length,avg:r.length?r.reduce((a,x)=>a+x.rating,0)/r.length:0})).catch(()=>null);
/* ---- product cards built from database rows ---- */
const CHEX={black:'#17181c',white:'#ffffff',maroon:'#641220',beige:'#d8c3a5',cream:'#f1e8d5',olive:'#66663c','baby pink':'#efbfc9',pink:'#efbfc9',brown:'#5a3a26',chocolate:'#4a2c1c',grey:'#8f9296','light grey':'#c9cbce',charcoal:'#3c3f45',burgundy:'#5e1224','sky blue':'#a9cdea',blue:'#7fa8c9',navy:'#1f2a44','chocolate brown':'#4a2c1c','olive green':'#66663c','charcoal grey':'#3c3f45'};
const swBg=(p,c)=>{if(p&&p.category==='combos'){const nm=(c.name||'').toLowerCase().split('+').map(s=>s.trim());if(nm.length===2&&CHEX[nm[0]]&&CHEX[nm[1]])return `linear-gradient(90deg,${CHEX[nm[0]]} 50%,${CHEX[nm[1]]} 50%)`}return c.swatch&&c.swatch.type==='image'?'center/cover url('+esc(c.swatch.value)+')':esc((c.swatch&&c.swatch.value)||'#ddd')};
function cardHTML(p){const c0=p.colors[0]||{name:'',swatch:{value:'#ddd'},images:[]},b0=c0.images[0]?P_(c0.images[0].src):'';
 const sw=p.colors.map((c,k)=>`<button type="button" aria-label="${esc(c.name)}" aria-pressed="${k?'false':'true'}" style="background:${swBg(p,c)}" data-img="${esc(c.images[0]?P_(c.images[0].src):'')}"></button>`).join('');
 const o=pctOff(p);
 return `<article class="pc gi${(p.category==='combos'||p.category==='shirts')?' fill':''}" data-cat="${esc(p.category)}" data-price="${p.price}" data-rating="${p.rating}" data-rank="${p.sortRank}" data-q="${esc((p.title+' '+(CNM[p.category]||'')+' '+p.colors.map(c=>c.name).join(' ')).toLowerCase())}" style="--tt:${TN[p.category]||'var(--t1)'}"><a class="im" href="${purl(p.handle)}" data-vt>${p.badge?`<span class="bd">${esc(p.badge)}</span>`:''}${o?`<span class="off">−${o}%</span>`:''}<span class="shd" aria-hidden="true"></span><span class="fl">${b0?`<img src="${b0}-480.webp" srcset="${b0}-480.webp 480w, ${b0}-900.webp 900w" sizes="(min-width:1024px) 25vw, 50vw" alt="${esc(p.title)}" width="900" height="1200" loading="lazy" decoding="async" class="main">`:''}</span></a>
<div class="abw"><button type="button" class="addb" aria-label="Add ${esc(p.title)} to bag" data-add="${esc(JSON.stringify({h:p.handle,t:p.title,p:p.price,c:p.compareAtPrice,col:c0.name,s:'M',img:b0}))}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div>
<div class="meta"><p class="ct">${esc(CNM[p.category]||'')}</p><h3><a href="${purl(p.handle)}" data-vt>${esc(p.title)}</a></h3>${p.reviewCount?`<p class="rt">${ST_}${p.rating} <em>(${p.reviewCount})</em></p>`:''}<p class="pr tab">${o?`<s>${rs(p.compareAtPrice)}</s>`:''}${rs(p.price)}</p><button type="button" class="addcart" data-add="${esc(JSON.stringify({h:p.handle,t:p.title,p:p.price,c:p.compareAtPrice,col:c0.name,s:'M',img:b0}))}">Add to Cart</button>
<div class="sw" role="group" aria-label="Colours">${sw}</div></div></article>`}
const cardEl=p=>{const t=document.createElement('template');t.innerHTML=cardHTML(p).trim();const a=t.content.firstChild;return a};
function cardHandle(c){const a=$('a.im',c);if(!a)return null;const h=a.getAttribute('href');const m=h.match(/\/product\/([^/.]+)\.html/)||h.match(/[?&]h=([^&]+)/);return m&&decodeURIComponent(m[1])}
function patchCard(c,p){const t=$('.meta h3 a',c);if(t&&t.textContent!==p.title)t.textContent=p.title;const ct=$('.ct',c);if(ct)ct.textContent=CNM[p.category]||'';
 const o=pctOff(p);const pr=$('.pr',c);if(pr)pr.innerHTML=(o?`<s>${rs(p.compareAtPrice)}</s>`:'')+rs(p.price);
 let off=$('.off',c);if(o){if(!off){off=document.createElement('span');off.className='off';$('a.im',c).insertBefore(off,$('.shd',c))}off.textContent='−'+o+'%'}else if(off)off.remove();
 let bd=$('.bd',c);if(p.badge){if(!bd){bd=document.createElement('span');bd.className='bd';$('a.im',c).prepend(bd)}bd.textContent=p.badge}else if(bd)bd.remove();
 let rt=$('.rt',c);if(p.reviewCount){if(!rt){rt=document.createElement('p');rt.className='rt';pr.before(rt)}rt.innerHTML=`${ST_}${p.rating} <em>(${p.reviewCount})</em>`}else if(rt)rt.remove();
 Object.assign(c.dataset,{cat:p.category,price:p.price,rating:p.rating,rank:p.sortRank});c.dataset.q=(p.title+' '+(CNM[p.category]||'')+' '+p.colors.map(x=>x.name).join(' ')).toLowerCase();c.style.setProperty('--tt',TN[p.category]||'var(--t1)');
 const c0=p.colors[0];const m=$('img.main',c);if(c0&&c0.images[0]&&m&&!c.querySelector('.sw button[aria-pressed=false]')){const b=P_(c0.images[0].src);if(m.getAttribute('src')!==b+'-480.webp'){m.src=b+'-480.webp';m.srcset=`${b}-480.webp 480w, ${b}-900.webp 900w`}}
 const ab=$('.addb',c);if(ab){try{const d=JSON.parse(ab.dataset.add);d.t=p.title;d.p=p.price;d.c=p.compareAtPrice;ab.dataset.add=JSON.stringify(d)}catch(e){}}}
function reconcileGrid(g,list,map,add){const have=new Set();
 $$('.gi',g).forEach(c=>{const h=cardHandle(c),p=map[h];if(!p){c.remove();return}have.add(h);patchCard(c,p)});
 if(add)list.forEach(p=>{if(!have.has(p.handle))g.appendChild(cardEl(p))});
 return $$('.gi',g).length}
function dbEmptyShop(root){const e=$('#sempty',root);if(e){$('.t',e).textContent='New pieces are on the way';const q=$('p:not(.t)',e);if(q)q.textContent='Our first collection is landing soon. Check back shortly.'}}
const hid=(e,v)=>{if(!e)return;e.hidden=v;e.style.display=v?'none':''};
function applyHomeSettings(root,st){const h=st&&st.homepage;if(!h)return;
 const go=h.goBanner;if(go){const t1=$('[data-go-t1]',root),t2=$('[data-go-t2]',root),dc=$('[data-go-disc]',root),lk=$('[data-go-link]',root);if(go.t1&&t1)t1.textContent=go.t1;if(go.t2&&t2)t2.textContent=go.t2;if(dc&&(go.pct||go.label))dc.innerHTML=`<b>${esc(go.pct||'30%')}</b><i>${esc(go.label||'DISCOUNT')}</i>`;if(go.link&&lk)lk.href=go.link}
 const qb=h.quickButtons;if(Array.isArray(qb)&&qb.length){const html=qb.map(b=>`<a href="${esc(b.href||'/shop')}">${esc(b.label||'')}</a>`).join('');const w=$('[data-pills]',root);if(w)w.innerHTML=html;const w2=$('[data-pills2]',root);if(w2)w2.innerHTML=html}
 const secs=h.homeSections;if(Array.isArray(secs)&&secs.length){const main=$('#main');secs.forEach(s=>{const el=root.querySelector(`[data-sec="${s.id}"]`);if(!el)return;el.hidden=!s.on;if(s.on&&main)main.appendChild(el)})}}
async function hydrateHome(root,list,map){
 dbSettings().then(st=>applyHomeSettings(root,st)).catch(()=>{});
 const fav=$('[data-fav]',root);
 if(fav){const g=$('[data-grid]',fav);g.classList.add('hyd');const n=reconcileGrid(g,list,map,true);
  $$('.gi',g).sort((a,b)=>a.dataset.rank-b.dataset.rank).forEach(i=>g.appendChild(i));
  const seg=$('[data-seg]',fav);if(seg){const have=new Set(list.map(p=>p.category));$$('button',seg).forEach(b=>{const f=b.dataset.f;hid(b,f!=='all'&&!have.has(f))});
   const sel=$('button[aria-selected=true]',seg);if(sel&&sel.hidden)$('button[data-f=all]',seg).click()}
  fav._re&&fav._re();hid(fav,!n)}
 const csec=$('[data-combos]',root);if(csec){const cp=list.filter(p=>p.category==='combos');hid(csec,!cp.length);if(cp.length){const cg=$('[data-cgrid]',csec);if(cg)cg.innerHTML=cp.map(cardHTML).join('')}}
 const nt=list.length;const chip=$('.ht .chip.fx',root);if(chip)chip.lastChild.textContent=nt?` New season · ${nt} piece${nt>1?'s':''} just landed`:' New season · coming soon';
 const hm=$('.hm .glass',root);if(hm){const a=$('a.dt',hm);const h=a&&a.getAttribute('href').match(/product\/([^/.]+)\.html/);const p=h&&map[h[1]];if(!p)hid(hm,true);else{hid(hm,false);$('.pr',hm).innerHTML=`<span class="pn">${esc(p.title)}</span>${rs(p.price)}${pctOff(p)?`<s>${rs(p.compareAtPrice)}</s>`:''}`}}
 {const st0=await dbSettings().catch(()=>null),hl=st0&&st0.homepage&&st0.homepage.heroLink;if(hm&&hl&&hl.id){const a0=$('a.dt',hm);
   if(hl.kind==='combo'){const cs=await dbCombos().catch(()=>null),c=(cs||[]).find(x=>x.id===hl.id);if(c&&a0){a0.setAttribute('href','/combo/'+c.id);const sum=comboSum(c,map);$('.pr',hm).innerHTML=`<span class="pn">${esc(c.name)}</span>${rs(c.price)}${sum>c.price?`<s>${rs(sum)}</s>`:''}`;const ab=$('button[data-add]',hm);if(ab){const l=document.createElement('a');l.className='btn btn-p';l.href='/combo/'+c.id;l.textContent='Shop the kit';ab.replaceWith(l)}const nm=$('.hmt .nm',root);if(nm)nm.textContent=c.name;const me=$('#hmedia',root);if(me&&!me.dataset.lk){me.dataset.lk='1';me.style.cursor='pointer';me.addEventListener('click',()=>{go('/combo/'+c.id,true,null)})}hid(hm,false)}}
   else{const p0=map[hl.id];if(p0&&a0){a0.setAttribute('href',purl(p0.handle));$('.pr',hm).innerHTML=`<span class="pn">${esc(p0.title)}</span>${rs(p0.price)}${pctOff(p0)?`<s>${rs(p0.compareAtPrice)}</s>`:''}`;hid(hm,false)}}}}
 const bp=$('.hm .hmt .chip',root);if(bp)hid(bp,!!(hm&&hm.hidden));
 const ow=$('.pchip',root);if(ow){const m=ow.querySelector('a').getAttribute('href').match(/product\/([^/.]+)\.html/);const p=m&&map[m[1]];hid(ow,!p);if(p){$('p',ow).textContent=p.title;$('small',ow).textContent='In this look · '+rs(p.price)}}
 const off=$('.ot',root);if(off){const n=list.filter(p=>pctOff(p)>0).length;const sb=off.querySelector('.sub');if(sb&&sb.firstChild)sb.firstChild.textContent=n?`${n} piece${n>1?'s':''} · code TMF30 `:'Coming soon ';const sw=off.querySelector('.swing,.hook');$$('.swing,.hook',off).forEach(x=>hid(x,!n))}
 $$('a.cat',root).forEach(a=>{const m=a.getAttribute('href').match(/c=([a-z]+)/);if(!m)return;if(m[1]==='offers')return;const n=list.filter(p=>p.category===m[1]).length;const c=$('.c',a);if(c)c.textContent=n?`${n} piece${n>1?'s':''}`:'Coming soon';/* cat images always visible (branding) */});
 const [rv,rs_]=await Promise.all([dbReviews(null,3),dbRevStats()]);
 const sec=$('#hrev',root);if(sec&&rv){const box=$('.revs',sec);box.innerHTML=rv.map((r,i)=>`<figure class="tile rv" style="--i:${i}"><div><div class="stars" aria-label="${r.rating} out of 5 stars">${ST_.repeat(r.rating)}</div><blockquote>“${esc(r.text)}”</blockquote></div><figcaption><i>${esc((r.customer_name||'?')[0].toUpperCase())}</i><div><p>${esc(r.customer_name)}</p><small>${esc([r.city,r.product].filter(Boolean).join(' · '))}</small></div></figcaption></figure>`).join('');
  hid(sec,!rv.length);if(rv.length)box.classList.add('in')}
 const hr=$('.hrate',root);if(hr&&rs_){if(!rs_.n)hid(hr,true);else{hid(hr,false);const st=$('.st',hr);st.innerHTML=ST_+' '+rs_.avg.toFixed(1)+' average';const sm=st.nextElementSibling;if(sm)sm.textContent='from '+rs_.n+' review'+(rs_.n>1?'s':'')}}}
function hydrateShop(root,list,map){const g=$('#sgrid',root);if(!g)return;g.classList.add('hyd');const n=reconcileGrid(g,list,map,true);if(!n)dbEmptyShop(root);root._shopRe&&root._shopRe()}
function unavailable(root){const s=$('[data-pdp]',root);const nx=document.createElement('div');nx.className='tile nx';nx.innerHTML='<h2 class="disp">This piece isn’t available</h2><p>It may have sold out or moved. Have a look at what’s new.</p><a class="btn btn-p" href="/shop">Shop all</a>';
 if(s){s.replaceChildren(nx);s.removeAttribute('data-pdp');const st=$('.sticky',root);if(st)st.remove()}$$('.pairs',root).forEach(x=>x.remove());document.body.removeAttribute('data-cta')}
const rvPh=r=>(Array.isArray(r.photos)&&r.photos.length?r.photos:(r.photo?[r.photo]:[]));
function revItems(rv){return rv.map(r=>`<div class="rvi"><div class="rvh2"><span class="rav">${esc((r.customer_name||'?').trim().charAt(0).toUpperCase())}</span><div><b>${esc(r.customer_name)}</b><small>${r.city?esc(r.city)+' · ':''}${new Date(r.created_at).toLocaleDateString('en-PK',{day:'numeric',month:'short',year:'numeric'})}</small></div><span class="rvv">Verified review</span></div><div class="stars" aria-label="${r.rating} out of 5 stars">${ST_.repeat(r.rating)}</div><p>${esc(r.text)}</p>${rvPh(r).length?`<div class="rvpr">${rvPh(r).map(u=>`<button type="button" class="rvim" data-full="${esc(u)}" aria-label="View customer photo"><img src="${esc(u)}" alt="Customer photo" loading="lazy"></button>`).join('')}</div>`:''}${r.video?`<video class="rvvd" src="${esc(r.video)}" controls playsinline preload="metadata"></video>`:''}${r.reply?`<div class="rrp"><b>TMF:</b> ${esc(r.reply)}</div>`:''}</div>`).join('')}

/* ---- named photo slots (products.media): Front, Back, Model, Video, Fabric & Texture. Empty slots are hidden; the colour photos stay the fallback ---- */
const SLOT_NAMES=[['front','Front'],['back','Back'],['video','Video'],['fabric','Fabric & Texture']];
const slotsOf=p=>{const m=(p&&p.media)||{},out={};SLOT_NAMES.forEach(([k])=>{if(k==='video'){if(m.video&&m.video.src)out.video={src:P_(m.video.src),poster:m.video.poster?P_(m.video.poster):''}}
 else{const a=(Array.isArray(m[k])?m[k]:[]).filter(Boolean).map(x=>P_(baseOf(x)));if(a.length)out[k]=a}});return out};
/* gallery mode: named slot photos join the swipe gallery as extra slides; the slot bar scrolls to them */
function renderSlotsGal(root,p,st,gal){const S=slotsOf(p),keys=SLOT_NAMES.map(x=>x[0]).filter(k=>S[k]);if(!keys.length)return;
 galSlides(gal).filter(f=>f.dataset.slot).forEach(f=>f.remove());
 const label=k=>SLOT_NAMES.find(x=>x[0]===k)[1];
 const have=new Set(galSlides(gal).map(f=>f.dataset.b));
 keys.forEach(k=>{if(k==='video')return;(S[k]||[]).forEach(u=>{if(have.has(u))return;have.add(u);galAddSlide(root,galSlideEl(u,p.title+' — '+label(k),k))})});
 if(S.video){const f=document.createElement('figure');f.className='gslide';f.dataset.slot='video';f.dataset.b=S.video.src;
  f.innerHTML=`<video class="gsvid" src="${esc(S.video.src)}"${S.video.poster?` poster="${esc(S.video.poster)}"`:''} muted loop playsinline controls preload="metadata"></video>`;galAddSlide(root,f)}
 const bar=document.createElement('div');bar.className='slots';bar.setAttribute('role','tablist');bar.setAttribute('aria-label','Product photos');
 bar.innerHTML=keys.map(k=>{const u=k==='video'?S.video.poster:(S[k]&&S[k][0]?S[k][0]+'-480.webp':'');return `<button type="button" role="tab" aria-selected="false" data-slot="${k}"><span class="st">${u?`<img src="${esc(u)}" alt="" loading="lazy">`:''}${k==='video'?'<i class="vp"></i>':''}</span><b>${esc(label(k))}</b></button>`}).join('');
 st.insertAdjacentElement('afterend',bar);
 bar.addEventListener('click',ev=>{const b=ev.target.closest('[data-slot]');if(!b)return;const sl=galSlides(gal),t=sl.find(x=>x.dataset.slot===b.dataset.slot);if(t)galGo(gal,sl.indexOf(t))});
 gal._slotSync=cur=>{const k=cur&&cur.dataset?cur.dataset.slot:null;$$('[data-slot]',bar).forEach(b=>b.setAttribute('aria-selected',String(!!k&&b.dataset.slot===k)))};galPaint(root,gal)}
function renderSlots(root,p){const pv=$('.pv',root),st=$('.stage',root);if(!st||!p)return;
 st.querySelectorAll(':scope > .slots,:scope > .slotthumbs').forEach(n=>n.remove());if(st.parentNode)st.parentNode.querySelectorAll(':scope > .slots').forEach(n=>n.remove());
 const gal=$('#gal',root);if(gal){renderSlotsGal(root,p,st,gal);return}
 if(!pv)return;
 const S=slotsOf(p),keys=SLOT_NAMES.map(x=>x[0]).filter(k=>S[k]);if(!keys.length)return;
 const label=k=>SLOT_NAMES.find(x=>x[0]===k)[1];
 const bar=document.createElement('div');bar.className='slots';bar.setAttribute('role','tablist');bar.setAttribute('aria-label','Product photos');
 bar.innerHTML=keys.map(k=>{const u=k==='video'?S.video.poster:S[k][0]+'-480.webp';return `<button type="button" role="tab" aria-selected="false" data-slot="${k}"><span class="st">${u?`<img src="${u}" alt="" loading="lazy">`:''}${k==='video'?'<i class="vp"></i>':''}</span><b>${esc(label(k))}</b></button>`}).join('');
 const th=document.createElement('div');th.className='slotthumbs';th.hidden=true;st.append(th);st.insertAdjacentElement('afterend',bar);
 let cur=keys[0],ci=0;
 const show=(k,i)=>{cur=k;ci=i;$$('[data-slot]',bar).forEach(b=>{const on=b.dataset.slot===k;b.setAttribute('aria-selected',String(on));if(on&&bar.scrollTo){const l=b.offsetLeft-8;bar.scrollTo({left:l,behavior:'smooth'})}});st.classList.toggle('fullbleed',k!=='front'&&k!=='back');
  let v=pv.querySelector('.slotvid');const mg=$('.mg',pv);
  if(k==='video'){if(!v){v=document.createElement('video');v.className='slotvid';v.muted=true;v.loop=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';
    v.addEventListener('click',()=>v.paused?v.play().catch(()=>{}):v.pause());pv.appendChild(v);
    const pb=document.createElement('button');pb.type='button';pb.className='svp';pb.setAttribute('aria-label','Play or pause video');pb.innerHTML='<i></i>';pb.addEventListener('click',e=>{e.stopPropagation();v.paused?v.play().catch(()=>{}):v.pause()});pv.appendChild(pb);
    const sync=()=>{pb.classList.toggle('on',!v.paused)};v.addEventListener('play',sync);v.addEventListener('pause',sync);v.addEventListener('ended',sync)}
   const pbn=pv.querySelector('.svp');if(pbn)pbn.hidden=false;
   if(v.getAttribute('src')!==S.video.src)v.src=S.video.src;v.poster=S.video.poster||'';v.hidden=false;if(mg)mg.hidden=true;v.play().catch(()=>{});th.hidden=true;th.innerHTML='';return}
  if(v){v.pause();v.hidden=true}{const pbn=pv.querySelector('.svp');if(pbn)pbn.hidden=true}if(mg)mg.hidden=false;
  const list=S[k],u=list[Math.min(i,list.length-1)],img=$('#pimg',root);
  if(img){img.src=u+'-480.webp';img.srcset=`${u}-480.webp 480w, ${u}-900.webp 900w`;img.alt=p.title+' — '+label(k)}
  if(list.length>1){th.hidden=false;th.innerHTML=list.map((x,j)=>`<button type="button" aria-selected="${j===i}" data-i="${j}" aria-label="${esc(label(k))} photo ${j+1}"><img src="${x}-480.webp" alt="" loading="lazy"></button>`).join('')}
  else{th.hidden=true;th.innerHTML=''}};
 bar.addEventListener('click',ev=>{const b=ev.target.closest('[data-slot]');if(b)show(b.dataset.slot,0)});
 th.addEventListener('click',ev=>{const b=ev.target.closest('[data-i]');if(b)show(cur,+b.dataset.i)});
 let sx0=null;pv.addEventListener('touchstart',e=>{sx0=e.touches[0].clientX},{passive:true});pv.addEventListener('touchend',e=>{if(sx0==null)return;const dx=e.changedTouches[0].clientX-sx0;sx0=null;if(Math.abs(dx)<40)return;const bs=$$('button[data-i]',th);if(bs.length<2)return;const c0=bs.findIndex(b=>b.getAttribute('aria-selected')==='true');const n=c0+(dx<0?1:-1);if(n>=0&&n<bs.length)bs[n].click()},{passive:true});
 show(keys[0],0)}
async function hydratePdp(root,list,map){const s=$('[data-pdp]',root);if(!s)return;let d;try{d=JSON.parse(s.dataset.pdp)}catch(e){return}
 const p=map[d.h];if(!p){unavailable(root);return}
 renderSlots(root,p);
 const pr=$('.prow',root);if(pr){const o=pctOff(p);pr.innerHTML=`<span class="p tab">${rs(p.price)}</span>${o?`<s class="tab">${rs(p.compareAtPrice)}</s><span class="sv">−${o}%</span>`:''}<span class="rr">${p.reviewCount?`${ST_} ${p.rating} · ${p.reviewCount} review${p.reviewCount>1?'s':''}`:'No reviews yet'}</span>`}
 const stock={};p.variants.forEach(v=>stock[v.option1+'|'+v.option2]=v.inventoryQuantity);
 document.dispatchEvent(new CustomEvent('tmf:pdp',{detail:{h:d.h,p:p.price,c:p.compareAtPrice,stock}}));
 const g=$('.pairs .grid',root);if(g){const n=reconcileGrid(g,list,map,false);$$('.gi',g).forEach((c,i)=>{if(cardHandle(c)===d.h)c.remove()});if(!$$('.gi',g).length)hid($('.pairs',root),true)}
 const rv=await dbReviews(d.h);const L=$('#rvl',root);if(L&&rv){L.innerHTML=rv.length?revItems(rv):'<div class="rve"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z"/></svg><b>No reviews yet</b><p>Be the first to share how it fits and feels.</p></div>';const sm=$('#rvsum',root);if(sm&&rv.length){const avg=rv.reduce((a,x)=>a+x.rating,0)/rv.length,ph=rv.flatMap(x=>rvPh(x).map(u=>({photo:u})));sm.hidden=false;sm.innerHTML=`<div class="rva"><b>${avg.toFixed(1)}</b><span class="stars">${ST_.repeat(Math.round(avg))}</span><small>${rv.length} review${rv.length>1?'s':''}</small></div>${ph.length?`<div class="rvps">${ph.slice(0,6).map(x=>`<button type="button" class="rvim" data-full="${esc(x.photo)}" aria-label="View customer photo"><img src="${esc(x.photo)}" alt="" loading="lazy"></button>`).join('')}</div>`:''}`}}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.rvim');if(!b)return;const u=b.dataset.full||(b.querySelector('img')||{}).src;if(!u)return;const o=document.createElement('div');o.className='rvbig';o.innerHTML='<img alt="Customer photo"><button type="button" aria-label="Close">×</button>';o.querySelector('img').src=u;o.addEventListener('click',()=>o.remove());document.body.appendChild(o)});
async function rvCompress(file){const bm=await createImageBitmap(file);const k=Math.min(1,900/Math.max(bm.width,bm.height)),w=Math.round(bm.width*k),h=Math.round(bm.height*k),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(bm,0,0,w,h);return await new Promise(r=>c.toBlob(r,'image/webp',.8))}
async function rvSqueeze(file){const url=URL.createObjectURL(file),v=document.createElement('video');v.src=url;v.muted=true;v.playsInline=true;
 await new Promise((res,rej)=>{v.onloadedmetadata=res;v.onerror=()=>rej(new Error('read'))});
 if(v.duration>20.5){URL.revokeObjectURL(url);throw new Error('long')}
 const W=480,H=Math.max(2,Math.round(W*v.videoHeight/v.videoWidth/2)*2),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 const mime=MediaRecorder.isTypeSupported('video/mp4;codecs=avc1.42E01E')?'video/mp4;codecs=avc1.42E01E':(MediaRecorder.isTypeSupported('video/webm;codecs=vp9')?'video/webm;codecs=vp9':'video/webm');
 const rec=new MediaRecorder(c.captureStream(24),{mimeType:mime,videoBitsPerSecond:700000}),ch=[];rec.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
 const done=new Promise(r=>rec.onstop=r);rec.start(250);await v.play();
 const tick=()=>{if(v.ended||v.paused)return;g.drawImage(v,0,0,W,H);requestAnimationFrame(tick)};tick();
 await new Promise(r=>{v.onended=r;setTimeout(r,21000)});rec.stop();await done;URL.revokeObjectURL(url);
 const type=mime.startsWith('video/mp4')?'video/mp4':'video/webm';return new Blob(ch,{type})}
async function rvUploadV(blob){const ext=blob.type==='video/mp4'?'mp4':'webm',n='rv/'+Math.random().toString(36).slice(2,12)+Date.now().toString(36).slice(-4)+'.'+ext;const r=await fetch(DBU+'/storage/v1/object/media/'+n,{method:'POST',headers:{apikey:DBK,Authorization:'Bearer '+DBK,'Content-Type':blob.type,'x-upsert':'false'},body:blob});if(!r.ok)throw new Error('upload');return DBU+'/storage/v1/object/public/media/'+n}
async function rvUpload(blob){const n='rv/'+Math.random().toString(36).slice(2,12)+Date.now().toString(36).slice(-4)+'.webp';const r=await fetch(DBU+'/storage/v1/object/media/'+n,{method:'POST',headers:{apikey:DBK,Authorization:'Bearer '+DBK,'Content-Type':'image/webp','x-upsert':'false'},body:blob});if(!r.ok)throw new Error('upload');return DBU+'/storage/v1/object/public/media/'+n}
function reviewForm(root){const f=$('#rvf',root);if(!f)return;const stars=$('#rvs',root);let val=0;const msg=$('#rvm',root);const rvt=$('#rvt',root);if(rvt)rvt.addEventListener('click',()=>{f.hidden=false;rvt.hidden=true;f.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})});
 const pin=$('#rvp',f),pg=$('#rvg',f),pl=$('#rvpl',f),ptx=$('#rvpt',f);let pbl=[];
 const pdraw=()=>{$$('.rvth',pg).forEach(x=>x.remove());pbl.forEach((o,ix)=>{const d=document.createElement('div');d.className='rvth';d.innerHTML='<img alt="Selected photo"><button type="button" aria-label="Remove photo">×</button>';d.querySelector('img').src=o.u;d.querySelector('button').onclick=()=>{URL.revokeObjectURL(o.u);pbl.splice(ix,1);pdraw()};pg.insertBefore(d,pl)});pl.hidden=pbl.length>=3;ptx.textContent=pbl.length?'Add another':'Add photos'};
 const pclear=()=>{pbl.forEach(o=>URL.revokeObjectURL(o.u));pbl=[];if(pin)pin.value='';pdraw()};
 let vblob=null;const vin=$('#rvv',f),vim=$('#rvvi',f),vtx=$('#rvvt',f),vv=$('#rvvv',f),vl=$('#rvvl',f),vs=$('#rvvs',f);const vclear=()=>{vblob=null;if(vin)vin.value='';if(vv)vv.hidden=true;if(vl)vl.hidden=false;if(vtx)vtx.textContent='Add video'};
 if($('#rvvx',f))$('#rvvx',f).addEventListener('click',vclear);
 if(vin)vin.addEventListener('change',async()=>{const fl=vin.files[0];if(!fl)return;if(!/^video\//.test(fl.type)&&!/\.(mp4|mov|webm|3gp|m4v)$/i.test(fl.name)){vclear();return}vtx.textContent='Compressing…';vs.textContent='';try{vblob=await rvSqueeze(fl);if(vblob.size>8*1048576)throw new Error('big');vim.src=URL.createObjectURL(vblob);vs.textContent=(fl.size/1048576).toFixed(1)+' MB → '+(vblob.size/1048576).toFixed(1)+' MB';vv.hidden=false;vl.hidden=true}catch(e){vclear();vtx.textContent=e.message==='long'?'Video is over 20 seconds':'Could not use this video'}});
 if(pin)pin.addEventListener('change',async()=>{const fs=[...pin.files].filter(x=>/^image\//.test(x.type)).slice(0,3-pbl.length);pin.value='';if(!fs.length)return;ptx.textContent='Preparing…';for(const fl of fs){try{const bl=await rvCompress(fl);pbl.push({b:bl,u:URL.createObjectURL(bl)})}catch(e){}}pdraw()});
 stars.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;val=+b.dataset.r;$$('button',stars).forEach(x=>{x.classList.toggle('on',+x.dataset.r<=val);x.setAttribute('aria-checked',+x.dataset.r===val)})});
 f.addEventListener('submit',async ev=>{ev.preventDefault();const v=Object.fromEntries(new FormData(f));const say=(m,e)=>{msg.textContent=m;msg.classList.toggle('err',!!e)};
  if(v.website)return;if(!val)return say('Please tap a star rating.',1);if(String(v.name||'').trim().length<2)return say('Please add your name.',1);if(String(v.text||'').trim().length<3)return say('Please write a few words.',1);
  let last=0;try{last=+localStorage.getItem('tmf-rv-t')||0}catch(e){}if(Date.now()-last<45000)return say('One moment — you just sent a review.',1);
  const d=JSON.parse($('[data-pdp]',root).dataset.pdp),btn=$('#rvb',root);btn.disabled=true;say((pbl.length||vblob)?'Uploading…':'Sending…');
  try{let photos=[],video=null;for(const o of pbl){try{photos.push(await rvUpload(o.b))}catch(e){}}const photo=photos[0]||null;if(vblob){try{video=await rvUploadV(vblob)}catch(e){video=null}}
   await dbq('/rest/v1/reviews',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({product_id:d.h,product:d.t,customer_name:v.name.trim().slice(0,60),city:(v.city||'').trim().slice(0,40),rating:val,text:v.text.trim().slice(0,800),photo,photos,video})},12000);
   try{localStorage.setItem('tmf-rv-t',Date.now())}catch(e){}
   pclear();vclear();f.innerHTML='<p class="eb">Thank you</p><p style="color:var(--ink-soft)">Your review is with us and will appear here once we’ve approved it.</p>'}
  catch(e){btn.disabled=false;say('Could not send right now. Please try again in a moment.',1)}})}
/* a product that exists only in the database (added in the admin) renders on product.html?h=handle, built from the same page layout */
async function dynPdp(root){const h=new URLSearchParams(location.search).get('h')||decodeURIComponent(location.pathname.replace(/^\/product\//,'').replace(/\.html$/,'').replace(/\/$/,''));const list=await dbProducts();const p=list&&list.find(x=>x.handle===h);
 root.removeAttribute('data-dyn');if(!p){unavailable(root);return}
 const s=$('[data-pdp]',root),c0=p.colors[0]||{name:'',swatch:{value:'#ddd'},images:[]},im0=c0.images[0]?P_(c0.images[0].src):'';
 const bg=c=>c.swatch&&c.swatch.type==='image'?`center/cover url(${esc(c.swatch.value)})`:esc((c.swatch&&c.swatch.value)||'#ddd');
 s.dataset.pdp=JSON.stringify({h:p.handle,t:p.title,p:p.price,c:p.compareAtPrice,tint:TN[p.category]||'var(--t1)',colors:p.colors.map(c=>({n:c.name,hex:(c.swatch&&c.swatch.value)||'#ddd',img:c.images[0]?P_(c.images[0].src):'',imgs:c.images.map(m=>P_(m.src))})),stock:Object.fromEntries(p.variants.map(v=>[v.option1+'|'+v.option2,v.inventoryQuantity]))});
 const chev=$('.bc svg',root).outerHTML;$('.bc',root).innerHTML=`<a href="/shop">Shop</a>${chev}<a href="/shop?c=${esc(p.category)}">${esc(CNM[p.category]||'')}</a>${chev}<span aria-current="page">${esc(p.title)}</span>`;
 const stage=$('.stage',root);stage.style.setProperty('--tt',TN[p.category]||'var(--t1)');
 /* swipe gallery from every colour image, in data order (first slide keeps #pimg for the zoom flight) */
 {const seen=new Set(),sl=[];
  p.colors.forEach((c,k)=>c.images.forEach(m=>{const b=P_(m.src);if(seen.has(b))return;seen.add(b);sl.push({k,b,alt:m.alt||p.title})}));
  const gal=document.createElement('div');gal.className='gal';gal.id='gal';gal.tabIndex=0;gal.setAttribute('aria-label','Product images — scroll or swipe for more');
  gal.innerHTML=sl.map((x,n)=>`<figure class="gslide" data-c="${x.k}" data-b="${esc(x.b)}"><img${n===0?' id="pimg" fetchpriority="high"':' loading="lazy"'} src="${esc(x.b)}-900.webp" srcset="${esc(x.b)}-480.webp 480w, ${esc(x.b)}-900.webp 900w, ${esc(x.b)}-1200.webp 960w" sizes="(min-width:1024px) 58vw, 100vw" alt="${esc(x.alt)}" width="900" height="1200" decoding="async"></figure>`).join('');
  const pv=$('.pv',root),mv=$('.mv',root),vt=$('.vt',root);if(pv)pv.remove();if(mv)mv.remove();if(vt)vt.remove();stage.querySelectorAll(':scope > .gal,:scope > .gnav').forEach(n=>n.remove());stage.classList.remove('model');stage.append(gal);
  const oldr=stage.parentElement?stage.parentElement.querySelector(':scope > .dotsrow'):null;if(oldr)oldr.remove();
  if(sl.length>1){const dr=document.createElement('div');dr.className='dotsrow';dr.innerHTML=`<div class="gdots" role="group" aria-label="Choose image">${sl.map((x,n)=>`<button type="button" aria-label="Image ${n+1}" aria-pressed="${n===0}" data-g="${n}"></button>`).join('')}</div>`;stage.after(dr)}}
 $('.info .top .eb',root).textContent=CNM[p.category]||'';const tp=$('.info .top',root);$$('span',tp).forEach(x=>x.remove());if(p.badge){const b=document.createElement('span');b.textContent=p.badge;tp.append(b)}
 const h1=$('h1.disp',root);h1.setAttribute('aria-label',p.title);h1.innerHTML=wordsHTML(p.title);
 $('#cname',root).textContent=c0.name;$('#sws',root).innerHTML='<span class="ring" aria-hidden="true"></span>'+p.colors.map((c,k)=>`<button type="button" aria-pressed="${k?'false':'true'}" aria-label="${esc(c.name)}" data-c="${k}"><i style="background:${p.category==='combos'?swBg(p,c):bg(c)}"></i></button>`).join('');
 if(p.category==='combos'){const lg=$('fieldset legend',root);if(lg&&lg.childNodes[0])lg.childNodes[0].textContent='Combo ';
  if(!$('.incl',root)){const pr=$('.prow',root);if(pr){const ic2=document.createElement('p');ic2.className='incl';ic2.innerHTML='<b>2-piece set</b><span>Includes '+p.title.split('+').map(s=>esc(s.trim())).join(' + ')+'</span>';pr.after(ic2)}}}
 const sizes=p.options[1].values,gd=$('.gd',root).outerHTML,def=sizes.includes('M')?'M':sizes[0];$('#szs',root).innerHTML=sizes.map(z=>`<button type="button" aria-pressed="${z===def?'true':'false'}" data-s="${esc(z)}">${esc(z)}</button>`).join('')+gd;$('#sname',root).textContent=def;
 $('#wabtn',root).href='https://wa.me/'+WA+'?text='+encodeURIComponent('Hi TMF, I want to order: '+p.title);
 $('.dsc',root).textContent=p.description;const dl=$('[data-p=details] ul',root);dl.innerHTML=`${p.fabric?`<li>${esc(p.fabric)}</li>`:''}<li>Available in ${p.colors.length} colour${p.colors.length>1?'s':''} · sizes ${esc(sizes[0])}–${esc(sizes[sizes.length-1])}</li>`;
 $('[data-p=care] ul',root).innerHTML=p.care.map(c=>`<li>${esc(c)}</li>`).join('');
 const st=$('.sticky',root);if(im0)$('#sthumb',root).src=im0+'-480.webp';$('.tx b',st).textContent=p.title;
 const gr=$('.pairs .grid',root);const others=list.filter(x=>x.handle!==p.handle).sort((a,b)=>(b.category===p.category)-(a.category===p.category)).slice(0,4);gr.innerHTML=others.map(cardHTML).join('');if(!others.length)$('.pairs',root).remove();
 renderSlots(root,p);document.title=p.title+' — The Men’s Fashion';const md=document.querySelector('meta[name=description]');if(md)md.content=(p.description||'').slice(0,158);const cn=document.querySelector('link[rel=canonical]');if(cn)cn.href=location.origin+'/product/'+p.handle}
async function hydrate(root){const pg=root.dataset.page;
 const [list,st]=await Promise.all([dbProducts(),dbSettings()]);if(st)applyWA(st);
 if(pg==='combos')hydrateCombos(root).catch(()=>{});if(pg==='combo')hydrateCombo(root).catch(()=>{});
 if(list){const map=Object.fromEntries(list.map(p=>[p.handle,p]));
  if(pg==='home')await hydrateHome(root,list,map);else if(pg==='shop')hydrateShop(root,list,map);else if(pg==='product')await hydratePdp(root,list,map)}
}
async function flushOrders(){let q=[];try{q=JSON.parse(localStorage.getItem('tmf-orders-pending'))||[]}catch(e){}if(!q.length)return;const left=[];
 for(const o of q){try{await dbq('/rest/v1/orders',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(orderRow(o))},8000)}catch(e){if(e.status!==409&&e.status!==400)left.push(o)}}
 try{localStorage.setItem('tmf-orders-pending',JSON.stringify(left))}catch(e){}}
const orderRow=o=>({id:o.id,customer_name:o.name,phone:o.phone,city:o.city,zip:o.zip||'',address:o.address,notes:o.notes||'',items:o.items,subtotal:o.subtotal??o.total,shipping:o.shipping||0,discount:o.discount||0,coupon:o.coupon||null,total:o.total,payment:o.payment||'COD'});

/* ---------- combos: outfit bundles (admin_items 'combos', public only when active) ---------- */
let CMB=null,CMBT=0,CMBP=null;
const dbCombos=()=>{if(CMB&&Date.now()-CMBT<60000)return Promise.resolve(CMB);
 return CMBP||(CMBP=dbq('/rest/v1/admin_items?select=id,data&collection=eq.combos&order=pos.asc').then(r=>{CMB=(r||[]).map(x=>({...x.data,id:(x.data&&x.data.id)||x.id})).filter(c=>c.status==='active');CMBT=Date.now();CMBP=null;return CMB}).catch(()=>{CMBP=null;return CMB}))};
const comboSum=(c,map)=>(c.items||[]).reduce((a,x)=>a+((map[x.handle]&&map[x.handle].price)||0),0);
const comboImg=(c,map)=>{if(c.image)return baseOf(P_(c.image));const f=(c.items||[]).map(x=>map[x.handle]).find(p=>p&&p.colors[0]&&p.colors[0].images[0]);return f?baseOf(P_(f.colors[0].images[0].src)):''};
const comboCard=(c,map,i)=>{const sum=comboSum(c,map),img=comboImg(c,map),names=(c.items||[]).map(x=>esc((map[x.handle]||{}).title||x.handle)).join(' + ');
 return `<article class="pc gi combo-card"><a class="im" href="/combo/${esc(c.id)}"><span class="fl">${img?`<img class="main" src="${esc(img)}-480.webp" srcset="${esc(img)}-480.webp 480w, ${esc(img)}-900.webp 900w" sizes="(min-width:1024px) 25vw, 50vw" alt="${esc(c.name)}" width="480" height="600"${i<2?'':' loading="lazy"'}>`:''}</span>${sum>c.price?`<span class="off">−${Math.round((1-c.price/sum)*100)}%</span>`:''}</a>
 <div class="meta"><p class="ct">Combo · ${(c.items||[]).length} pieces</p><h3><a href="/combo/${esc(c.id)}">${esc(c.name)}</a></h3><p class="rt">${names}</p><p class="pr tab">${sum>c.price?`<s>${rs(sum)}</s>`:''}${rs(c.price)}</p></div></article>`};
async function hydrateCombos(root){const g=$('#cgrid',root);if(!g)return;const [list,cs]=await Promise.all([dbProducts(),dbCombos()]);
 const map=Object.fromEntries((list||[]).map(p=>[p.handle,p]));const e=$('#cempty',root);
 if(!cs||!cs.length){const ps=(list||[]).filter(p=>p.category==='combos');if(ps.length){g.innerHTML=ps.map(cardHTML).join('');if(e)e.hidden=true;return}g.innerHTML='';if(e)e.hidden=false;return}
 g.innerHTML=cs.map((c,i)=>comboCard(c,map,i)).join('');if(e)e.hidden=true}
const stockOf=(p,col,size)=>{const v=p.variants.find(x=>x.option1===col&&x.option2===size);return v?v.inventoryQuantity:0};
async function hydrateCombo(root){const body=$('#cbody',root);if(!body)return;
 const id=new URLSearchParams(location.search).get('c')||decodeURIComponent(location.pathname.replace(/^\/combo\//,'').replace(/\.html$/,'').replace(/\/$/,''));
 const [list,cs]=await Promise.all([dbProducts(),dbCombos()]);const map=Object.fromEntries((list||[]).map(p=>[p.handle,p]));
 const c=(cs||[]).find(x=>x.id===id);
 if(!c||!(c.items||[]).length||!c.items.every(x=>map[x.handle])){body.innerHTML='<div class="tile empty"><p class="t">This combo is not available</p><p><a href="/combos">See all combos</a></p></div>';return}
 document.title=c.name+' — The Men’s Fashion';const sum=comboSum(c,map),img=comboImg(c,map);
 /* choices per item: the first colour and size that are in stock */
 const st=c.items.map(x=>{const p=map[x.handle];let ci=p.colors.findIndex(cl=>p.options[1].values.some(z=>stockOf(p,cl.name,z)>0));if(ci<0)ci=0;const col=p.colors[ci].name;
  const sz=p.options[1].values.find(z=>stockOf(p,col,z)>0)||p.options[1].values[0];return {c:ci,size:sz}});
 const colHTML=(p,k)=>p.colors.map((cl,j)=>{const bg=cl.swatch&&cl.swatch.type==='image'?`url(${esc(cl.swatch.value)}) center/cover`:esc((cl.swatch&&cl.swatch.value)||'#ddd');return `<button type="button" aria-pressed="${st[k].c===j}" aria-label="${esc(cl.name)}" data-k="${k}" data-c="${j}"><i style="background:${bg}"></i></button>`}).join('');
 const szHTML=(p,k)=>{const col=p.colors[st[k].c].name;return p.options[1].values.map(z=>{const n=stockOf(p,col,z);return `<button type="button" aria-pressed="${st[k].size===z}" data-k="${k}" data-s="${esc(z)}"${n?'':' disabled title="Sold out"'}>${esc(z)}</button>`}).join('')};
 const items=c.items.map((x,k)=>{const p=map[x.handle];return `<div class="cbi" data-k="${k}"><p class="cbi-h"><b>${esc(p.title)}</b><small class="tab">${rs(p.price)}</small></p>
  <div class="cbi-c sws" role="group" aria-label="Colour for ${esc(p.title)}">${colHTML(p,k)}</div><div class="szs cbi-s" role="group" aria-label="Size for ${esc(p.title)}">${szHTML(p,k)}</div></div>`}).join('');
 body.innerHTML=`<div class="stage" id="cstage"><div class="pv"><div class="mg">${img?`<img id="cimg" src="${esc(img)}-900.webp" srcset="${esc(img)}-480.webp 480w, ${esc(img)}-900.webp 900w" sizes="(min-width:1024px) 58vw, 100vw" alt="${esc(c.name)}">`:''}</div></div></div>
 <div class="tile info"><div class="top"><p class="eb">Combo · ${c.items.length} pieces</p></div><h1 class="disp" aria-label="${esc(c.name)}">${esc(c.name)}</h1>
 ${c.description?`<p class="dsc">${esc(c.description)}</p>`:''}
 <div class="prow"><span class="p tab" id="cprice">${rs(c.price)}</span>${sum>c.price?`<s class="tab">${rs(sum)}</s><span class="sv">Save ${rs(sum-c.price)}</span>`:''}</div>
 <div class="cbl">${items}</div>
 <div class="buy"><button type="button" class="btn btn-s" id="caddbtn">Add combo to bag</button></div>
 <p class="cnote">One price for the whole set. Each piece is picked in its own colour and size.</p></div>`;
 const paint=()=>{$$('.cbi',body).forEach(el=>{const k=+el.dataset.k,p=map[c.items[k].handle];el.querySelector('.cbi-c').innerHTML=colHTML(p,k);el.querySelector('.cbi-s').innerHTML=szHTML(p,k)})};
 body.addEventListener('click',ev=>{const b=ev.target.closest('button[data-k]');if(!b||b.disabled)return;const k=+b.dataset.k;
  if(b.dataset.c!=null){st[k].c=+b.dataset.c;const p=map[c.items[k].handle],col=p.colors[st[k].c].name;if(!stockOf(p,col,st[k].size))st[k].size=p.options[1].values.find(z=>stockOf(p,col,z)>0)||st[k].size;paint()}
  else if(b.dataset.s!=null){st[k].size=b.dataset.s;paint()}});
 $('#caddbtn',body).addEventListener('click',()=>{const choice=c.items.map((x,k)=>{const p=map[x.handle];return {h:p.handle,t:p.title,col:p.colors[st[k].c].name,s:st[k].size}});
  const key=choice.map(x=>x.h+'.'+x.col+'.'+x.s).join('|');
  addItem({h:'combo:'+c.id,t:c.name,p:c.price,c:sum,col:key,s:'combo',img:img,combo:{id:c.id,label:choice.map(x=>`${x.t} · ${x.col} · ${x.s}`).join(' + '),items:choice}},1);
  if(typeof openBag==='function')openBag()});
}
/* ---------- page init / router ---------- */
let cleanups=[];
function init(root){if(root.dataset.page==='product'&&root.hasAttribute('data-dyn')){dynPdp(root).then(()=>{init2(root);hydrate(root).catch(()=>{})});return}init2(root);hydrate(root).catch(()=>{});flushOrders().catch(()=>{})}
function init2(root){csClose(false);cleanups.forEach(f=>f());cleanups=[];scrollFns=[];
 const main=$('#main');main.classList.remove('go');void main.offsetWidth;requestAnimationFrame(()=>main.classList.add('go'));
 observe(root);marquee(root);heroVideo(root);magnets(root);ourWay(root);favs(root);letter(root);shop(root);pdp(root);pdpExtras(root);reviewForm(root);checkout(root);track(root);navActive();
 $$('.hm .media>*',root).forEach(el=>{const im=el.tagName==='IMG'?el:$('img',el);const r=()=>setTimeout(()=>el.classList.add('ready'),2400);im.complete?r():im.addEventListener('load',r)});
}
const cache=new Map();
const sameOrigin=a=>a&&a.origin===location.origin&&!a.target&&!a.hasAttribute('download')&&/(\.html|\/)$/.test(a.pathname);
function get(url){const u=url.split('#')[0].replace(/\?.*$/,'');if(!cache.has(u))cache.set(u,fetch(u,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw 0;return r.text()}).catch(e=>{cache.delete(u);throw e}));return cache.get(u)}
let navId=0;
/* scroll memory: the router owns scrolling (scrollRestoration is manual), so remember each history entry's position and put it back on back/forward */
let spKey=(history.state&&history.state.tmf)||null;
const spStore=()=>{try{return JSON.parse(sessionStorage.getItem('tmf-sp')||'{}')}catch(e){return{}}};
const spSaveAll=m=>{try{sessionStorage.setItem('tmf-sp',JSON.stringify(m))}catch(e){}};
if(!spKey){spKey='k'+Date.now().toString(36);try{history.replaceState({tmf:spKey},'')}catch(e){}}
let spRestore=null,spNextKey=null,spCancel=false;
function spSave(){if(!spKey)return;const m=spStore();m[spKey]=Math.round(scrollY);spSaveAll(m)}
function spRestoreTry(y){spCancel=false;const off=()=>{spCancel=true};addEventListener('wheel',off,{once:true,passive:true});addEventListener('touchstart',off,{once:true,passive:true});let n=0;const step=()=>{if(spCancel)return;const max=document.documentElement.scrollHeight-innerHeight;scrollTo(0,Math.min(y,Math.max(0,max)));if(scrollY>=y-2||++n>16)return;setTimeout(step,n<4?60:180)};requestAnimationFrame(step)}
async function go(url,push=true,fromEl){if(push){spSave();spNextKey='k'+Date.now().toString(36)+Math.floor(Math.random()*999);spRestore=null}const id=++navId;let html;try{html=await get(url)}catch(e){const m=url.match(/\/product\/([^/.?#]+)\.html/);if(m&&!/^\/product\.html/.test(url)){return go('/product.html?h='+encodeURIComponent(m[1]),push,fromEl)}location.href=url;return}if(id!==navId)return;
 const doc=new DOMParser().parseFromString(html,'text/html');const nm=doc.getElementById('main');if(!nm){location.href=url;return}
 const swap=()=>{const m=$('#main');m.replaceWith(nm);document.title=doc.title;if(push){history.pushState(spNextKey?{tmf:spNextKey}:{},'',url);if(spNextKey){spKey=spNextKey;spNextKey=null}}toggleMenu(false);if(dr.classList.contains('open'))closeBag();
  const h=url.split('#')[1];init(nm);const ry=spRestore;spRestore=null;if(ry!=null){scrollTo(0,ry);spRestoreTry(ry)}else if(h&&h!=='q'&&h!=='size'){const t=document.getElementById(h);if(t)t.scrollIntoView();else scrollTo(0,0)}else scrollTo(0,0)};
 if(document.startViewTransition&&!RM){if(fromEl){$$('img').forEach(i=>{if(i.style.viewTransitionName==='product-hero')i.style.viewTransitionName=''});fromEl.style.viewTransitionName='product-hero';
   const pi=$('.stage .pv img');if(pi&&pi!==fromEl)pi.style.viewTransitionName='none'}
  else{const pi=$('.stage .pv img');if(pi)pi.style.viewTransitionName='none'}
  document.startViewTransition(swap)}else swap()}
document.addEventListener('click',ev=>{if(ev.defaultPrevented||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;const a=ev.target.closest('a');if(!sameOrigin(a))return;
 if(a.pathname===location.pathname&&a.search===location.search&&a.hash){return}
 ev.preventDefault();const pc=a.closest('.pc');const from=pc?$('img.main',pc):null;go(a.pathname+a.search+a.hash,true,from)});
addEventListener('popstate',()=>{spSave();const k=history.state&&history.state.tmf;if(k){spKey=k;const m=spStore();spRestore=(k in m)?m[k]:null}else spRestore=null;go(location.pathname+location.search+location.hash,false)});
const pre=a=>{if(sameOrigin(a))get(a.pathname).catch(()=>{})};
document.addEventListener('pointerdown',ev=>pre(ev.target.closest&&ev.target.closest('a')),{passive:true});
document.addEventListener('mouseover',ev=>pre(ev.target.closest&&ev.target.closest('a')),{passive:true});
const idle=window.requestIdleCallback||(f=>setTimeout(f,1200));
addEventListener('load',()=>idle(()=>{if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});dbProducts().catch(()=>{});dbSettings().catch(()=>{});
 const urls=new Set(['/shop','/combos','/checkout','/product.html','/combo.html']);
 $$('a[href^="/"]').forEach(a=>{try{const u=new URL(a.href);if(u.origin===location.origin)urls.add(u.pathname)}catch(e){}});
 [...urls].forEach((u,i)=>setTimeout(()=>get(u).catch(()=>{}),i*180));
 const pio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){pre(en.target);pio.unobserve(en.target)}}));$$('a[href^="/product"]').forEach(a=>pio.observe(a))}));
/* ---------- no long-press copy/save popups: images never; on touch nothing outside form fields ---------- */
{let lt=0;const fld=t=>t&&t.closest&&t.closest('input,textarea,[contenteditable="true"]');
addEventListener('touchstart',()=>{lt=Date.now()},{passive:true,capture:true});
addEventListener('contextmenu',e=>{const t=e.target;if(fld(t))return;if((t.closest&&t.closest('img,picture,video'))||e.pointerType==='touch'||Date.now()-lt<2000)e.preventDefault()},{capture:true});
addEventListener('dragstart',e=>{if(e.target.closest&&e.target.closest('img'))e.preventDefault()},{capture:true});
addEventListener('selectstart',e=>{if(!fld(e.target))e.preventDefault()},{capture:true});}
history.scrollRestoration='manual';
{const m=location.pathname.match(/^\/product\/([^/.]+)(\.html)?$/),cb=location.pathname.match(/^\/combo\/([^/.]+)$/);if($('#main').dataset.page==='404'){if(m){location.replace('/product?h='+encodeURIComponent(m[1]));return}if(cb){location.replace('/combo?c='+encodeURIComponent(cb[1]));return}}}
renderBag();init($('#main'));


/* category carousel: arrows + live counts */
(function(){const car=document.querySelector('[data-ccar]');if(!car)return;
document.querySelectorAll('[data-cc]').forEach(b=>b.addEventListener('click',()=>{const c=car.querySelector('.cc');const w=c?c.getBoundingClientRect().width+12:200;car.scrollBy({left:(+b.dataset.cc)*w*2,behavior:'smooth'})}));
car.addEventListener('scroll',()=>{const l=car.getBoundingClientRect().left;let best=null,bd=1e9;car.querySelectorAll('.cc').forEach(c=>{const d=Math.abs(c.getBoundingClientRect().left-l);if(d<bd){bd=d;best=c}});car.querySelectorAll('.cc').forEach(c=>c.classList.toggle('on',c===best))},{passive:true});
const live=()=>dbProducts().then(l=>{if(!l||!l.length)return;const n={};l.forEach(p=>{n[p.category]=(n[p.category]||0)+1;if((p.tags||[]).includes('sale-30')||p.compareAtPrice)n.offers=(n.offers||0)+1});car.querySelectorAll('small[data-n]').forEach(s=>{const k=s.dataset.n;s.textContent='('+(n[k]||0)+')'})}).catch(()=>{});
if('requestIdleCallback' in window)requestIdleCallback(live);else setTimeout(live,1500)})();

/* admin-controlled home content: announcement bar + category slider pictures/names */
/* maintenance mode: admin Settings > Maintenance mode. Owner can still look with ?tmf=owner (off with ?tmf=off) */
(function(){try{const q=new URLSearchParams(location.search).get('tmf');if(q==='owner')localStorage.tmf_bypass='1';if(q==='off')localStorage.removeItem('tmf_bypass')}catch(e){}
 const byp=()=>{try{return localStorage.tmf_bypass==='1'}catch(e){return false}};
 const build=m=>{if(document.getElementById('mnt'))return;const d=document.createElement('div');d.id='mnt';d.setAttribute('role','main');
  const t=(m.title||'Something sharp is on the way.'),x=(m.text||'The Men\u2019s Fashion is getting its final polish. We will be back very soon.');
  d.innerHTML='<div class="mi"><img class="ml" src="/img/brand/logo-96.webp" width="64" height="61" alt="The Men\u2019s Fashion"><p class="me">Opening soon</p><h1 class="mh"></h1><p class="mp"></p><div class="mb"><i></i></div><p class="mf">The Men\u2019s Fashion \u00b7 Karachi</p></div>';
  d.querySelector('.mh').textContent=t;d.querySelector('.mp').textContent=x;document.body.appendChild(d)};
 const apply=m=>{const on=!!(m&&m.on)&&!byp();try{localStorage.tmf_m=(m&&m.on)?'1':'0'}catch(e){}document.documentElement.classList.toggle('mnt',on);if(on)build(m);else{const e=document.getElementById('mnt');if(e)e.remove()}};
 const go=()=>dbSettings().then(st=>apply(st&&st.maintenance)).catch(()=>{});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
(function(){const run=()=>dbSettings().then(st=>{const h=st&&st.homepage;if(!h)return;
 const msg=String(h.announcement||'').trim();let bar=document.querySelector('.annb');
 if(msg){if(!bar){bar=document.createElement('div');bar.className='annb';bar.setAttribute('role','status');document.body.insertBefore(bar,document.body.firstChild);document.documentElement.classList.add('hasann')}bar.textContent=msg}else if(bar){bar.remove();document.documentElement.classList.remove('hasann')}
 (h.categories||[]).forEach(c=>{const a=document.querySelector('.cc[data-k="'+c.id+'"]');if(!a)return;const n=a.querySelector('.cn');if(n&&c.label){const cnt=n.querySelector('small');[...n.childNodes].forEach(x=>{if(x!==cnt)x.remove()});n.appendChild(document.createTextNode(' '+c.label))}
  if(c.image){const im=a.querySelector('img');if(im){const src=/^(https?:)?\/\//.test(c.image)?c.image:'/'+String(c.image).replace(/^\//,'');if(im.getAttribute('src')!==src){im.removeAttribute('srcset');im.src=src}}}});
 /* admin-controlled home page sections */
 (function(){const S=h.slots||{};const DEF=[{"k": "heroModel", "t": "image", "l": "Hero photo (main model picture)", "s": "#hmedia img", "d": "/img/h/hero-d-640.webp"}, {"k": "offersImg", "t": "image", "l": "Offers tile picture", "s": ".ot img.swing", "d": "/img/p/oxford-shirt-1-480.webp"}, {"k": "lookImg", "t": "image", "l": "\"Our way\" big photo", "s": ".owi img.par", "d": "/img/h/look2-800.webp"}, {"k": "letterImg", "t": "image", "l": "Newsletter photo", "s": ".letb .r img", "d": "/img/h/hero-bn-640.webp"}, {"k": "offersTitle", "t": "text", "l": "Offers tile title", "s": ".ot .big3", "d": "Flat 30% off"}, {"k": "deliveryTitle", "t": "text", "l": "Delivery tile title", "s": ".dt2 .big3", "d": "All over Pakistan"}, {"k": "findFit", "t": "text", "l": "Heading: \"Find your fit\"", "s": ".sec .sh h2[aria-label=\"Find your fit\"]", "d": "Find your fit"}, {"k": "favs", "t": "text", "l": "Heading: \"This week's favourites\"", "s": ".sec .sh h2[aria-label=\"This week’s favourites\"]", "d": "This week’s favourites"}, {"k": "ourWay", "t": "text", "l": "\"Our way\" paragraph", "s": ".owt .q", "d": "Every piece is made to be worn. Washed, pressed, worn to work and out at night, and still sharp next season. We cut for the long version of your wardrobe."}, {"k": "promise", "t": "text", "l": "Heading: \"Buy once, wear for years\"", "s": ".sec .sh h2[aria-label=\"Buy once, wear for years\"]", "d": "Buy once, wear for years"}, {"k": "letterTitle", "t": "text", "l": "Newsletter heading", "s": ".let h2", "d": "First look at new drops."}, {"k": "letterText", "t": "text", "l": "Newsletter text", "s": ".let .s", "d": "One short WhatsApp message when something new lands. Never more than twice a month."}, {"k": "marquee", "t": "text", "l": "Scrolling strip words (comma separated)", "s": ".mq", "d": "Premium cotton, Pure linen, Real suede, Tailored fit, Cash on delivery, Free delivery over Rs 5,000"}];
  DEF.forEach(d=>{const v=S[d.k];if(v==null||String(v).trim()==='')return;const el=document.querySelector(d.s);if(!el)return;
   if(d.t==='image'){const src=/^(https?:)?\/\//.test(v)?v:'/'+String(v).replace(/^\//,'');const pic=el.closest('picture');if(pic)pic.querySelectorAll('source').forEach(s=>s.remove());el.removeAttribute('srcset');el.removeAttribute('sizes');el.src=src}
   else if(d.k==='marquee'){const items=String(v).split(',').map(x=>x.trim()).filter(Boolean);if(!items.length)return;const g=items.map(t=>'<span class="w"></span><i></i>');const tr=el.querySelector('.tr');if(tr){tr.innerHTML='';for(let n=0;n<2;n++){const gd=document.createElement('div');gd.className='g';items.forEach(t=>{const w=document.createElement('span');w.className='w';w.textContent=t;gd.appendChild(w);gd.appendChild(document.createElement('i'))});tr.appendChild(gd)}el.setAttribute('aria-label',items.join(', '))}}
   else{el.removeAttribute('aria-label');el.removeAttribute('data-w');el.textContent=String(v)}});
 })();

 /* rename categories everywhere they appear as links/filters */
 (function(){const OLD={shirts:'Shirts',pants:'Pants',jackets:'Jackets',polos:'Polo',tees:'T-Shirts',offers:'Offers'};const lab={};(h.categories||[]).forEach(c=>{if(c.label&&OLD[c.id]&&c.label!==OLD[c.id])lab[c.id]=c.label});if(!Object.keys(lab).length)return;
  const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
  nodes.forEach(n=>{const t=n.nodeValue.trim();const id=Object.keys(lab).find(i=>OLD[i]===t);if(!id)return;const el=n.parentElement&&n.parentElement.closest('a[href*="c='+id+'"],button[data-f="'+id+'"],[data-c="'+id+'"]');if(el&&!el.closest('.cc'))n.nodeValue=n.nodeValue.replace(t,lab[id])})})();
 }).catch(()=>{});
 if('requestIdleCallback' in window)requestIdleCallback(run);else setTimeout(run,800)})();
/* admin-edited pages replace the built-in text on policy pages */
(function(){const main=document.querySelector('main[data-page="policy"]');if(!main)return;
const MAP={'/about':'about','/contact':'contact','/faq':'faq','/size-guide':'size-guide','/shipping-policy':'shipping','/return-exchange-policy':'returns','/privacy-policy':'privacy','/terms':'terms'};
const slug=MAP[location.pathname.replace(/\.html$/,'').replace(/\/$/,'')];if(!slug)return;
dbq('/rest/v1/admin_items?select=data&collection=eq.pages&id=eq.'+slug).then(r=>{const d=r&&r[0]&&r[0].data;if(!d||!d.edited||d.status!=='published'||!String(d.body||'').trim())return;
 const pg=main.querySelector('.pg');if(!pg)return;const h1=pg.querySelector('h1');if(h1&&d.title){h1.removeAttribute('aria-label');h1.textContent=d.title;const eb=pg.querySelector('.eb');if(eb)eb.textContent=d.title}
 const lead=pg.querySelector('.hlead');if(lead)lead.remove();const old=pg.querySelector('.hgrid');
 const box=document.createElement('div');box.className='hgrid lgrid';const sec=document.createElement('section');sec.className='tile hsec';
 String(d.body).split(/\n{2,}/).forEach(blk=>{const p=document.createElement('p');p.style.whiteSpace='pre-line';const t=blk.trim();if(/^(Q:|A:)/m.test(t)){t.split('\n').forEach((ln,i)=>{if(i)p.appendChild(document.createElement('br'));if(/^Q:/.test(ln)){const b=document.createElement('b');b.textContent=ln;p.appendChild(b)}else p.appendChild(document.createTextNode(ln))})}else p.textContent=t;sec.appendChild(p)});
 box.appendChild(sec);if(old)old.replaceWith(box);else pg.appendChild(box);if(d.seoTitle)document.title=d.seoTitle}).catch(()=>{})})();
/* floating WhatsApp: drag anywhere, snaps to nearest side, tucks half-way after a moment */
(function(){if(/^\/(checkout|admin)/.test(location.pathname))return;
const b=document.createElement('a');b.className='wfl';b.setAttribute('aria-label','Chat on WhatsApp');b.target='_blank';b.rel='noopener';b.draggable=false;b.addEventListener('dragstart',e=>e.preventDefault());b.addEventListener('contextmenu',e=>e.preventDefault());
b.href='https://wa.me/923032823135?text='+encodeURIComponent('Hi TMF, I have a question.');
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
document.body.appendChild(b);
const S=60,M=12;let side='r',y=null,tmr;
try{const s=JSON.parse(localStorage.getItem('tmf_wfl')||'null');if(s){side=s.side==='l'?'l':'r';y=+s.y}}catch(e){}
const maxY=()=>innerHeight-S-M;
const place=()=>{if(y==null||isNaN(y))y=innerHeight-S-130;y=Math.max(110,Math.min(innerHeight-S-110,y));b.style.top=y+'px';b.style.left=(side==='l'?M:innerWidth-S-M)+'px'};
const tuck=()=>{b.classList.remove('tuck-l','tuck-r');b.classList.add(side==='l'?'tuck-l':'tuck-r')};
const arm=()=>{clearTimeout(tmr);b.classList.remove('tuck-l','tuck-r');tmr=setTimeout(tuck,2500)};
place();arm();addEventListener('resize',place);
let sx,sy,ox,oy,moved=false,pid=null;
b.addEventListener('pointerdown',e=>{pid=e.pointerId;b.setPointerCapture(pid);sx=e.clientX;sy=e.clientY;ox=b.offsetLeft;oy=b.offsetTop;moved=false;b.classList.add('drag');clearTimeout(tmr);b.classList.remove('tuck-l','tuck-r')});
b.addEventListener('pointermove',e=>{if(pid==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!moved&&Math.hypot(dx,dy)>6)moved=true;if(moved){b.style.left=Math.max(0,Math.min(innerWidth-S,ox+dx))+'px';b.style.top=Math.max(0,Math.min(innerHeight-S,oy+dy))+'px'}});
const end=e=>{if(pid==null)return;pid=null;b.classList.remove('drag');if(moved){const cx=b.offsetLeft+S/2;side=cx<innerWidth/2?'l':'r';y=b.offsetTop;place();try{localStorage.setItem('tmf_wfl',JSON.stringify({side,y}))}catch(_){}}arm()};
b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);
b.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}});
b.addEventListener('mouseenter',arm);
const upd=()=>{b.href='https://wa.me/923032823135?text='+encodeURIComponent('Hi TMF, I have a question.')};setTimeout(upd,2000);setTimeout(upd,6000);
})();

})();

/* THE MEN'S FASHION: "On the line" hero (hero-line.js). Vanilla, no dependencies.
   GL path (desktop): one WebGL canvas; each shirt is a mesh pinned at the shoulders,
   displaced toward the hem by a damped spring (carousel acceleration) + travelling wave.
   CSS path (mobile / low-power / reduced data / no WebGL): DOM images, hem ripple via
   chained skew segments; idles on compositor-only CSS animations.
   Works with the theme router: re-inits when #tmf-hero is (re)inserted. */
(() => {
  'use strict';
  function init(root) {
    if (!root || root.__hl) return; root.__hl = true;
    const D = JSON.parse(root.querySelector('#hl-data').textContent);
    const A = D.assets, ST = D.store || '';
    const P = D.products.map(p => Object.assign({ aspect: 0.8, collar: 0.03, barW: 0.55, barY: 0.08 }, p, (D.meta || {})[p.n] || {}));
    const N = P.length;
    const CORD = [1, 0.55, 0.8, 0.4, 0.7, 0.95, 0.5, 0.85];
    const url = p => ST + (p.link || `/product.html?h=${p.h}`);
    const rs = n => 'Rs\u00a0' + Math.round(n).toLocaleString('en-US');
    const q = new URLSearchParams(location.search);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = matchMedia('(pointer: coarse)').matches;
    const lite = document.documentElement.classList.contains('lite');
    const lowPower = lite || coarse || innerWidth < 768 || (navigator.hardwareConcurrency || 8) < 4 || (navigator.deviceMemory || 8) < 4 || (navigator.connection && navigator.connection.saveData);
    let useGL = q.get('hl') ? q.get('hl') === 'gl' : (!lowPower && !reduced);
    const DPR = Math.min(devicePixelRatio || 1, 2);
    const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
    const stage = $('.hl-stage'), itemsEl = $('.hl-items'), shadowsEl = $('.hl-shadows');
    const railSvg = $('.hl-rail'), rails = $$('.hl-rail path');
    const info = $('.hl-info'), dots = $('.hl-dots');

    // Hanger, layered like a real one: the wooden bar and the hook's neck sit BEHIND the shirt
    // (hidden inside the shoulders); only the metal hook comes out above the collar.
    // Hook: viewBox 30x32, inner apex (rests on the cord loop) at (15,3.3), neck leaves at (15,31).
    const HOOK = `<svg class="hl-hook" viewBox="0 0 30 32" aria-hidden="true"><defs><linearGradient id="hlMetal" x1="0" x2="1"><stop offset="0" stop-color="#7d7f83"/><stop offset=".5" stop-color="#f6f6f6"/><stop offset="1" stop-color="#8e9094"/></linearGradient></defs>
      <path d="M15 32 V31 C15 23 26 21 26 12 C26 4.5 21 1.5 15 1.5 C8 1.5 4 5.5 4 11" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="3.6" stroke-linecap="round" transform="translate(1.4 2)"/>
      <path d="M15 32 V31 C15 23 26 21 26 12 C26 4.5 21 1.5 15 1.5 C8 1.5 4 5.5 4 11" fill="none" stroke="url(#hlMetal)" stroke-width="3.2" stroke-linecap="round"/></svg>`;
    // Bar: same polygon prep_user.py fits inside each shirt. viewBox x -116..116, top-centre at (0,0).
    const BAR = `<svg class="hl-bar" viewBox="-116 -2 232 58" aria-hidden="true"><defs><linearGradient id="hlWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b886"/><stop offset=".55" stop-color="#c08a55"/><stop offset="1" stop-color="#8f5f33"/></linearGradient></defs>
      <path d="M0 0 L-28 8 L-106 40 L-114 47 L-105 54 L105 54 L114 47 L106 40 L28 8 Z" fill="url(#hlWood)" stroke="#8f5f33" stroke-width="1" stroke-linejoin="round"/><rect x="-5" y="-2" width="10" height="9" rx="2" fill="#b9bbbe"/></svg>`;
    const HK_APEX = 3.3, HK_NECK = 31, HK_W = 30, BAR_W = 228;

    const sz = p => `(max-width:767px) 76vw, 30vw`;
    const set = (p, src) => `${src}-560.webp ${Math.round(560 * p.aspect)}w, ${src}-1000.webp ${Math.round(1000 * p.aspect)}w`;
    const segs = (p, src, eager) => {
      const im = () => `<img alt="" decoding="async"${eager ? ' fetchpriority="high"' : ''} data-srcset="${set(p, src)}" sizes="${sz(p)}">`;
      return `<div class="hl-seg s0">${im()}</div><div class="hl-seg s1">${im()}<div class="hl-seg s2">${im()}</div></div>`;
    };
    const G = P.map((p, i) => {
      const el = document.createElement('div'); el.className = 'hl-g';
      const base = `${A}shirt-${p.n}`;
      el.innerHTML = `<div class="hl-sw"><i class="hl-cord"></i>${HOOK}<i class="hl-neck"></i>${BAR}<div class="hl-cloth">` +
        `<div class="hl-face hl-front">${segs(p, base + '-front', i === 0)}</div><div class="hl-face hl-back">${segs(p, base + '-back', false)}</div></div></div>`;
      itemsEl.appendChild(el);
      const sh = document.createElement('div'); sh.className = 'hl-shadow'; shadowsEl.appendChild(sh);
      return { p, i, el, sh, base, cord: el.querySelector('.hl-cord'), hook: el.querySelector('.hl-hook'), neck: el.querySelector('.hl-neck'), bar: el.querySelector('.hl-bar'),
        cloth: el.querySelector('.hl-cloth'), fr: el.querySelector('.hl-front'), bk: el.querySelector('.hl-back'),
        s1: el.querySelectorAll('.hl-seg.s1'), s2: el.querySelectorAll('.hl-seg.s2'), showBack: null,
        th: 0, om: 0, lag: 0, lagV: 0, px: null, vx: 0, ax: 0, phase: i * 1.7 + 0.4, loaded: {}, tex: {}, L: {} };
    });
    const load = (g, side) => {
      if (g.loaded[side]) return; g.loaded[side] = true;
      const imgs = (side === 'front' ? g.fr : g.bk).querySelectorAll('img');
      imgs.forEach((im, k) => { im.srcset = im.dataset.srcset; if (k === 0) { const up = () => gl && gl.upload(g, side, im); im.complete && im.naturalWidth ? up() : im.addEventListener('load', up, { once: true }); } });
    };
    dots.innerHTML = P.map(() => '<i></i>').join('');
    // Admin-managed shirt photos (Homepage → Hero shirts): settings public homepage.heroRail overrides front/back per shirt n.
    (async () => {
      try {
        const SB = 'https://qrdtcnqrvuqbshpxwcrm.supabase.co', SK = 'sb_publishable_LRMBNa3T5p5Gyr9QrC51ig_QpGJJlhg';
        const r = await fetch(SB + '/rest/v1/settings?select=value&key=eq.public', { headers: { apikey: SK, Authorization: 'Bearer ' + SK } });
        const rows = await r.json(); const rail = rows && rows[0] && rows[0].value && rows[0].value.homepage && rows[0].value.homepage.heroRail;
        if (!Array.isArray(rail) || !rail.length) return;
        rail.forEach(x => {
          const g = G.find(gg => gg.p.n === (+x.n)); if (!g) return;
          if (+x.aspect > 0.3 && +x.aspect < 2) g.p.aspect = +x.aspect;
          [['front', x.front], ['back', x.back]].forEach(([side, u]) => {
            if (!u) return; const box = side === 'front' ? g.fr : g.bk;
            box.querySelectorAll('img').forEach((im, k) => { im.removeAttribute('srcset'); im.src = u; if (k === 0) { const up = () => { try { gl && gl.upload(g, side, im); } catch (e) {} }; im.complete && im.naturalWidth ? up() : im.addEventListener('load', up, { once: true }); } });
            g.loaded[side] = true;
          });
        });
        layout();
      } catch (e) {}
    })();

    // ------------------------------------------------------------ layout
    let W = 0, H = 0, mobile = false, L = {};
    const railY = x => { const u = (x - W / 2) / (W / 2); return L.r0 + L.sag * (1 - Math.min(u * u, 1.4)); };
    function layout() {
      const r = stage.getBoundingClientRect(); W = r.width; H = r.height; mobile = W < 700;
      L.r0 = H * (mobile ? 0.13 : 0.1); L.sag = H * (mobile ? 0.035 : 0.06);
      L.sw = mobile ? 5 : 7; L.cord = H * (mobile ? 0.04 : 0.06);
      const infoTop = Math.min(H * 0.74, info.getBoundingClientRect().top - r.top - (mobile ? 26 : 28)); // shirts never touch the title block
      for (const g of G) {
        const p = g.p;
        // shirt height so hook + shirt fit between the line and the info block
        const cord = L.cord * (0.55 + 0.45 * CORD[g.i % CORD.length]);
        let ch = (infoTop - (L.r0 + L.sag) - L.cord) * 0.95, cw = ch * p.aspect;
        const maxW = mobile ? W * 0.74 : W * 0.24;
        if (cw > maxW) { cw = maxW; ch = cw / p.aspect; }
        // hook size ~ a real hanger hook vs. a shirt (~4 cm on ~55 cm)
        const hk = cw * 0.085 / HK_W;
        const hookTop = cord - HK_APEX * hk;                      // hook rests on the cord loop
        const collarY = cord + (HK_NECK - HK_APEX + 5) * hk;      // short bit of neck shows above the collar
        const offY = collarY - p.collar * ch;                     // shirt's collar top sits there
        const bw = p.barW * cw, kb = bw / BAR_W, barTop = offY + p.barY * ch;  // bar fitted inside the shoulders
        g.L = { ch, cw, offY };
        g.hook.style.cssText = `left:${-15 * hk}px;top:${hookTop}px;width:${HK_W * hk}px;height:${32 * hk}px`;
        const nTop = hookTop + HK_NECK * hk;
        g.neck.style.cssText = `left:${-1.6 * hk}px;top:${nTop}px;width:${3.2 * hk}px;height:${Math.max(0, barTop - nTop + 2)}px`;
        g.bar.style.cssText = `left:${-116 * kb}px;top:${barTop - 2 * kb}px;width:${232 * kb}px;height:${58 * kb}px`;
        g.cord.style.height = (cord + 1) + 'px';
        g.cloth.style.cssText = `left:${-cw / 2}px;top:${offY}px;width:${cw}px;height:${ch}px`;
        g.px = null;
      }
      const g0 = G[0].L;
      L.S = mobile ? W * 0.6 : Math.min(W * 0.19, g0.cw * 1.32);
      L.side = mobile ? 0.74 : 0.72; L.yaw = mobile ? 0.16 : 0.2; L.P = mobile ? 700 : 1100;
      L.floor = Math.min(H * 0.9, L.r0 + L.sag + g0.offY + g0.ch + H * 0.05);
      const xL = -W * 0.03, xR = W * 1.03, y0 = railY(xL), d = `M${xL} ${y0} Q${W / 2} ${2 * (L.r0 + L.sag) - y0} ${xR} ${y0}`; // exact same parabola as railY()
      railSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const sw = L.sw;
      rails.forEach(pth => pth.setAttribute('d', d));
      rails[0].setAttribute('stroke-width', sw * 1.5); rails[0].setAttribute('transform', `translate(0 ${sw * 1.6})`);
      rails[1].setAttribute('stroke-width', sw); rails[2].setAttribute('stroke-width', sw * 0.62);
      rails[3].setAttribute('stroke-width', sw * 0.22); rails[3].setAttribute('transform', `translate(0 ${-sw * 0.2})`);
      if (gl) gl.resize();
      wake();
    }

    // ------------------------------------------------------------ state
    let offset = 0, offV = 0, target = 0, dragging = null;
    let detail = 0, detailTo = 0, active = 0, flip = 0, flipV = 0, flipTo = 0;
    let time = 0, last = 0, raf = 0, visible = true, idleFrames = 0, twist = 0;
    const wrap = d => ((d % N) + N + N / 2) % N - N / 2, mod = i => ((i % N) + N) % N;
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    let selectIdx = null;
    const go = dir => { if (detailTo === 1) { selectIdx && selectIdx(mod(active + dir)); return; } target += dir; wake(); };

    function wake() { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); root.classList.remove('css-idle'); idleFrames = 0; } }
    function frame(now) {
      raf = 0;
      let dt = Math.min((now - last) / 1000, 1 / 30); last = now; if (dt <= 0) dt = 1 / 60;
      time += dt; step(dt); render();
      const energy = Math.abs(offV) + Math.abs(target - offset) + Math.abs(detail - detailTo) + Math.abs(flipV) + Math.abs(flip - flipTo) +
        G.reduce((s, g) => s + Math.abs(g.om) + Math.abs(g.th) * 0.5 + Math.abs(g.lagV) * 0.2, 0);
      if (useGL && !reduced) { raf = requestAnimationFrame(frame); return; }
      idleFrames = (dragging || energy > 0.004) ? 0 : idleFrames + 1;
      if (idleFrames < 20) raf = requestAnimationFrame(frame); else if (!reduced) root.classList.add('css-idle');
    }
    function step(dt) {
      const h = dt / 2;
      for (let n = 0; n < 2; n++) {
        if (!dragging) { const k = reduced ? 400 : 70, c = reduced ? 40 : 2 * Math.sqrt(k) * 0.82; offV += (k * (target - offset) - c * offV) * h; offset += offV * h; }
        if (detail !== detailTo) { const sp = reduced ? 20 : 1.25; detail = detailTo > detail ? Math.min(detailTo, detail + h * sp) : Math.max(detailTo, detail - h * sp * 1.15); }
        if (!(dragging && dragging.flip)) { flipV += (38 * (flipTo - flip) - 9.5 * flipV) * h; flip += flipV * h; }
      }
      if (Math.abs(target - offset) < 1e-4 && Math.abs(offV) < 1e-4) { offset = target; offV = 0; }
      if (Math.abs(flip - flipTo) < 1e-4 && Math.abs(flipV) < 1e-4) { flip = flipTo; flipV = 0; }
      twist += (flipV * 0.05 - twist) * (1 - Math.exp(-dt * 7));   // hem lags the turn, then settles
      const e = ease(detail);
      for (const g of G) {
        const d = wrap(g.i - offset), ad = Math.abs(d), isA = g.i === active;
        let x = W / 2 + d * L.S;
        let sc = 1 - (1 - L.side) * Math.min(ad, 1) - 0.06 * Math.max(0, Math.min(ad - 1, 1));
        let yaw = -Math.sign(d) * Math.min(ad, 1) * L.yaw;
        let alpha = mobile ? 1 - Math.max(0, Math.min((ad - 1.25) / 0.3, 1)) : 1 - Math.max(0, Math.min((ad - 2.05) / 0.4, 1));
        if (e > 0) {
          if (isA) { const tx = mobile ? W / 2 : W * 0.31, ts = mobile ? 0.5 : 1.32; x += (tx - x) * e; sc += (ts - sc) * e; yaw *= 1 - e; }
          else alpha *= 1 - Math.min(e * 1.6, 1);
        }
        let y = railY(x);
        if (isA && mobile && e > 0) y += (H * 0.05 - y) * e;
        if (isA) yaw += flip;
        g.pose = { x, y, sc, yaw, alpha, d };
        if (g.px === null || Math.abs(x - g.px) > W * 0.4) { g.px = x; g.vx = 0; g.ax = 0; }
        const vx = (x - g.px) / dt; g.ax += ((vx - g.vx) / dt - g.ax) * 0.5; g.vx = vx; g.px = x;
        if (reduced) { g.th = g.om = g.lag = g.lagV = 0; continue; }
        const a = Math.max(-60, Math.min(60, g.ax / Math.max(W, 600) * (mobile ? 0.55 : 1)));
        g.om += (-30 * g.th - 2.3 * g.om - 0.34 * a) * dt; g.th = Math.max(-0.2, Math.min(0.2, g.th + g.om * dt));
        g.lagV += (-60 * g.lag - 5.5 * g.lagV - 0.28 * a - 3.0 * g.om) * dt; g.lag = Math.max(-0.12, Math.min(0.12, g.lag + g.lagV * dt));
      }
    }

    let lastInfo = -1;
    const infoName = $('.hl-info h2'), infoPr = $('.hl-info .hl-pr'), infoShop = $('.hl-shop'), ci = $('.hl-ci');
    function render() {
      const breeze = (useGL && !reduced) ? 1 : 0, idle = root.classList.contains('css-idle');
      for (const g of G) {
        const { x, y, sc, yaw, alpha, d } = g.pose, Lg = g.L;
        const th = g.th + breeze * (0.009 * Math.sin(time * 0.75 + g.phase) + 0.004 * Math.sin(time * 1.7 + g.phase * 2));
        g.thR = th;
        const vis = alpha > 0.001;
        if (vis || Math.abs(d) < (mobile ? 2 : 3)) load(g, 'front');
        g.el.style.opacity = alpha.toFixed(3);
        g.el.style.visibility = vis ? '' : 'hidden';
        g.el.style.zIndex = String(10 - Math.round(Math.abs(d) * 2));
        // hook stays put; only the shirt (and the bar hidden inside it) turns about the hook's vertical axis
        g.el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${th.toFixed(4)}rad) scale(${sc.toFixed(4)})`;
        const cyy = Math.cos(yaw), turning = Math.abs(yaw) > 1e-3;
        g.bar.style.transform = turning ? `perspective(${L.P}px) rotateY(${yaw.toFixed(4)}rad)` : '';
        g.bar.style.visibility = Math.abs(Math.sin(yaw)) > 0.25 ? 'hidden' : '';   // bar lives inside the shirt; never let it peek out mid-turn
        const cy = Math.cos(yaw); if (cy < 0.35 && isFinite(cy)) load(g, 'back');
        const showBack = cy < 0 && g.loaded.back;
        if (!useGL) {
          if (g.showBack !== showBack) { g.showBack = showBack; g.fr.style.visibility = showBack ? 'hidden' : ''; g.bk.style.visibility = showBack ? 'visible' : 'hidden'; }
          // CSS turn: squeeze to a narrow rounded side (never paper-thin), darken as it turns away, tiny bulge
          const ac = Math.abs(yaw) > 0.3 ? Math.abs(cyy) : 1;   // carousel side tilt stays flat & cheap
          g.cloth.style.transform = ac < 1 ? `scale(${(0.22 + 0.78 * ac).toFixed(4)},${(1 + 0.012 * (1 - ac)).toFixed(4)})` : '';
          g.cloth.style.filter = ac < 0.995 ? `brightness(${(0.74 + 0.26 * ac).toFixed(3)})` : '';
          // gentle hem ripple only (no warping of the body)
          const t1 = idle ? '' : `skewX(${(-g.lag * 22 - g.om * 1.2).toFixed(2)}deg)`, t2 = idle ? '' : `skewX(${(-g.lag * 34 - g.om * 1.8 + g.lagV * 0.5).toFixed(2)}deg)`;
          g.s1.forEach(n => n.style.transform = t1); g.s2.forEach(n => n.style.transform = t2);
        }
        g.showBackGL = showBack;
        const len = (Lg.offY + Lg.ch * 0.92) * sc, hx = x + Math.sin(th) * len, fy = Math.max(y + len + 10, L.floor);
        const sw = Lg.cw * 0.8 * sc * (0.35 + 0.65 * Math.abs(Math.cos(yaw)));
        g.sh.style.transform = `translate3d(${hx.toFixed(1)}px,${fy.toFixed(1)}px,0) scale(${(sw / 200).toFixed(3)},${(0.5 + sc * 0.5).toFixed(3)})`;
        g.sh.style.opacity = (alpha * 0.9).toFixed(3);
      }
      const near = mod(Math.round(offset));
      if (detail === 0) active = near;
      info.style.opacity = detail > 0 ? '' : (1 - Math.min(Math.abs(offset - Math.round(offset)) * 3.2, 1)).toFixed(3);
      if (near !== lastInfo) {
        lastInfo = near; const p = P[near];
        infoName.textContent = p.t; infoPr.innerHTML = `${rs(p.p)}<s>${rs(p.c)}</s><span class="hl-off">${p.off}</span><span class="hl-bd">New</span>`; infoShop.href = url(p);
        ci.textContent = String(near + 1).padStart(2, '0');
        [...dots.children].forEach((n, k) => n.classList.toggle('on', k === near));
      }
      if (gl) gl.draw();
    }

    // ------------------------------------------------------------ WebGL cloth
    let gl = null;
    function initGL() {
      const cv = $('.hl-gl');
      const c = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, depth: true, powerPreference: 'low-power' });
      if (!c) return null;
      // The shirt is a closed shell: a FRONT sheet bulging toward the viewer and a BACK sheet bulging away,
      // both hung from the hook axis. Turning rotates the shell in 3D (depth-tested), so mid-turn you see a
      // narrow rounded side, never a paper-thin card. Sleeves sit almost flat, the torso is round.
      const vs = `attribute vec2 a; uniform vec2 res, piv, size; uniform float th, yaw, sc, offY, t, ph, lag, en, P, cloth, face, D, twist;
        varying vec2 uv; varying float sh, lit, fa;
        float bul(float u){ float k = clamp(abs(u)/0.64, 0.0, 1.0); return pow(cos(k*1.5708), 0.7); }
        void main(){
          uv = a; fa = face;
          float w = smoothstep(0.32, 1.0, a.y) * cloth; float w2 = w*w;
          float amp = 0.0035 + en*0.016;
          float a1 = a.y*6.5 - t*2.3 + ph + a.x*2.2;
          float wave = sin(a1)*amp*w2;
          float amp2 = (0.0025 + en*0.010)*w2*w;
          float a2 = a.x*11.0 + t*3.3 + ph*1.7 - a.y*4.0;
          float lift = sin(a2)*amp2;
          float bend = lag*w2;
          float u = (a.x - 0.5)*2.0;
          float prof = smoothstep(0.0, 0.09, a.y) * (1.0 - 0.18*smoothstep(0.55, 1.0, a.y));
          float z = face * (D * bul(u) * prof + 1.5);
          float dz = face * D * prof * (bul(u + 0.02) - bul(u - 0.02)) / (0.04 * size.x * 0.5);
          vec3 p = vec3((a.x-0.5 + bend + wave)*size.x, offY + (a.y + lift)*size.y, z);
          sh = (cos(a1)*amp*w2*5.0 + cos(a2)*amp2*7.0 + bend*0.8) * cloth;
          p *= sc;
          float yw = yaw + twist * w2;
          float cy = cos(yw), sy = sin(yw);
          vec3 n = normalize(vec3(-dz, 0.0, face));
          n = vec3(n.x*cy + n.z*sy, 0.0, -n.x*sy + n.z*cy);
          vec3 L = normalize(vec3(-0.42, 0.0, 0.9));
          lit = 0.58 + 0.44*max(dot(n, L), 0.0) + 0.1*max(n.z, 0.0);
          float xv = p.x*cy + p.z*sy, zv = -p.x*sy + p.z*cy;
          float ww = 1.0 - zv/P;
          vec2 q = vec2(xv, p.y) / ww;
          float c = cos(th), s = sin(th);
          q = vec2(q.x*c - q.y*s, q.x*s + q.y*c) + piv;
          gl_Position = vec4(q.x/res.x*2.0-1.0, 1.0-q.y/res.y*2.0, clamp(-zv/(4.0*P), -0.99, 0.99), 1.0);
        }`;
      const fs = `precision mediump float; uniform sampler2D tex; uniform float alpha, side; varying vec2 uv; varying float sh, lit, fa;
        void main(){
          vec2 u = vec2(fa < 0.0 ? 1.0-uv.x : uv.x, uv.y);
          vec4 c = texture2D(tex, u);
          if (c.a < 0.03 + 0.55*side) discard;   // crisp silhouette at grazing angles (no light fringe over the far side)
          c *= mix(1.0, smoothstep(0.12, 0.45, c.a), side);
          c.rgb = c.rgb*(1.0 + sh*1.3)*lit + vec3(max(sh,0.0)*0.04)*c.a;
          gl_FragColor = c*alpha;
        }`;
      const mk = (type, src) => { const s = c.createShader(type); c.shaderSource(s, src); c.compileShader(s); if (!c.getShaderParameter(s, c.COMPILE_STATUS)) throw c.getShaderInfoLog(s); return s; };
      const pr = c.createProgram(); c.attachShader(pr, mk(c.VERTEX_SHADER, vs)); c.attachShader(pr, mk(c.FRAGMENT_SHADER, fs)); c.linkProgram(pr);
      if (!c.getProgramParameter(pr, c.LINK_STATUS)) throw c.getProgramInfoLog(pr);
      c.useProgram(pr);
      const CX = 32, CY = 30, verts = [], idx = [];
      for (let j = 0; j <= CY; j++) for (let i = 0; i <= CX; i++) verts.push(i / CX, j / CY);
      for (let j = 0; j < CY; j++) for (let i = 0; i < CX; i++) { const o = j * (CX + 1) + i; idx.push(o, o + 1, o + CX + 1, o + 1, o + CX + 2, o + CX + 1); }
      c.bindBuffer(c.ARRAY_BUFFER, c.createBuffer()); c.bufferData(c.ARRAY_BUFFER, new Float32Array(verts), c.STATIC_DRAW);
      c.bindBuffer(c.ELEMENT_ARRAY_BUFFER, c.createBuffer()); c.bufferData(c.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), c.STATIC_DRAW);
      const loc = c.getAttribLocation(pr, 'a'); c.enableVertexAttribArray(loc); c.vertexAttribPointer(loc, 2, c.FLOAT, false, 0, 0);
      const U = {}; ['res', 'piv', 'size', 'th', 'yaw', 'sc', 'offY', 't', 'ph', 'lag', 'en', 'P', 'cloth', 'face', 'D', 'twist', 'alpha', 'side', 'tex'].forEach(n => U[n] = c.getUniformLocation(pr, n));
      c.enable(c.BLEND); c.blendFunc(c.ONE, c.ONE_MINUS_SRC_ALPHA); c.enable(c.DEPTH_TEST); c.depthFunc(c.LEQUAL); c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      const api = {
        upload(g, side, im) {
          // power-of-two copy so the texture can be mip-mapped (no sparkle when the shirt is drawn smaller / foreshortened)
          const p2 = n => 1 << Math.round(Math.log2(n)), cw2 = p2(im.naturalWidth), ch2 = p2(im.naturalHeight);
          const cnv = document.createElement('canvas'); cnv.width = cw2; cnv.height = ch2;
          cnv.getContext('2d').drawImage(im, 0, 0, cw2, ch2);
          const t = c.createTexture(); c.bindTexture(c.TEXTURE_2D, t);
          c.texImage2D(c.TEXTURE_2D, 0, c.RGBA, c.RGBA, c.UNSIGNED_BYTE, cnv);
          c.generateMipmap(c.TEXTURE_2D);
          [[c.TEXTURE_MIN_FILTER, c.LINEAR_MIPMAP_LINEAR], [c.TEXTURE_MAG_FILTER, c.LINEAR], [c.TEXTURE_WRAP_S, c.CLAMP_TO_EDGE], [c.TEXTURE_WRAP_T, c.CLAMP_TO_EDGE]].forEach(([k, v]) => c.texParameteri(c.TEXTURE_2D, k, v));
          g.tex[side] = t; if (side === 'front') root.classList.add('gl-on');
        },
        resize() { cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); c.viewport(0, 0, cv.width, cv.height); },
        draw() {
          c.clearColor(0, 0, 0, 0); c.clear(c.COLOR_BUFFER_BIT | c.DEPTH_BUFFER_BIT);
          c.uniform2f(U.res, W, H); c.uniform1f(U.t, time); c.uniform1f(U.P, L.P);
          for (const g of G.slice().sort((a, b) => Math.abs(b.pose.d) - Math.abs(a.pose.d))) {
            const Pp = g.pose; if (Pp.alpha < 0.002 || !g.tex.front) continue;
            c.clear(c.DEPTH_BUFFER_BIT);
            c.uniform2f(U.size, g.L.cw, g.L.ch); c.uniform1f(U.offY, g.L.offY); c.uniform1f(U.cloth, 1); c.uniform1f(U.D, g.L.cw * 0.11);
            c.uniform2f(U.piv, Pp.x, Pp.y); c.uniform1f(U.th, g.thR); c.uniform1f(U.yaw, Pp.yaw); c.uniform1f(U.sc, Pp.sc);
            c.uniform1f(U.ph, g.phase); c.uniform1f(U.lag, 0.55 * g.lag + 0.006 * Math.sin(time * 1.1 + g.phase));
            c.uniform1f(U.en, Math.min(1, Math.abs(g.lag) * 9 + Math.abs(g.om) * 0.5));
            c.uniform1f(U.twist, g.i === active ? -twist : 0);
            c.uniform1f(U.alpha, Pp.alpha); c.uniform1f(U.side, Math.min(1, Math.abs(Math.sin(Pp.yaw)) * 1.6));
            // far sheet first, then the near one (correct blending at the soft edges)
            const sides = Math.cos(Pp.yaw) >= 0 ? [-1, 1] : [1, -1];
            for (const f of sides) {
              const tx = f > 0 ? g.tex.front : g.tex.back;
              if (!tx) continue;
              c.bindTexture(c.TEXTURE_2D, tx); c.uniform1f(U.face, f);
              c.drawElements(c.TRIANGLES, idx.length, c.UNSIGNED_SHORT, 0);
            }
          }

        },
      };
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); useGL = false; gl = null; root.classList.remove('gl-on'); });
      return api;
    }
    if (useGL) { try { gl = initGL(); } catch (e) { console.warn('[hero-line] WebGL off:', e); gl = null; } if (!gl) useGL = false; }
    root.classList.add(useGL ? 'mode-gl' : 'mode-css');

    // ------------------------------------------------------------ detail panel
    const panel = $('.hl-panel'), addBtn = $('.hl-add'), szs = $('.hl-szs'), swr = $('.hl-sw-row'), tog = $('.hl-tog'), pl = $('.hl-tog .pl');
    let size = 'M';
    function fillPanel() {
      const p = P[active];
      $('.hl-panel h3').textContent = p.t; $('.hl-pi').textContent = String(active + 1).padStart(2, '0');
      $('.hl-panel .hl-pr').innerHTML = `${rs(p.p)}<s>${rs(p.c)}</s><span class="hl-off">${p.off}</span>`;
      $$('.hl-off').forEach(n => n.textContent = p.off);
      $('.hl-cn').textContent = p.col; $('.hl-sub').textContent = p.sub || ''; $('.hl-sn').textContent = size;
      $('.hl-desc').textContent = p.desc; $('.hl-fit').textContent = p.fit; $('.hl-care').textContent = p.care;
      $('.hl-view').href = url(p);
      [...swr.children].forEach((b, i) => b.classList.toggle('on', i === active));
      if (p.add === false) {            // no matching store product yet (navy): send to the shirts collection, never a fake cart line
        delete addBtn.dataset.add; addBtn.querySelector('.hl-al').textContent = 'Shop shirts'; addBtn.querySelector('.hl-apr').textContent = '→';
      } else {
        addBtn.querySelector('.hl-al').innerHTML = `Add to bag · <b class="hl-asz">${size}</b>`; addBtn.querySelector('.hl-apr').textContent = rs(p.p);
        addBtn.dataset.add = JSON.stringify({ h: p.h, t: p.t, p: p.p, c: p.c, col: p.col, s: size, img: p.img });
      }
      setSizePill();
    }
    const sizePill = $('.hl-szs .pl');
    function setSizePill() {
      const on = szs.querySelector('button[aria-pressed="true"]'); if (!on || !sizePill) return;
      sizePill.style.width = on.offsetWidth + 'px';
      sizePill.style.transform = `translateX(${on.offsetLeft - 4}px)`;
    }
    function setTog() {
      const isBack = Math.cos(flipTo) < 0, bs = [...tog.querySelectorAll('button')];
      bs.forEach(b => b.classList.toggle('on', (b.dataset.v === 'back') === isBack));
      const on = bs.find(b => b.classList.contains('on'));
      pl.style.width = on.offsetWidth + 'px'; pl.style.transform = `translateX(${on.offsetLeft - 4}px)`;
    }
    function open(ev) {
      if (detailTo === 1) return;
      active = mod(Math.round(target)); offset = target; offV = 0;
      load(G[active], 'back'); flip = flipTo = 0; fillPanel();
      detailTo = 1; root.classList.add('is-detail'); panel.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => { setTog(); setSizePill(); }); wake();
      if (ev && ev.detail === 0) setTimeout(() => $('.hl-x').focus({ preventScroll: true }), 650);
    }
    function close() {
      if (detailTo === 0) return;
      detailTo = 0; flipTo = Math.round(flip / (2 * Math.PI)) * 2 * Math.PI;
      root.classList.remove('is-detail'); panel.setAttribute('aria-hidden', 'true'); wake();
    }
    $('.hl-explore').addEventListener('click', open);
    $('.hl-explore').addEventListener('pointerenter', () => load(G[active], 'back'), { once: true });
    $('.hl-x').addEventListener('click', close);
    tog.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const want = b.dataset.v === 'back', is = Math.cos(flipTo) < 0;
      if (want !== is) { flipTo += Math.PI; setTog(); wake(); }
    });
    selectIdx = i => {
      if (i === active) return;
      const prev = active; active = i; target = offset = target + wrap(i - mod(target)); offV = 0;
      G[prev].px = null; G[i].px = null; G[i].om = 0.18 * (i > prev ? -1 : 1); G[i].lagV = 0.6;
      load(G[i], 'back'); flip = flipTo = 0; setTog(); fillPanel(); lastInfo = -1; wake();
    };
    swr.addEventListener('click', e => { const b = e.target.closest('button'); if (b) selectIdx(+b.dataset.i); });
    szs.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; size = b.dataset.s;
      szs.querySelectorAll('button').forEach(n => n.setAttribute('aria-pressed', String(n === b))); fillPanel();
    });
    addBtn.addEventListener('click', () => {
      if (P[active].add === false) { location.href = url(P[active]); return; }
      const g = G[active]; g.lagV += 0.6; g.om += 0.05; wake();
      // The theme's delegated [data-add] handler (app.js) adds it to the real bag.
      // Standalone (no theme): just confirm on the button.
      if (!document.getElementById('drawer')) { const l = addBtn.querySelector('.hl-al'), o = l.innerHTML; l.textContent = 'Added ✓'; setTimeout(() => (l.innerHTML = o, fillPanel()), 1400); }
    });

    // ------------------------------------------------------------ input
    $('.hl-arrow.prev').addEventListener('click', () => go(-1));
    $('.hl-arrow.next').addEventListener('click', () => go(1));
    root.addEventListener('keydown', e => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    });
    stage.addEventListener('pointerdown', e => {
      if (e.button !== 0 || e.target.closest('button,a,details,.hl-panel')) return;
      dragging = { x: e.clientX, y: e.clientY, o: offset, f: flip, v: 0, lx: e.clientX, lt: performance.now(), moved: false, flip: detailTo === 1, id: e.pointerId };
      wake();
    });
    addEventListener('pointermove', e => {
      if (!dragging || e.pointerId !== dragging.id) return;
      const dx = e.clientX - dragging.x, dy = e.clientY - dragging.y;
      if (!dragging.moved) { if (Math.abs(dx) < 6) return; if (Math.abs(dy) > Math.abs(dx)) { dragging = null; return; } dragging.moved = true; root.classList.add('is-dragging'); }
      const now = performance.now(), vdt = Math.max(now - dragging.lt, 1);
      dragging.v = dragging.v * 0.6 + ((e.clientX - dragging.lx) / vdt) * 0.4; dragging.lx = e.clientX; dragging.lt = now;
      if (dragging.flip) { flip = dragging.f + dx * (Math.PI / Math.max(W * 0.35, 260)); flipV = 0; }
      else { const o = dragging.o - dx / L.S; offV = (o - offset) / (vdt / 1000 || 1 / 60) * 0.3 + offV * 0.7; offset = target = o; }
      wake();
    }, { passive: true });
    // Tap (not drag) on a shirt opens that shirt's detail panel.
    const tapOpen = e => {
      if (detailTo === 1 || !e || !e.clientX) return;
      if (e.target && e.target.closest && e.target.closest('button,a,details,.hl-panel,.hl-info')) return;
      const r = stage.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
      let best = null, bestScore = 1e9;
      for (const g of G) {
        const po = g.pose; if (!po || po.alpha < 0.05) continue;
        const Lg = g.L, w = Lg.cw * po.sc, h = Lg.ch * po.sc;
        const left = po.x - w / 2, top = po.y + Lg.offY * po.sc;
        if (px >= left - 8 && px <= left + w + 8 && py >= top - 8 && py <= top + h + 8) {
          const score = Math.abs(po.d) * 1000 + Math.abs(px - po.x);
          if (score < bestScore) { bestScore = score; best = g; }
        }
      }
      if (!best) return;
      if (best.i !== active) selectIdx(best.i);
      open();
    };
    const end = e => {
      if (!dragging || (e && e.pointerId !== dragging.id)) return;
      const d = dragging; dragging = null; root.classList.remove('is-dragging');
      if (!d.moved) { tapOpen(e); return; }
      if (d.flip) { flipTo = Math.round((flip + d.v * 0.25) / Math.PI) * Math.PI; setTog(); }
      else { target = Math.round(offset - d.v * 0.25 * 1000 / L.S * 0.35); offV = 0; }
      wake();
    };
    addEventListener('pointerup', end); addEventListener('pointercancel', end);

    // ------------------------------------------------------------ lifecycle
    new IntersectionObserver(es => {
      visible = es[0].isIntersecting; root.classList.toggle('offscreen', !visible);
      if (visible) wake(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }).observe(root);
    document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else wake(); });
    let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { layout(); setSizePill(); }, 80); });
    root.hl = { next: () => go(1), prev: () => go(-1), open, close, flip: () => tog.querySelector('button:not(.on)').click(), get mode() { return useGL ? 'gl' : 'css'; } };
    window.tmfHero = root.hl;

    layout(); setSizePill();
    load(G[0], 'front');
    const rest = () => G.forEach(g => Math.abs(wrap(g.i)) <= (mobile ? 1 : 2) && load(g, 'front'));
    window.requestIdleCallback ? requestIdleCallback(rest, { timeout: 600 }) : setTimeout(rest, 1);
    step(1 / 60); render(); wake();
  }
  const boot = () => init(document.getElementById('tmf-hero'));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  // theme router swaps page content without reloading: init again when the hero reappears
  let pend = 0;
  new MutationObserver(() => { if (pend) return; pend = requestAnimationFrame(() => { pend = 0; const r = document.getElementById('tmf-hero'); if (r && !r.__hl) init(r); }); })
    .observe(document.documentElement, { childList: true, subtree: true });
})();
