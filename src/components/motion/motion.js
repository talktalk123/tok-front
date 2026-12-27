
function mountPortrait28(host, source){
 const wrap=host.querySelector('.id28-directors');if(!wrap)return ()=>{};
 const btn=wrap.querySelector('.id28-play'),stage=btn.querySelector('.id28-stage'),v=btn.querySelector('video'),lbl=btn.querySelector('.id28-playlabel span'),bar=btn.querySelector('.id28-progress'),info=wrap.querySelector('.id28-track'),people=wrap.querySelector('.id28-who'),status=wrap.querySelector('.id28-feedback');
 const ctl=new AbortController(),ev={signal:ctl.signal},reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const scenes=[[0,"두 원장"],[1.66,"진료실 복도"],[3.68,"본점 진료실"],[6.13,"피부 장비 가까이"],[8.26,"통증 치료실"],[11.1,"한약 상자와 파우치"],[13.8,"두 원장"]];
 let released=false,failed=false,started=false,stamp='',subject='',io,token=0;
 const description=document.createElement('span'),clock=document.createElement('small');info.append(description,clock);
 function tick(){if(released)return;let t=v.currentTime||0,u=scenes.filter(x=>x[0]<=t).at(-1)[1],s='0:'+String(Math.floor(t)).padStart(2,'0');if(u!==subject){description.textContent=u;subject=u}if(stamp!==s){clock.textContent=s;stamp=s}bar.style.transform='scaleX('+Math.min(1,t/(v.duration||15.5))+')'}
 function paint(){if(released)return;const playing=!v.paused&&!v.ended,show=started&&!v.ended&&!failed;let state=playing?'playing':v.ended?'ended':show?'paused':'ready';btn.dataset.state=state;stage.classList.toggle('id28-live',show);people.hidden=show;info.hidden=!show;lbl.textContent=failed?'다시 시도':playing?'일시정지':v.ended?'다시 보기':show?'이어보기':'본점 영상';btn.setAttribute('aria-label','본점 소개 영상 '+(failed?'다시 시도':playing?'일시정지':v.ended?'다시 보기':show?'이어보기':'재생'));if(show)tick();else bar.style.transform='scaleX(0)'}
 function pause(){if(!v.paused)v.pause();paint()}
 function ended(){started=false;paint()}
 function broken(){if(released)return;failed=true;started=false;status.textContent='영상을 열지 못했습니다. 사진과 진료 안내는 그대로 볼 수 있습니다.';paint()}
 function closeFilm(){pause();started=false;v.removeAttribute('src');v.load();paint()}
 async function toggle(){if(released)return;if(!v.paused){pause();return}const ticket=++token;status.textContent='';v.defaultMuted=true;v.muted=true;
  if(!v.hasAttribute('src')||failed){failed=false;v.src=source}if(v.ended)v.currentTime=0;
  try{await v.play()}catch(e){if(ticket===token&&e.name!=='AbortError'&&!released)broken()}}
 v.addEventListener('playing',()=>{if(released)return;started=true;paint()},ev);v.addEventListener('pause',paint,ev);v.addEventListener('ended',ended,ev);v.addEventListener('timeupdate',tick,ev);v.addEventListener('error',broken,ev);btn.addEventListener('click',toggle,ev);
 host.addEventListener('play',e=>{if(e.target instanceof HTMLVideoElement)host.querySelectorAll('video').forEach(f=>{if(f!==e.target&&!f.paused)f.pause()})},{...ev,capture:true});
 const protect=()=>{if(document.hidden)pause()};window.addEventListener('pagehide',pause,ev);document.addEventListener('visibilitychange',protect,ev);
 function calm(){if(reduce.matches||document.documentElement.hasAttribute('data-tg-calm'))closeFilm()}
 reduce.addEventListener('change',calm,ev);document.addEventListener('film-motion-change',calm,ev);
 if('IntersectionObserver' in window){io=new IntersectionObserver(([e])=>{if(!e.isIntersecting||e.intersectionRatio<.26)pause()},{threshold:[0,.26]});io.observe(stage)}
 paint();return ()=>{released=true;token++;ctl.abort();io?.disconnect();v.pause();v.removeAttribute('src');v.load()};
}
// A video URL enters the player only when it is actually needed. Use one rendition per play.
function rendition(url){
 return (window.matchMedia('(max-width: 760px)').matches||navigator.connection?.saveData||/^(slow-2g|2g|3g)$/.test(navigator.connection?.effectiveType||'')) ? url.replace(/\.mp4$/, '-sm.mp4') : url;
}
function loadFilm(el){
 if(el.dataset.filmPoster&&!el.hasAttribute('poster'))el.poster=el.dataset.filmPoster;
 if(el.dataset.filmSrc&&!el.hasAttribute('src'))el.src=rendition(el.dataset.filmSrc);
}
function prepareMedia(root){
 const ctl=new AbortController(),options={signal:ctl.signal};
 const poster=el=>{if(el.dataset.filmPoster&&!el.hasAttribute('poster'))el.poster=el.dataset.filmPoster};
 const io='IntersectionObserver' in window?new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){poster(e.target);io.unobserve(e.target)}
 },{rootMargin:'100px 0px'}):null;
 for(const v of root.querySelectorAll('video')){
  if(io)io.observe(v);else poster(v);
  for(const type of ['pointerdown','keydown','focus'])v.addEventListener(type,()=>loadFilm(v),options);
 }
 const openAnchor=()=>{const node=document.getElementById(location.hash.slice(1)),panel=node?.closest('details.id28-fold');if(panel&&!panel.open){panel.open=true;node.scrollIntoView({block:'start',behavior:'instant'})}};
 window.addEventListener('hashchange',openAnchor,options);openAnchor();
 return ()=>{io?.disconnect();ctl.abort();root.querySelectorAll('video').forEach(v=>v.pause())};
}
function playHome(root,media){return root.querySelector('.id28-directors')?mountPortrait28(root,rendition(media.identity28)):()=>{};}
const baseline={identity28:'/clinic-film/identity28.mp4',arrival:'/clinic-film/arrival.mp4'};
export function mount(root, media=baseline){
 const releaseMedia=prepareMedia(root);

 if(!root) return ()=>{};
 const off=playHome(root,media), reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const quiet=()=>reduced.matches||document.documentElement.hasAttribute('data-tg-calm')||navigator.connection?.saveData===true;
 const ctl=new AbortController(),opt={signal:ctl.signal},active=new Set(),picks=new Map();
 const all=(s)=>Array.from(root.querySelectorAll(s)),one=s=>root.querySelector(s);
 const ease=getComputedStyle(root).getPropertyValue('--lift').trim()||'cubic-bezier(.23,1,.32,1)';
 let gone=false,keyboard=false,clip=null,clipIO=null,io=null,eligible=false,played=false,done=false;
 const still=()=>gone||quiet()||keyboard||document.hidden||!root.isConnected;
 function stop(){for(const a of active)a.cancel();active.clear()}
 function show(node,frames,ms,delay=0,curve=ease,ps=''){
   if(!node||still()||typeof node.animate!=='function')return;
   try {const a=node.animate(frames,{duration:ms,delay,easing:curve,fill:'backwards',...(ps?{pseudoElement:ps}:{})});
   active.add(a);a.onfinish=a.oncancel=()=>active.delete(a)}catch{/* No effect, original visible */}
 }
 const settle=(node,dx,dy=0,wait=0,alpha=.62,ms=960)=>show(node,[{opacity:alpha,transform:'translate3d('+dx+'px,'+dy+'px,0)'},{opacity:1,transform:'none'}],ms,wait);
 const draw=(node,delay=0)=>{if(typeof KeyframeEffect==='undefined'||!('pseudoElement' in KeyframeEffect.prototype))return;show(node,[{opacity:.28,transform:'scaleX(.08)'},{opacity:1,transform:'scaleX(1)'}],600,delay,ease,'::after')};
 function focus(node,dir=1){settle(node,dir*(innerWidth<720?16:31),0,0,.6);draw(node,80)}
 function when(sel,fn){let target=one(sel);if(target)picks.set(target,fn)}
 function steps(group,sel){let items=[...group.querySelectorAll(sel)];items.forEach((el,k)=>{settle(el,-12,0,[0,50,90,120][k]||0,.55,600);draw(el,[0,50,90,120][k]||0)})}
 function once(){if(!picks.size||typeof IntersectionObserver==='undefined')return;
   io=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;
      const el=entry.target,fn=picks.get(el);io.unobserve(el);picks.delete(el);
      if(fn&&!still()&&entry.boundingClientRect.bottom>65)fn(el);
   }},{rootMargin:'0px 0px -9% 0px',threshold:0});picks.forEach((_,el)=>io.observe(el));
 }
 function room(){const frame=one('.tm-space');if(!frame||!media.arrival||typeof IntersectionObserver==='undefined')return;
  const play=()=>{if(done||still()||!eligible){clip?.pause();return}
    if(!clip){clip=document.createElement('video');clip.muted=true;clip.defaultMuted=true;clip.playsInline=true;clip.setAttribute('playsinline','');clip.setAttribute('muted','');clip.setAttribute('tabindex','-1');clip.disablePictureInPicture=true;clip.disableRemotePlayback=true;
      clip.addEventListener('playing',()=>{clip.dataset.shown='';played=true},opt);clip.addEventListener('ended',()=>{done=true;clipIO?.disconnect()},opt);clip.addEventListener('error',()=>{done=true;clip.remove()},opt);
      clip.src=rendition(media.arrival);frame.append(clip)}
    if(clip.paused)clip.play()?.catch(err=>{if(err.name!=='AbortError'&&!played){done=true;clip.remove()}});
  };
  clipIO=new IntersectionObserver(([entry])=>{eligible=entry.isIntersecting&&entry.intersectionRatio>=.22;play()},{threshold:[0,.22]});clipIO.observe(frame);
  document.addEventListener('visibilitychange',play,opt);document.addEventListener('film-motion-change',play,opt);reduced.addEventListener('change',play,opt);
 }
 const releaseGallery=bindMonthFilm(root,quiet,opt),releasePack=bindPackage(root,quiet,opt);
 const viewing=all('.jr-film').map(el=>attachJournal(el,el.querySelector('video'),quiet,opt));
 mountCare31(root,opt,quiet);
 function enter(){if(still())return;
    const title=one('.in-titles h1,.in-product header h1,.in-questions header h1,.in-library header h1');
    const visual=one('.in-visual:not(.tm-letter) img,.in-product>header figure img');
    if(title&&!root.matches('.in-how-to-come,.in-questions'))settle(title,root.matches('.in-beauty,.in-chuna,.in-car-accident')?0:(innerWidth<721?-13:-26),0,0,.70,600);
    if(visual){let right=root.matches('.in-beauty,.in-product');
      show(visual,[{transform:'scale(1.095) translateX('+(right?'-2.6%':'2.6%')+')',opacity:.66},{transform:'none',opacity:1}],2800,0,ease);
      const frame=one('.in-visual>div');if(frame&&typeof KeyframeEffect!=='undefined'&&'pseudoElement' in KeyframeEffect.prototype)show(frame,[{transform:'translateX(-8%)',opacity:.8},{transform:'translateX(95%)',opacity:0}],1000,0,ease,'::after');
    }
    all('.in-directors img').forEach((e,k)=>settle(e,k?22:-22,0,k*80,.50));
    if(root.matches('.in-how-to-come,.in-questions')){draw(title);if(root.matches('.in-how-to-come'))draw(one('#visit-section-1 h3'),80)}
    if(root.matches('.in-article'))draw(one('article header'));if(root.matches('.in-library'))draw(one('header'));
 }
 function collect(){
   when('.tm-field-photo',el=>show(el.querySelector('img'),[{opacity:.72,transform:'scale(1.055)'},{opacity:1,transform:'none'}],2800));
   when('.tm-mesh',el=>show(el.querySelector('img'),[{opacity:.6,transform:'scale(1.09) translateX(2%)'},{opacity:1,transform:'none'}],2800));
   when('.tm-box-copy h2',el=>focus(el,-1));
   when('.tx-examples',el=>Array.from(el.querySelectorAll('img')).forEach((img,i)=>show(img,[{opacity:.48,transform:'scale(.91) translateX('+(i?16:-16)+'px)'},{opacity:1,transform:'none'}],960,i*80)));
   when('.tx-pill-steps',el=>Array.from(el.querySelectorAll('img')).forEach((img,i)=>show(img,[{opacity:.62,transform:'scale(1.12)'},{opacity:1,transform:'none'}],2800,i*80)));
   when('.tm-shelf',el=>Array.from(el.querySelectorAll('.tm-story-img')).forEach((item,i)=>settle(item,0,16,i*80,.60,960)));
   when('.tm-stories h2',el=>focus(el,-1));
   when('.tx-feature .tx-copy h2',el=>focus(el,-1));
   when('.tm-leaf',el=>show(el,[{transform:'translate3d(18%,5%,0) rotate(1deg)',opacity:.42},{transform:'rotate(-3deg)',opacity:1}],1000,50));
   when('.tx-split .tx-crop',el=>show(el.querySelector('img'),[{transform:'scale(1.09) translateX(-2%)',opacity:.77},{transform:'none',opacity:1}],2800));
   when('.tx-trip',el=>Array.from(el.querySelectorAll('figure')).forEach((f,i)=>settle(f,innerWidth>720?18:0,innerWidth>720?0:9,i*80,.65,960)));
   if(root.matches('.tb-front')){when('.tb-portraits article img',()=>all('.tb-portraits article img').forEach((x,i)=>settle(x,i?18:-18,0,i*80,.65)));when('#first-visit h2',e=>focus(e,-1))}
   if(root.matches('.in-about')){when('#visit-section-1 h2',el=>focus(el,-1));when('#visit-section-3 h2',el=>focus(el,-1));room()}
   if(root.matches('.in-beauty')){when('#visit-section-3 h2',el=>focus(el,-1));when('#visit-section-5 h2',el=>focus(el,-1));when('#visit-section-9 .grid',el=>steps(el,':scope>div>:first-child'))}
   if(root.matches('.in-chuna')){when('#visit-section-2 h2',el=>focus(el,-1));when('#visit-section-5 img',img=>show(img,[{transform:'scale(1.08)',opacity:.5},{transform:'none',opacity:1}],2800))}
   if(root.matches('.in-medicine')){when('#visit-section-2 h2',el=>focus(el,-1));when('.herb-record-paper',el=>{settle(el,innerWidth<720?14:35,0,0,.70);draw(el.querySelector('h3'),80)})}
   if(root.matches('.in-car-accident')){when('#visit-section-2 h2',el=>focus(el,-1));when('#visit-section-2 .grid',el=>steps(el,':scope>div>:first-child'));when('#visit-section-5 h2',el=>focus(el,-1))}
   if(root.matches('.in-product')){when('#development h2',el=>focus(el,-1));when('#order .grid:has(figure)',el=>{[...el.querySelectorAll('figure')].forEach((n,i)=>settle(n,0,17,[0,50,90][i],.48,960))})}
   once();
 }
 const mute=()=>{if(quiet()||document.hidden){stop();clip?.pause()}};
 reduced.addEventListener('change',mute,opt);document.addEventListener('film-motion-change',mute,opt);document.addEventListener('visibilitychange',mute,opt);
 document.addEventListener('keydown',e=>{if(['Tab','Enter',' ','ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].includes(e.key)){keyboard=true;stop();clip?.pause()}},opt);
 const pointer=()=>{keyboard=false};root.addEventListener('pointerdown',pointer,opt);document.addEventListener('wheel',pointer,{...opt,passive:true});
 root.addEventListener('click',e=>{const s=e.target.closest('summary');if(!s||!e.detail||still())return;const detail=s.parentElement;const answer=s.nextElementSibling;
    if(answer&&!detail.open)requestAnimationFrame(()=>{if(!gone&&detail.open)show(answer,[{opacity:.64},{opacity:1}],200)})},opt);
 if(!/^(?:#(?!\/)|#\/.*#)/.test(location.hash)&&window.scrollY<80)enter();collect();
 return ()=>{gone=true;releaseGallery();releasePack();viewing.forEach(x=>x.release());off();releaseMedia();ctl.abort();io?.disconnect();clipIO?.disconnect();stop();clip?.pause();clip?.remove();picks.clear()};
}

function bindGallery(root,quiet,options){
 const stage=root.querySelector('.tm-reel');if(!stage)return ()=>{};
 const album=stage.closest('.tm-album'),slides=Array.from(stage.children),links=Array.from(album.querySelectorAll('.tm-months a'));
 const toggle=album.querySelector('.tx-auto'),prev=album.querySelector('.tx-prev'),next=album.querySelector('.tx-next'),meter=album.querySelector('.tx-say');
 if(!toggle||!prev||!next||links.length!==slides.length||slides.length<2)return ()=>{};
 let index=0,timer,resizeId=0,scrollId=0,observer,ghost,anim,dead=false,visible=false,manual=false,stamp=0;
 const wrap=n=>(n+slides.length)%slides.length;
 const disabled=()=>quiet()||!('IntersectionObserver'in window);
 const clear=()=>{clearTimeout(timer);stamp++};
 function clean(){if(anim){anim.onfinish=null;anim.cancel();anim=null}ghost?.remove();ghost=null}
 function controls(){const off=disabled()||manual;toggle.hidden=disabled();toggle.textContent=off?'자동 넘김':'일시정지';toggle.setAttribute('aria-label',off?'사진 자동 넘김 시작':'사진 자동 넘김 일시정지');toggle.dataset.paused=String(off);meter.setAttribute('aria-live',off?'polite':'off')}
 function paint(i){index=i;slides.forEach((s,j)=>{if(i===j){links[j].setAttribute('aria-current','true');s.removeAttribute('inert')}else{links[j].removeAttribute('aria-current');s.setAttribute('inert','')}});meter.textContent=links[i].textContent+' 조제 기록';album.dataset.month=slides[i].id.slice(8)}
 const canRun=()=>!dead&&!manual&&!disabled()&&!document.hidden&&visible;
 function jump(n,fade=false){
   const i=wrap(n);clean();
   if(fade&&i!==index&&!disabled()&&typeof stage.animate==='function'){
    const board=slides[index].querySelector('.tm-board');ghost=board.cloneNode(true);ghost.classList.add('tx-outgoing');ghost.setAttribute('aria-hidden','true');ghost.querySelector('img').alt='';ghost.querySelector('img').loading='eager';stage.parentElement.append(ghost);
    anim=ghost.animate([{opacity:1},{opacity:0}],{duration:700,easing:'cubic-bezier(.23,1,.32,1)'});anim.onfinish=clean;
   }
   stage.scrollTo({left:stage.clientWidth*i,behavior:'instant'});paint(i);
 }
 const unavailable=img=>img.complete&&!img.naturalWidth;
 function fallback(img){const frame=img.closest('.tm-board');if(!frame||frame.querySelector('.tx-fallback'))return;img.hidden=true;const message=document.createElement('span');message.className='tx-fallback';message.textContent='사진을 불러오지 못했습니다. 이달의 블로그 글에서 보기 ↗';frame.append(message)}
 for(const slide of slides){const img=slide.querySelector('img');img.addEventListener('error',()=>fallback(img),options);img.addEventListener('load',()=>{img.hidden=false;img.closest('.tm-board').querySelector('.tx-fallback')?.remove()},options);if(unavailable(img))fallback(img)}
 function schedule(){clear();controls();if(!canRun())return;const key=stamp;
  const ready=(allowNext)=>{let pending=false;for(let d=1;d<slides.length;d++){const n=wrap(index+d),img=slides[n].querySelector('img');if(unavailable(img)){fallback(img);continue}img.loading='eager';if(img.complete&&img.naturalWidth>0)return n;pending=true;if(!allowNext)return -1}return pending?-1:-2};
  if(ready(false)===-2){halt();return}
  timer=setTimeout(()=>{if(key!==stamp||!canRun())return;const n=ready(true);if(n>=0){jump(n,true);schedule()}else if(n===-2)halt();else{timer=setTimeout(()=>{if(key===stamp&&canRun()){const m=ready(true);if(m>=0){jump(m,true);schedule()}else halt()}},3600)}},3600);
 }
 function halt(){manual=true;clear();clean();controls()}
 function move(e,n){e.preventDefault();halt();jump(n)}
 links.forEach((a,j)=>a.addEventListener('click',e=>move(e,j),options));prev.addEventListener('click',e=>move(e,index-1),options);next.addEventListener('click',e=>move(e,index+1),options);
 toggle.addEventListener('click',()=>{if(manual){manual=false;schedule()}else halt()},options);
 stage.addEventListener('scroll',()=>{if(scrollId)return;scrollId=requestAnimationFrame(()=>{scrollId=0;if(dead||drag||!stage.clientWidth)return;const j=Math.max(0,Math.min(slides.length-1,Math.round(stage.scrollLeft/stage.clientWidth)));if(j!==index){halt();paint(j)}})},{...options,passive:true});
 const keys=e=>{if(!['Home','End','ArrowRight','ArrowLeft'].includes(e.key))return;
   const n=wrap(e.key==='Home'?0:e.key==='End'?slides.length-1:index+(e.key==='ArrowRight'?1:-1));move(e,n);if(links.includes(e.target))links[n].focus({preventScroll:true});else if(e.target!==stage)stage.focus({preventScroll:true})};
 stage.addEventListener('keydown',keys,options);album.querySelector('.tm-months').addEventListener('keydown',keys,options);
 album.addEventListener('focusin',e=>{if(e.target!==toggle)halt()},options);
 // Scroll-snap is native before hydration. Horizontal pointer gestures only own this strip.
 let drag=null,suppress=false;
 function endDrag(e,cancel){if(!drag||drag.id!==e.pointerId)return;const p=drag;drag=null;
   if(p.moved){suppress=true;stage.removeAttribute('data-dragging');const dx=e.clientX-p.x;const step=cancel||Math.abs(dx)<Math.min(52,stage.clientWidth*.13)?0:(dx<0?1:-1);jump(p.start+step)}
   if(stage.hasPointerCapture?.(p.id))stage.releasePointerCapture(p.id);
 }
 stage.addEventListener('dragstart',e=>e.preventDefault(),options);
 stage.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;suppress=false;halt();drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:index,moved:false}},options);
 stage.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moved){if(Math.max(Math.abs(dx),Math.abs(dy))<9)return;if(Math.abs(dx)<=Math.abs(dy)){suppress=true;drag=null;return}drag.moved=true;suppress=true;stage.setPointerCapture(e.pointerId);stage.setAttribute('data-dragging','')}
  if(e.cancelable)e.preventDefault();stage.scrollLeft=drag.start*stage.clientWidth-dx;
 },options);
 window.addEventListener('pointerup',e=>endDrag(e,false),options);
 window.addEventListener('pointercancel',e=>endDrag(e,true),options);
 stage.addEventListener('lostpointercapture',e=>{if(e.target===stage)endDrag(e,true)},options);
 stage.addEventListener('click',e=>{if(e.detail&&suppress){e.preventDefault();e.stopPropagation();suppress=false}},{...options,capture:true});
 stage.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))halt()},{...options,passive:true});

 const mode=()=>{if(quiet()||document.hidden)clean();schedule()};
 document.addEventListener('visibilitychange',mode,options);document.addEventListener('film-motion-change',mode,options);matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',mode,options);
 if('IntersectionObserver'in window){observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting&&e.intersectionRatio>=.45;if(!visible)clean();schedule()},{threshold:[0,.45]});observer.observe(stage)}
 window.addEventListener('resize',()=>{cancelAnimationFrame(resizeId);resizeId=requestAnimationFrame(()=>{if(!dead){jump(index);schedule()}})},options);
 const anchor=()=>{const deep=location.hash.match(/#monthly-(\d+)$/);if(!deep)return;const j=slides.findIndex(f=>f.id==='monthly-'+deep[1]);if(j>=0){halt();jump(j)}};
 window.addEventListener('hashchange',anchor,options);prev.hidden=next.hidden=false;paint(0);controls();anchor();
 return ()=>{dead=true;clear();clean();drag=null;stage.removeAttribute('data-dragging');observer?.disconnect();cancelAnimationFrame(resizeId);cancelAnimationFrame(scrollId);prev.hidden=next.hidden=toggle.hidden=true;slides.forEach(s=>s.removeAttribute('inert'))};
}
function bindPackage(root,quiet,options){
 const film=root.querySelector('.tm-box-shot video');if(!film||!('IntersectionObserver' in window))return ()=>{};
 let tried=false,observer;const pause=()=>film.pause();
 const attempted=()=>{tried=true};film.addEventListener('play',attempted,options);film.addEventListener('pointerdown',attempted,options);film.addEventListener('focus',attempted,options);
 observer=new IntersectionObserver(([e])=>{if(!e.isIntersecting||e.intersectionRatio<.28){pause();return}
   if(tried||document.hidden||quiet()||e.intersectionRatio<.6)return;
   tried=true;film.muted=true;loadFilm(film);film.play()?.catch(()=>{});
 },{threshold:[0,.28,.6],rootMargin:'-64px 0px 0px 0px'});observer.observe(film);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()},options);
 const check=()=>{if(quiet()){tried=true;pause()}};
 document.addEventListener('film-motion-change',check,options);matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',check,options);
 return ()=>{observer.disconnect();pause()};
}


// In-view, silent playback. The UI follows decoded video, not a separate carousel clock.
function afterScroll(resume,opt){
 const origin=window.scrollY;
 let moved=false;
 const scroll=()=>{if(!moved&&Math.abs(window.scrollY-origin)>=40){moved=true;window.removeEventListener('scroll',scroll);resume()}};
 window.addEventListener('scroll',scroll,{...opt,passive:true});
 return ()=>moved;
}
function mountCare31(root,opt,quiet){
 const clips=Array.from(root.querySelectorAll('button.c31-film'));if(!clips.length)return;
 const bank=root.querySelector('.c31-bank'), tracks=new Map(), reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const clock=x=>'0:'+String(Math.max(0,Math.round(x))).padStart(2,'0');let disposed=false,scheduled=0,current=null;
 const entered=afterScroll(schedule,opt);
 const stopOthers=b=>tracks.forEach((s,k)=>{if(k!==b)s.pause()});
 const halt=()=>{stopOthers(null);current=null};
 const controlsHeight=()=>root.closest('body')?.querySelector('.tbr-shared-nav')?.offsetHeight||75;
 const measure=b=>{const r=b.getBoundingClientRect(),start=controlsHeight()+4,available=Math.max(1,innerHeight-start);const visible=Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(start,r.top));return {share:visible/Math.max(1,Math.min(r.height,available)),center:Math.abs((r.top+r.bottom)/2-(start+innerHeight)/2),h:r.height}};
 function schedule(){if(!disposed&&!scheduled)scheduled=requestAnimationFrame(sync)}
 function sync(){scheduled=0;if(disposed||document.hidden||!root.isConnected){halt();return}
  const candidates=[];for(const [b,s] of tracks){if(!b.classList.contains('c31-main')){s.pause();continue}let m=measure(b);if(!m.h||m.share<.18){s.pause();if(current===b)current=null;continue}if(s.manual()&&s.active()&&m.share>=.25)return;
   if(m.share>=.40||b===current&&m.share>=.24)candidates.push([b,s,m]);}
  if(quiet())return;
  candidates.sort((x,y)=>y[2].share-x[2].share||x[2].center-y[2].center);let top=candidates[0];if(!top){halt();return}
  let [b,s]=top;if(bank?.contains(b)&&!entered()&&!s.active())return;if(b!==current){stopOthers(b);current=b}if(!s.active()&&s.allowed())s.play(false);
 }
 function choose(btn){if(!btn.closest('.c31-bank')||btn.classList.contains('c31-main'))return;
  for(const b of bank.querySelectorAll('button')){b.classList.toggle('c31-main',b===btn);const pic=b.querySelector('img');if(pic.dataset.preview)pic.src=b===btn?pic.dataset.preview:pic.dataset.mini;if(b!==btn)tracks.get(b).reset()}
  if(!quiet())btn.querySelector('.c31-frame').animate?.([{opacity:.72},{opacity:1}],{duration:200,easing:'ease-out'});
  let r=btn.getBoundingClientRect();if(r.top<controlsHeight()+6||r.bottom>innerHeight)btn.scrollIntoView({block:'center',behavior:'instant'});
 }
 for(const b of clips){const v=b.querySelector('video'),state=b.querySelector('.c31-state'),meter=b.querySelector('.c31-meter'),time=b.querySelector('.c31-time'),img=b.querySelector('img'),firstClock=time.textContent;
  let epoch=0,wants=false,broken=false,finished=false,show=false,frame=0,held=false,blocked=false,manual=false,seek=null;
  v.muted=true;v.defaultMuted=true;v.playsInline=true;v.loop=false;v.disablePictureInPicture=true;v.disableRemotePlayback=true;

  const tick=()=>{const d=v.duration||Number(firstClock.slice(2)),t=seek??v.currentTime??0;meter.style.transform='scaleX('+(finished?1:t/d)+')';time.textContent=broken?'':show&&!finished?clock(t)+' / '+clock(d):firstClock;};
  const update=()=>{let playing=wants&&!v.paused&&!finished&&!broken;let verb=broken?'사진':playing?'일시정지':finished?'다시 보기':show?'이어보기':'재생';
   state.textContent=verb;b.dataset.state=broken?'error':playing?'playing':finished?'ended':show?'paused':'ready';b.classList.toggle('c31-show',show&&!broken);
   b.setAttribute('aria-label',b.dataset.title+(broken?' 사진 보기 · 영상 재생 불가':' 무음 영상 '+verb));tick()};
  const animate=()=>{tick();if(!v.paused&&wants&&!quiet())frame=requestAnimationFrame(animate)};
  function pause(){if(!wants&&v.paused)return;epoch++;wants=false;manual=false;cancelAnimationFrame(frame);v.pause();update()}
  function reset(){pause();seek=null;held=false;blocked=false;show=false;finished=false;if(v.readyState>0)try{v.currentTime=0}catch{}update()}
  function fail(){broken=true;show=false;finished=false;pause();if(b.dataset.clip==='author31')img.src=img.dataset.fallback;update()}
  function adjust(){if(seek===null||v.readyState===0)return;try{v.currentTime=seek;seek=null}catch{}}
  function play(user,at){if(disposed)return;if(broken)return;if(!user&&(held||blocked||finished||quiet()||document.hidden))return;
   if(user){blocked=false;held=false}manual=user;current=b;stopOthers(b);let id=++epoch;wants=true;if(at!==undefined)seek=at;else if(finished||v.ended)seek=0;finished=false;adjust();v.muted=true;update();
   const reject=()=>{if(disposed||id!==epoch)return;if(v.error)fail();else{blocked=true;pause();update()}};try{loadFilm(v);v.play()?.catch(reject)}catch{reject()}
  }
  tracks.set(b,{pause,reset,play,active:()=>wants,manual:()=>manual,allowed:()=>!broken&&!finished&&!held&&!blocked});
  b.addEventListener('click',()=>{choose(b);if(broken)return;if(wants&&!finished){held=true;pause()}else play(true)},opt);

  v.addEventListener('loadedmetadata',()=>{adjust();tick()},opt);
  v.addEventListener('playing',()=>{if(!wants||document.hidden||disposed){pause();return}show=true;current=b;stopOthers(b);update();cancelAnimationFrame(frame);animate()},opt);
  v.addEventListener('pause',()=>{cancelAnimationFrame(frame);if(!v.ended&&v.paused&&wants){held=true;wants=false;manual=false}update()},opt);
  v.addEventListener('timeupdate',tick,opt);v.addEventListener('seeked',tick,opt);v.addEventListener('ended',()=>{finished=true;wants=false;manual=false;show=true;cancelAnimationFrame(frame);update()},opt);
  v.addEventListener('error',fail,opt);if(v.error)fail();else update();
 }
 const mode=()=>{if(quiet())halt();else schedule()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)halt();else schedule()},opt);window.addEventListener('pagehide',halt,opt);window.addEventListener('pageshow',schedule,opt);
 document.addEventListener('film-motion-change',mode,opt);reduced.addEventListener('change',mode,opt);window.addEventListener('scroll',schedule,{...opt,passive:true});window.addEventListener('resize',schedule,opt);window.addEventListener('hashchange',schedule,opt);
 const io='IntersectionObserver'in window?new IntersectionObserver(schedule,{threshold:[0,.18,.25,.4,.75,1]}):null;clips.forEach(b=>io?.observe(b));
 opt.signal.addEventListener('abort',()=>{disposed=true;io?.disconnect();cancelAnimationFrame(scheduled);halt()},{once:true});schedule();document.fonts?.ready.then(schedule);
}
// Version 40. Only the three new self-contained films use this player.
function attachFeature40(frame,film,quiet,opt){
 const toggle=frame.querySelector('.v40-toggle'),bar=frame.querySelector('.v40-bar'),label=toggle.querySelector('span'),meter=frame.querySelector('.v40-time'),range=frame.querySelector('.v40-range'),box=frame.querySelector('.v40-image'),track=frame.querySelector('.v40-rail'),bad=frame.querySelector('.v40-error');
 const duration=Number(frame.dataset.span),pref=matchMedia('(prefers-reduced-motion:reduce)'),clock=t=>'0:'+String(Math.min(59,Math.max(0,Math.floor(t)))).padStart(2,'0');
 let ok=true,visible=false,enough=false,manual=false,start=!quiet(),pausedByUser=false,ended=false,broken=false,ticket=0,raf=0,measureId=0,pending=null,last=-1,first=false;
 const on=(node,name,fn)=>node.addEventListener(name,fn,opt);
 function tick(){if(!ok||broken)return;const t=Math.max(0,Math.min(duration,ended?duration:(pending??film.currentTime??0)));let ts=Math.floor(t*10);if(last===ts)return;last=ts;range.value=String(t);range.setAttribute('aria-valuetext',clock(t)+' / '+clock(duration));meter.textContent=clock(t)+' / '+clock(duration);track.style.setProperty('--played',(t/duration*100).toFixed(2)+'%')}
 function paint(){if(!ok||broken)return;let paused=film.paused||!start||ended;const verb=ended?'다시 재생':paused?'재생':'일시정지';toggle.dataset.paused=String(paused);label.textContent=verb;toggle.setAttribute('aria-label',frame.dataset.title+' 영상 '+verb);tick()}
 function stop(){ticket++;cancelAnimationFrame(raf);film.pause();paint()}
 function apply(){if(pending===null||!film.readyState)return;const at=pending;try{film.currentTime=at;pending=null}catch{}}
 function sync(){if(!ok||broken)return;if(document.hidden||!visible||!start||(!manual&&quiet())||(!manual&&!first&&!enough)){stop();return}if(!film.paused)return;const id=++ticket;
  film.muted=true;if(film.ended||film.currentTime>=duration-.01)film.currentTime=0;apply();const declined=e=>{if(!ok||broken||ticket!==id||e?.name==='AbortError')return;start=false;stop()};try{loadFilm(film);film.play()?.catch(declined)}catch(e){declined(e)}}
 function measure(){measureId=0;if(!ok||broken)return;const r=box.getBoundingClientRect(),head=document.querySelector('.tbr-shared-nav')?.getBoundingClientRect(),top=head&&head.top<=3?Math.max(0,head.bottom):0;let shown=Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,top)),share=shown/Math.max(1,Math.min(r.height,innerHeight-top));visible=r.width>0&&share>=.30;enough=share>=.70;sync()}
 function schedule(){if(ok&&!broken&&!measureId)measureId=requestAnimationFrame(measure)}
 function fail(){if(!ok||broken)return;broken=true;stop();delete frame.dataset.running;film.hidden=true;bar.hidden=true;bad.hidden=false;box.removeAttribute('data-operable')}
 function user(){if(!ok||broken)return;if(start&&!film.paused){manual=false;pausedByUser=true;start=false;stop()}else{if(ended){pending=0;ended=false}pausedByUser=false;start=manual=true;visible=true;apply();sync();paint()}}
 function change(){manual=false;start=!quiet()&&!pausedByUser&&!ended;measure();paint()}
 function seek(){if(broken||!ok)return;manual=false;start=false;ended=false;pausedByUser=true;pending=Math.min(duration-.035,Number(range.value));stop();loadFilm(film);if(film.readyState===0)film.preload='auto';apply();paint()}
 if(!film.canPlayType('video/mp4')){fail();return {release:()=>{ok=false}}}
 film.controls=false;film.defaultMuted=film.muted=film.playsInline=true;film.disablePictureInPicture=film.disableRemotePlayback=true;bar.hidden=false;box.setAttribute('data-operable','');
 on(toggle,'click',user);on(box,'click',user);on(range,'input',seek);on(film,'loadedmetadata',apply);on(film,'timeupdate',tick);on(film,'seeked',()=>{if(!broken&&film.readyState>=2)frame.dataset.running='';tick()});on(film,'error',fail);
 const cycle=()=>{if(!ok||broken||film.paused)return;tick();raf=requestAnimationFrame(cycle)};
 on(film,'playing',()=>{if(!ok||broken||!visible||!start||document.hidden){stop();return}frame.dataset.running='';first=true;paint();cancelAnimationFrame(raf);cycle()});on(film,'pause',()=>{cancelAnimationFrame(raf);paint()});
 on(film,'ended',()=>{ended=true;start=manual=false;last=-1;stop();paint()});
 on(pref,'change',change);on(document,'film-motion-change',change);on(document,'visibilitychange',()=>document.hidden?stop():schedule());on(window,'pagehide',stop);on(window,'pageshow',schedule);on(window,'resize',schedule);on(window,'scroll',schedule);
 const ro='ResizeObserver' in window?new ResizeObserver(schedule):null;ro?.observe(box);document.fonts?.ready.then(schedule);paint();schedule();if(film.error)fail();
 return {release(){ok=false;ro?.disconnect();cancelAnimationFrame(measureId);stop()}};
}
function attachJournal(frame,film,quiet,opt,config={}){
 if(frame.hasAttribute('data-v40'))return attachFeature40(frame,film,quiet,opt);
 const month=!!config.month, box=month?frame.querySelector('.tm-pages'):frame.querySelector('.jr-media');
 const bar=month?null:frame.querySelector('.jr-playbar'),btn=frame.querySelector(month?'.tx-auto':'.jr-toggle');
 const clock=Array.from(frame.querySelectorAll(month?'.jr-month-time':'.jr-clock'));
 const progress=frame.querySelector('.jr-line i'),cut=frame.querySelector('.jr-cut');
 const labels=month?[]:JSON.parse(frame.dataset.cuts),length=month?18:+frame.dataset.span;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 let alive=true,visible=false,wants=!quiet()&&!frame.hasAttribute('data-first-manual'),explicit=false,blocked=false,broken=false,seen=false,raf=0,timer=0,io,epoch=0,last=-1,stamp='',pending=null;
 const time=s=>'0:'+String(Math.max(0,Math.floor(s))).padStart(2,'0');
 const tick=()=>{if(!alive||broken)return;const d=film.duration>0&&isFinite(film.duration)?film.duration:length,t=pending??film.currentTime??0;
  const str=time(t)+' / '+time(d);if(str!==stamp){clock.forEach(c=>c.textContent=str);stamp=str}
  if(progress)progress.style.transform='scaleX('+Math.max(.005,Math.min(1,t/d))+')';
  const k=month?Math.floor((t+11/30)/3)%6:film.loop?Math.floor((t+.35)*labels.length/d)%labels.length:Math.min(labels.length-1,Math.floor((t+.35)*labels.length/d));
  if(k!==last){last=k;frame.dataset.shot=String(k);if(month)config.show(k);else cut.textContent=labels[k]}
 };
 const state=()=>{const paused=film.paused||!wants||blocked;btn.dataset.paused=String(paused);const verb=paused?'재생':'일시정지';btn.setAttribute('aria-label',(month?'한약 조제':btn.dataset.name)+' 영상 '+verb);if(month){btn.textContent='영상 '+verb;frame.querySelector('.tx-say').setAttribute('aria-live',paused?'polite':'off')}else btn.querySelector('span').textContent=verb};
 const loop=()=>{if(!alive||broken||film.paused)return;tick();raf=requestAnimationFrame(loop)};
 const stop=()=>{epoch++;film.pause();cancelAnimationFrame(raf);if(alive&&!broken)state()};
 const entered=month?afterScroll(()=>sync(),opt):()=>true;
 const sync=()=>{if(!alive||broken)return;if((month&&!explicit&&!entered())||!visible||document.hidden||!wants||blocked||(!explicit&&quiet())){stop();return}if(!film.paused)return;
   const token=++epoch;film.muted=true;const rejected=err=>{if(!alive||token!==epoch||err?.name==='AbortError'||broken)return;blocked=true;stop();state()};try{loadFilm(film);film.play()?.catch(rejected)}catch(e){rejected(e)}
 };
 function adjust(){if(pending===null||!film.readyState)return;const t=pending;pending=null;try{film.currentTime=t}catch{pending=t}}
 const setPos=i=>{if(!alive||broken)return;pending=i*3;last=i;frame.dataset.shot=String(i);adjust();tick()};
 const halt=()=>{clearTimeout(timer);wants=false;explicit=false;stop()};
 const reset=()=>{if(!alive||broken)return;explicit=false;blocked=false;clearTimeout(timer);wants=!quiet()&&!frame.hasAttribute('data-first-manual')&&!frame.hasAttribute('data-user-pause');sync();state()};
 const fail=()=>{if(!alive||broken)return;broken=true;clearTimeout(timer);io?.disconnect();stop();film.hidden=true;delete frame.dataset.frame;delete frame.dataset.filming;delete frame.dataset.shot;if(bar)bar.hidden=true;btn.hidden=true;clock.forEach(x=>x.textContent='');config.onFailure?.()};
 if(bar)bar.hidden=false;btn.hidden=false;frame.dataset.managed='';film.controls=false;film.muted=true;film.defaultMuted=true;film.playsInline=true;film.disableRemotePlayback=true;film.disablePictureInPicture=true;
 const manualStart=()=>{if(broken||!alive)return;clearTimeout(timer);delete frame.dataset.userPause;explicit=true;wants=true;blocked=false;visible=true;adjust();sync();state()};
 btn.addEventListener('click',()=>{if(broken||!alive)return;if(!film.paused&&wants){frame.dataset.userPause='';halt()}else manualStart()},opt);
 if(!film.loop)film.addEventListener('ended',()=>{wants=false;explicit=false;stop();tick();state()},opt);
 film.addEventListener('loadedmetadata',()=>{adjust();tick()},opt);
 film.addEventListener('error',fail,opt);
 film.addEventListener('playing',()=>{if(broken||!alive||!visible||!wants||document.hidden){stop();return}seen=true;blocked=false;frame.dataset.frame='';if(month)frame.dataset.filming='';state();cancelAnimationFrame(raf);loop()},opt);
 film.addEventListener('pause',()=>{if(alive&&!broken){cancelAnimationFrame(raf);state();tick()}},opt);
 film.addEventListener('timeupdate',tick,opt);film.addEventListener('seeked',()=>{if(!alive||broken)return;if(month&&seen&&wants)frame.dataset.filming='';tick()},opt);
 const check=()=>{if(!document.hidden)sync();else stop()};
 document.addEventListener('visibilitychange',check,opt);window.addEventListener('pagehide',stop,opt);window.addEventListener('pageshow',sync,opt);
 reduce.addEventListener('change',reset,opt);document.addEventListener('film-motion-change',reset,opt);
 if('IntersectionObserver'in window){io=new IntersectionObserver(events=>{const e=events[events.length-1];visible=e.isIntersecting&&e.intersectionRatio>=(month ? .12 : .28);sync()},{threshold:[0,.12,.28,.75],rootMargin:'-64px 0px 0px 0px'});io.observe(box)}
 state();tick();if(film.error)fail();
 return {halt,setPos,manualStart,get broken(){return broken},
  hold(){if(broken)return;halt();delete frame.dataset.filming},
  resumeLater(){if(quiet()||frame.hasAttribute('data-user-pause')||broken)return;clearTimeout(timer);timer=setTimeout(()=>{if(alive&&!broken&&!quiet()&&!frame.hasAttribute('data-user-pause')){wants=true;blocked=false;sync()}},5000)},
  release(){alive=false;io?.disconnect();clearTimeout(timer);stop();delete frame.dataset.filming;delete frame.dataset.managed;delete frame.dataset.frame;delete frame.dataset.shot;film.controls=!month;if(bar)bar.hidden=true;btn.hidden=true}
 };
}
function bindMonthFilm(root,quiet,opt){
 const album=root.querySelector('.tm-album');if(!album)return ()=>{};
 const stage=album.querySelector('.tm-reel'),slides=Array.from(stage.children),links=Array.from(album.querySelectorAll('.tm-months a'));
 const v=album.querySelector('.jr-month-film video'),prev=album.querySelector('.tx-prev'),next=album.querySelector('.tx-next'),meter=album.querySelector('.tx-say');
 if(!v||!v.canPlayType('video/mp4')||links.length!==6||slides.length!==6)return bindGallery(root,quiet,opt);
 const ctl=new AbortController(),ev={signal:ctl.signal};let retired=false,index=0,gone=false,drag=null,suppress=false,cleanup=null,resize=0,act;
 const norm=i=>(i+6)%6;
 function show(i){if(retired||gone||drag?.moved)return;index=norm(i);const name=links[index].textContent;album.dataset.month=slides[index].id.slice(8);
  slides.forEach((s,k)=>{if(k===index){s.removeAttribute('inert');links[k].setAttribute('aria-current','true')}else{s.setAttribute('inert','');links[k].removeAttribute('aria-current')}});
  const w=stage.clientWidth;stage.scrollTo({left:w*index,behavior:'instant'});meter.textContent=name+' 조제 기록';
 }
 const degrade=()=>{if(gone||retired)return;retired=true;ctl.abort();cancelAnimationFrame(resize);stage.removeAttribute('data-dragging');stage.scrollLeft=0;album.dataset.stills='';cleanup=bindGallery(root,quiet,opt)};
 for(const item of slides){const pic=item.querySelector('img');const fallback=()=>{if(!pic.parentElement.querySelector('.tx-fallback')){pic.hidden=true;const t=document.createElement('span');t.className='tx-fallback';t.textContent='이번 달 조제 기록을 본점 블로그에서 보기';pic.after(t)}};pic.addEventListener('error',fallback,ev);pic.addEventListener('load',()=>{pic.hidden=false;pic.parentElement.querySelector('.tx-fallback')?.remove()},ev);if(pic.complete&&!pic.naturalWidth)fallback()}
 prev.hidden=next.hidden=false;act=attachJournal(album,v,quiet,ev,{month:true,show,onFailure:degrade});
 const jump=(i,resume=false)=>{if(retired)return;act.hold();show(i);act.setPos(index);if(resume)act.resumeLater()};
 function step(e,n){e.preventDefault();jump(n,e.detail!==0)}
 links.forEach((a,i)=>a.addEventListener('click',e=>step(e,i),ev));prev.addEventListener('click',e=>step(e,index-1),ev);next.addEventListener('click',e=>step(e,index+1),ev);
 const keys=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;let n=norm(e.key==='Home'?0:e.key==='End'?5:index+(e.key==='ArrowLeft'?-1:1));e.preventDefault();jump(n);if(links.includes(e.target))links[n].focus({preventScroll:true});else if(e.target!==stage)stage.focus({preventScroll:true})};
 stage.addEventListener('keydown',keys,ev);album.querySelector('.tm-months').addEventListener('keydown',keys,ev);
 album.addEventListener('focusin',e=>{if(e.target!==album.querySelector('.tx-auto')&&e.target.matches(':focus-visible'))act.halt()},ev);
 stage.addEventListener('dragstart',e=>e.preventDefault(),ev);
 stage.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary)return;suppress=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:index,moved:false,was:!v.paused};act.halt()},ev);
 stage.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved){if(Math.max(Math.abs(dx),Math.abs(dy))<9)return;if(Math.abs(dx)<=Math.abs(dy)){suppress=true;return}drag.moved=true;suppress=true;act.hold();stage.setPointerCapture(e.pointerId);stage.dataset.dragging=''}if(e.cancelable)e.preventDefault();stage.scrollLeft=drag.start*stage.clientWidth-dx},ev);
 const end=(e,cancel)=>{if(!drag||e.pointerId!==drag.id)return;let p=drag;drag=null;if(p.moved){stage.removeAttribute('data-dragging');const dx=e.clientX-p.x;let shift=cancel||Math.abs(dx)<Math.min(50,stage.clientWidth*.14)?0:dx<0?1:-1;jump(p.start+shift,true)}else if(p.was)act.resumeLater();if(stage.hasPointerCapture?.(p.id))stage.releasePointerCapture(p.id)};
 window.addEventListener('pointerup',e=>end(e,false),ev);window.addEventListener('pointercancel',e=>end(e,true),ev);stage.addEventListener('lostpointercapture',e=>{if(e.target===stage)end(e,true)},ev);
 stage.addEventListener('click',e=>{if(e.detail&&suppress){suppress=false;e.preventDefault();e.stopPropagation()}},{...ev,capture:true});
 let wheelStamp=-1000;stage.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();if(performance.now()-wheelStamp<400)return;wheelStamp=performance.now();jump(index+(e.deltaX>0?1:-1),true)},{...ev,passive:false});
 window.addEventListener('resize',()=>{cancelAnimationFrame(resize);resize=requestAnimationFrame(()=>show(index))},ev);
 const deep=()=>{let target=location.hash.match(/#monthly-(\d+)$/);if(!target)return;const j=slides.findIndex(s=>s.id==='monthly-'+target[1]);if(j>=0)jump(j)};window.addEventListener('hashchange',deep,ev);deep();
 return ()=>{gone=true;cancelAnimationFrame(resize);ctl.abort();act.release();cleanup?.();slides.forEach(s=>s.removeAttribute('inert'));stage.removeAttribute('data-dragging');prev.hidden=next.hidden=true};
}

