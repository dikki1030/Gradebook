const fx=(()=>{
 const doc=document,body=doc.body,q=s=>doc.querySelector(s),all=s=>[...doc.querySelectorAll(s)]
 const calm=()=>body.classList.contains('paused')||matchMedia('(prefers-reduced-motion: reduce)').matches
 const animate=(e,k,d=400)=>!calm()&&e?.animate(k,{duration:d,easing:'ease-out'})
 const el=(tag,c,parent=body)=>{let e=doc.createElement(tag);e.className=c;parent.append(e);return e}
 const svg=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+d+'"/></svg>'
 const tick='M4 12l5 5L20 6',arrows='M20 10A8 8 0 0 0 5 7M5 3v5h5M4 14a8 8 0 0 0 15 3m0 4v-5h-5'
 const template=q("header .msd").cloneNode(true),signature=()=>template.cloneNode(true)
 function draw(mark){
  if(mark.getAnimations({subtree:true}).length)return;mark.replaceChildren(...signature().childNodes)
  if(calm())return
  const path=mark.querySelector('path')
  if(!path)return
  const parts=path.getAttribute('d').match(/M[^M]+/g)
  path.remove()
  parts.forEach((d,i)=>{
   let a=path.cloneNode();a.setAttribute('d',d);mark.append(a)
   const length=a.getTotalLength()
   a.animate([{strokeDasharray:length+'px',strokeDashoffset:length},{strokeDasharray:length+'px',strokeDashoffset:0}],{duration:[310,390,290,110][i],delay:[0,390,860,1150][i],fill:'backwards'})
   const shine=a.cloneNode();mark.append(shine);shine.style.cssText="stroke:var(--glint);stroke-width:12;filter:drop-shadow(0 0 5px currentColor);opacity:0"
   shine.animate([{opacity:1,strokeDasharray:'38 '+length,strokeDashoffset:38},{opacity:1,strokeDasharray:'38 '+length,strokeDashoffset:-length}],{delay:1330+i*145,duration:435}).onfinish=()=>shine.remove()
  })
  mark.querySelectorAll("circle").forEach((dot,i)=>{dot.style.cssText="transform-box:fill-box;transform-origin:center";dot.animate([{opacity:0,scale:0},{opacity:1,scale:2.1},{opacity:1,scale:1}],{duration:285,delay:300+i*480,fill:"backwards"})})
 }
 const logo=q("header .msd"),foot=signature();$("bottom").lastElementChild.append(foot);draw(logo);for(const m of [logo,foot]){m.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")draw(m)});m.addEventListener("click",()=>draw(m))}
 const visible=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return
  visible.unobserve(target)
  if(target===foot)draw(foot)
  else{animate(target,[{opacity:.4,translate:'0 12px'},{opacity:1,translate:'0 0'}])
  target.querySelectorAll('.mark').forEach((a,i)=>{if(!calm())a.animate([{opacity:.45,scale:'.92'},{opacity:1,scale:'1'}],{duration:230,delay:i*55,fill:'backwards'})})}
 }))
 visible.observe(foot)
 if(!calm()){
  all('.word>span').forEach((e,i)=>{
   
   const bits=el('span','binary',e);bits.textContent=String(i%2)
   e.style.position='relative'
   const real=e.firstChild, glyph=el('span','letterform',e);glyph.append(real)
   const duration=450+(i%12)*65
   glyph.animate([{opacity:0},{opacity:0,offset:.86},{opacity:1}],duration)
   bits.animate([{opacity:1},{opacity:1,offset:.8},{opacity:0}],duration).onfinish=()=>{bits.remove();glyph.replaceWith(real)}
  })
  ;['socket','board','lid'].forEach((id,i)=>$(id).animate([{opacity:0,translate:'0 -70px'},{opacity:1,translate:'0 0'}],{delay:i*235,duration:650,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'}))
 }
 function startupTone(){doc.removeEventListener('pointerdown',startupTone);doc.removeEventListener('keydown',startupTone);if($('sound').ariaPressed==='true'&&body.classList.contains('guest'))pulse.calc([[330,0,.27,.055],[494,.075,.3,.04],[659,.15,.38,.043]])}
 doc.addEventListener('pointerdown',startupTone);doc.addEventListener('keydown',startupTone)
 const meter=el('div','bits',$('studentGate'));q('.entry').after(meter);meter.setAttribute('aria-hidden','true');meter.innerHTML='<i></i>'.repeat(10)
 $('calcRows').addEventListener('input',e=>flash(e.target,'#689fff66'))
 const bot=el('div','pal');bot.setAttribute('aria-hidden','true')
 bot.innerHTML='<svg viewBox="0 0 76 70" fill="none" stroke="currentColor" stroke-width="3.7" stroke-linecap="round"><path d="M19 5v9M31 5v9M43 5v9M55 5v9M19 55v9M31 55v9M43 55v9M55 55v9M4 24h8M4 35h8M4 46h8M62 24h8M62 35h8M62 46h8"/><rect x="11" y="12" width="51" height="45" rx="13" fill="var(--panel)"/><g class="pupils"><path d="M25 28v5m22-5v5"/></g><path class="smile" d="M29 41q7 8 15 0"/><g class="lens"><circle cx="49" cy="30" r="11" fill="#86dcff33"/><path d="M57 38l12 13"/></g><path class="hand" d="M62 45q12-3 9-21m-5 5 5 4 4-6"/></svg>'
 let timer
 function react(state,host,ms=0){
  clearTimeout(timer);host.append(bot);bot.className='pal '+state
  bot.querySelector('.smile').setAttribute('d',state==='oops'?'M28 45q3-8 8-3t9-3':'M29 41q7 8 15 0')
  if(ms)timer=setTimeout(()=>{if(body.classList.contains('guest'))react('idle',q('#studentGate label'));else bot.remove()},ms)
 }
 react('idle',q('#studentGate label'))
 function typing(){
  const n=$('studentText').value.replace(/[\s-]/g,'').length
  ;[...meter.children].forEach((e,i)=>e.classList.toggle('lit',i<n))
  bot.style.setProperty('--look',(n-5)*.85+'px')
  if(n)react('watch',q('#studentGate label'))
 }
 $('studentText').addEventListener('input',typing)
 $('query').addEventListener('input',()=>{if(body.classList.contains('reader')&&!q('.identity'))react('look',q('.search'),1400)})
 const signal=el('div','depth')
 function scroll(){
  const v=Math.min(1,Math.max(0,scrollY/Math.max(1,doc.documentElement.scrollHeight-innerHeight)))
  signal.style.transform='scaleX('+v+')'
  body.style.setProperty('--depth',calm()?0:v)
  all('.etch svg').forEach((a,i)=>a.classList.toggle('liveWire',i%5<5*v))
 }
 addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);scroll()
 const replaceIcon=(id,d)=>$(id).querySelector('svg')?.replaceWith(document.createRange().createContextualFragment(svg(d)))
 replaceIcon('pending','M5 3h14M5 21h14M7 3c0 8 10 10 10 18M17 3c0 8-10 10-10 18M9 18h6')
 replaceIcon('rules','M12 3v18M6 21h12M3 7h18M6 7l-4 9h8L6 7m12 0-4 9h8l-4-9')
 const wave=el('i','freq',$('sound'));wave.innerHTML='<b></b>'.repeat(5)
 for(const id of ['day','night'])$(id).onclick=e=>{
  const light=id==='day'
  if(calm()||!doc.startViewTransition||light===body.classList.contains('daylight'))return theme(light)
  const box=$(id).getBoundingClientRect(),x=box.x+box.width/2,y=box.y+box.height/2
  doc.documentElement.style.setProperty('--origin',x+'px '+y+'px')
  const sun=el('div','sunMoon')
  sun.style.left=x+'px';sun.style.top=y+'px'
  sun.innerHTML='<i></i>'
  sun.classList.add(light?'becomeSun':'becomeMoon')
  setTimeout(()=>sun.remove(),710)
  const tr=doc.startViewTransition(()=>theme(light))
  tr.ready.catch(()=>{})
  tr.finished.then(()=>animate($(id).querySelector('svg'),[{transform:'rotate(-110deg) scale(.45)'},{transform:'none'}]))
 }
 const tip=el('div','mathTip');tip.hidden=true;tip.id='mathTip';tip.setAttribute('role','tooltip')
 let current,pinned
 function close(){tip.hidden=true;current?.classList.remove('expanded');current?.removeAttribute('aria-describedby');current=null;pinned=false}
 function reveal(a){
  if(current===a)return
  close();current=a;a.classList.add('expanded')
  const i=+a.dataset.index,v=a.dataset.value,m=max(i),amt=v===''?'Pending':(+v*w[i]/m).toFixed(2)+' / '+w[i].toFixed(2)
  tip.innerHTML='<strong>'+labels[i]+'</strong><div>Score <b>'+(v===''?'Pending':v+' / '+m)+'</b></div><div>Weight <b>'+w[i]+'%</b></div><div>Contribution <b>'+amt+'</b></div>'
  a.setAttribute('aria-describedby',tip.id);tip.hidden=false
  const r=a.getBoundingClientRect()
  tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,r.x+r.width/2-tip.offsetWidth/2))+'px'
  tip.style.top=(r.y>tip.offsetHeight+14?r.y-tip.offsetHeight-10:r.bottom+9)+'px'
  animate(tip,[{opacity:0,scale:'.92'},{opacity:1,scale:'1'}],160)
 }
 const mark=e=>e.target.closest('.mark[data-index]')
 doc.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'&&mark(e)&&!pinned)reveal(mark(e))})
 doc.addEventListener('pointerout',e=>{if(!pinned&&current&&e.pointerType==='mouse'&&!current.contains(e.relatedTarget)&&current.contains(e.target))close()})
 doc.addEventListener('click',e=>{let a=mark(e);if(!a||a===current&&pinned)return close();reveal(a);pinned=true})
 doc.addEventListener('focusin',e=>{if(mark(e))reveal(mark(e));else close()})
 doc.addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Tab')close();if(mark(e)&&['Enter',' '].includes(e.key)){e.preventDefault();mark(e).click()}})
 addEventListener('scroll',()=>{if(!pinned||!current)return close();const a=current,r=a.getBoundingClientRect();close();if(r.top>0&&r.bottom<innerHeight){reveal(a);pinned=true}});addEventListener('resize',close)
 new MutationObserver(()=>{if(!current?.isConnected)close();scroll()}).observe($('match'),{childList:true})
 const skeleton=el('div','skeleton',$('studentGate'));skeleton.hidden=true;skeleton.innerHTML='<i></i>'.repeat(5);skeleton.setAttribute('role','status');skeleton.setAttribute('aria-label','Retrieving grades')
 const progress=el('progress','excel',$('load').parentElement);progress.hidden=true;progress.setAttribute('aria-label','Workbook rows processed')
 const arrow=$('studentSubmit').querySelector('svg').outerHTML
 const status=$('status')
 new MutationObserver(()=>{
  let value=status.textContent
  status.dataset.state=value==='Saving…'?'saving':value==='Saved online'?'saved':''
 }).observe(status,{childList:true})
 let rt
 const flash=(a,color)=>animate(a,[{background:color,boxShadow:'inset 0 0 0 2px '+color},{background:'transparent',boxShadow:'none'}],930)
 const check=()=>{const a=el('div','verified');a.innerHTML=svg(tick);a.setAttribute('role','status');a.setAttribute('aria-label','Signed in');setTimeout(()=>a.remove(),950)}
 function door(){
  for(const a of [$('studentOpen'),$('lock')])if(a.textContent==='Sign out'&&!a.querySelector('svg'))a.insertAdjacentHTML('afterbegin',svg('M4 21V3h14v18H4M4 3l9 3v13l-9 2m6-9h.1'))
 }
 new MutationObserver(door).observe(body,{attributes:true,attributeFilter:['class']})
 return {
  signature,writeSign:draw,
  cards(done){close();all('.band').forEach(a=>visible.observe(a));animate(q('.identity'),[{opacity:.3,translate:'0 -7px'},{opacity:1,translate:'none'}]);if(done)react('win',q('.search'),1550);else react('look',q('.search'),900)},
  loading(b){skeleton.hidden=!b;$('studentGate').setAttribute('aria-busy',b);$('studentSubmit').querySelector('svg').outerHTML=b?svg(icons.chip):arrow;if(!b)meter.querySelectorAll('i').forEach(i=>i.classList.remove('lit'))},
  success(){check();react('win',q('.search'),1500)},
  fail(){react('oops',q('#studentGate label'),1650);animate(q('.entry'),[{translate:'0'},{translate:'-5px',filter:'drop-shadow(0 0 6px orange)'},{translate:'5px'},{translate:'-2px'},{translate:'0'}])},
  refresh(state){clearTimeout(rt);const b=$('checknow');b.innerHTML=svg(state==='done'?tick:arrows)+' Refresh';b.classList.toggle('rotor',state==='busy');if(state==='done')rt=setTimeout(()=>this.refresh(''),1350)},
  cell(e){flash(e,'#49d9c17a')},
  undo(list){for(const [j,i] of list)flash(q('input[data-j="'+j+'"][data-i="'+i+'"]'),'#bc92ff99')},
  importing(){progress.hidden=false;$('load').disabled=true},
  progress(n,total){progress.max=total;progress.value=n;progress.title=n+' / '+total+' rows';return new Promise(resolve=>setTimeout(resolve,16))},
  finish(){progress.hidden=true;$('load').disabled=false},
  fold(){const a=$('export').querySelector('svg');if(!a)return;replaceIcon('export','M5 2h9l5 5v15H5zM14 2v6h5');animate(q('#export svg'),[{transform:'rotateY(0deg)'},{transform:'rotateY(90deg)'}],260);setTimeout(()=>replaceIcon('export',icons.down),260)},
  bye(){try{sessionStorage.setItem("departureOnce","1")}catch{} location.reload()}
 }
})()
