const sequence=(()=>{
 const box=document.createElement('dialog')
 box.className='linkScreen dock'
 box.setAttribute('aria-labelledby','linkTitle')
 const paths=['M203 199H151L110 158H31','M188 222H105L81 198H3','M188 246H42','M208 265H133L93 305H14','M228 285H190L145 330H78']
 const wires=paths.map((d,i)=>'<path d="'+d+'" pathLength="1" style="--i:'+i+'"/>').join('')
 const row=Array.from({length:9},(_,i)=>'<path transform="translate('+(i*12)+' '+(i*6)+')" d="M177 246v15l5 2.5v-15Z"/>').join('')
 box.innerHTML=`<div class="station">
 <small>CSE 3259 &nbsp; / &nbsp; COMPUTER ORGANIZATION</small>
 <svg viewBox="0 0 600 365" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
 <defs>
 <linearGradient id="rimD" x2="1" y2="1"><stop stop-color="#c3faff"/><stop offset=".45" stop-color="#69a3ff"/><stop offset="1" stop-color="#9a67ff"/></linearGradient>
 <linearGradient id="dieD" x2=".75" y2="1"><stop stop-color="#485785"/><stop offset="1" stop-color="#141b37"/></linearGradient>
 <linearGradient id="deepD" x2=".2" y2="1"><stop stop-color="#02091a"/><stop offset="1" stop-color="#273956"/></linearGradient>
 <g id="halfD"><g fill="none" stroke="currentColor" stroke-width="2" opacity=".23">${wires}</g><g fill="none" class="currentD" stroke-width="3">${wires}</g></g>
 <path id="silD" d="M170 235Q160 230 170 225L290 165Q300 160 310 165L430 225Q440 230 430 235L310 295Q300 300 290 295Z"/>
 </defs>
 <use href="#halfD"/><use href="#halfD" transform="translate(600) scale(-1 1)"/>
 <g class="device">
 <path fill="var(--side)" d="M115 230V251Q115 263 133 272L280 345Q300 355 320 345L467 272Q485 263 485 251V230Z"/>
 <path fill="var(--surface)" stroke="var(--edge)" stroke-width="2" d="M127 242Q102 230 127 218L280 142Q300 132 320 142L473 218Q498 230 473 242L320 318Q300 328 280 318Z"/>
 <use href="#silD" transform="translate(300 230) scale(1.12) translate(-300 -230)" fill="url(#deepD)" stroke="var(--edge)" stroke-width="3"/>
 <use href="#silD" fill="#141f39" stroke="#728dba" stroke-width="3" stroke-dasharray="3 9"/>
 <path d="M207 230L300 184 393 230 300 276Z" fill="#091529" stroke="#46678a" stroke-width="2"/>
 <path d="M233 230L300 197 367 230 300 263Z" fill="none" stroke="#e8bc75" stroke-width="9" stroke-dasharray="2 8"/>
 <path class="ledD" d="M331 326l34-17" stroke="#76ffe0" stroke-width="5"/>
 </g>
 <g class="cartridge">
 <g fill="#ffd68d">${row}<g transform="translate(600) scale(-1 1)">${row}</g></g>
 <use href="#silD" y="14" fill="#28235e" stroke="#8d8bfb" stroke-width="2"/>
 <use href="#silD" y="6" fill="#42478e" stroke="#9ab5ff" stroke-width="2"/>
 <use href="#silD" fill="url(#rimD)" stroke="#d1faff" stroke-width="2"/>
 <use href="#silD" transform="translate(300 230) scale(.76) translate(-300 -230)" fill="url(#dieD)" stroke="#cae8ff" stroke-width="2"/>
 <g fill="none" stroke="#87ffe3" stroke-width="8" transform="translate(300 230) rotate(-26) skewX(27) scale(1 .75)">
 <path class="eyesD" d="M-24 -18v12 M24 -18v12"/><path class="moodD" d="M-21 11 Q0 36 21 11"/></g>
 <circle cx="190" cy="230" r="4" fill="#fff"/>
 </g></svg>
 <div class="readD"><h2 id="linkTitle" role="status">Opening gradebook</h2><strong aria-hidden="true">0%</strong></div>
 <div class="groove"><div></div></div>
 </div>`
 document.body.append(box)
 const title=box.querySelector('h2'),number=box.querySelector('strong'),fill=box.querySelector('.groove div')
 let abort
 const reduced=()=>document.body.classList.contains('paused')||matchMedia('(prefers-reduced-motion:reduce)').matches
 const wait=t=>new Promise(r=>setTimeout(r,t))
 box.oncancel=e=>{e.preventDefault();abort?.abort()}
 function paint(v){number.textContent=v+'%';fill.style.width=v+'%'}
 return {async enter(request){
  const still=reduced()
  box.classList.toggle('still',still);box.classList.remove('connected','land')
  title.textContent='Opening gradebook';paint(0)
  abort=new AbortController()
  const limit=setTimeout(()=>abort?.abort(),20000)
  box.showModal()
  const start=performance.now()
  let id,percent=0
  function run(){
   const ms=Math.max(0,performance.now()-start-100)
   percent=Math.floor(Math.min(91,ms*.058,76+15*(1-Math.exp(-Math.max(0,ms-1310)/1800))))
   paint(percent);id=requestAnimationFrame(run)
  }
  if(!still)run()
  try{
   const result=await request(abort.signal)
   if(!result.directory||!result.rows||result.rows.some(([id])=>!result.directory[id]))throw Error()
   if(!still)await wait(Math.max(0,1280-(performance.now()-start)))
   if(abort.signal.aborted)throw Error('cancelled')
   cancelAnimationFrame(id)
   box.classList.add('land')
   if(!still){
    const at=performance.now(),from=percent
    while(performance.now()-at<500){paint(Math.min(99,Math.floor(from+(100-from)*(performance.now()-at)/500)));await wait(17)}
   }
   if(abort.signal.aborted)throw Error('cancelled')
   paint(100);box.classList.add('connected');title.textContent='Gradebook ready'
   await wait(still?220:360)
   if(abort.signal.aborted)throw Error('cancelled')
   return result
  }finally{clearTimeout(limit);cancelAnimationFrame(id);abort=null;box.close()}
 }}
})()
;(()=>{
 const field=document.querySelector('label.search')
 const lens=field.querySelector('svg path')
 const magnifier='M17 10 C17 19 3 19 3 10 C3 1 17 1 17 10 L15 15 L21 21'
 const check='M4 12 C6 14 8 16 10 18 C12 16 14 13 16 11 L18 9 L21 5'
 const quiet=()=>document.body.classList.contains('paused')||matchMedia('(prefers-reduced-motion:reduce)').matches
 function trace(){
  const found=!!document.querySelector('#match .identity')
  if(lens)lens.setAttribute('d',found?check:magnifier)
  field.classList.toggle('matched',found)
  if(quiet())return
  document.querySelectorAll('#match .die path[opacity],#match .band .meter').forEach((p,i)=>{
   if(p.tagName==='path'){
    p.setAttribute('pathLength','1')
    p.animate([{strokeDasharray:'1',strokeDashoffset:1,opacity:.9},{strokeDasharray:'1',strokeDashoffset:0,opacity:.22}],{duration:850,delay:(i%5)*65,fill:'backwards'})
   }else p.animate([{clipPath:'inset(-6px 100% -6px -6px)'},{clipPath:'inset(-6px -6px -6px -6px)'}],{duration:550,delay:90*i,fill:'backwards'})
  })
 }
 new MutationObserver(trace).observe(document.getElementById('match'),{childList:true})
 document.querySelectorAll('.etch .lineart path:not(.signal)').forEach((p,i)=>{
  if(quiet())return
  const n=p.getTotalLength()
  p.animate([{strokeDasharray:n+'px',strokeDashoffset:n,opacity:1},{strokeDasharray:n+'px',strokeDashoffset:0,opacity:.4}],{duration:940,delay:i%4*120,fill:'backwards'})
 })
})()
// Route a single signal from the processor to the search control.
function guideSearch(){
 const chip=document.querySelector('.finder .silicon'),field=document.querySelector('.reader .search')
 if(!field||!chip||document.body.classList.contains('paused')||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const a=chip.getBoundingClientRect(),b=field.getBoundingClientRect()
 if(!a.width||b.bottom<0||b.top>innerHeight)return
 const x=a.x+a.width*.5,y=a.y+a.height*.5,tx=b.x+Math.min(32,b.width*.3),ty=b.bottom
 const h=y-26,k=ty+16,edge=innerWidth>760?Math.min(innerWidth-10,b.right+12):Math.max(7,b.left-8)
 const layer=document.createElementNS('http://www.w3.org/2000/svg','svg')
 layer.setAttribute('aria-hidden','true')
 layer.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:38;pointer-events:none;overflow:hidden'
 const d='M'+x+' '+y+' V'+h+' H'+edge+' V'+k+' H'+tx+' V'+ty
 layer.innerHTML='<path d="'+d+'" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linejoin="round" pathLength="1" stroke-dasharray="1"/><circle r="3.6" fill="currentColor" style="filter:drop-shadow(0 0 4px #67eaff)"/>'
 document.body.append(layer)
 const path=layer.firstChild,dot=layer.lastChild
 const len=path.getTotalLength(),start=performance.now()
 function frame(now){
  const t=Math.min(1,(now-start)/720),v=t*t*(3-2*t),pt=path.getPointAtLength(len*v)
  if(!field.matches(':focus-within')||document.querySelector('#query').value||document.body.classList.contains('paused')){layer.remove();return}
  dot.setAttribute('cx',pt.x);dot.setAttribute('cy',pt.y)
  path.setAttribute('stroke-dashoffset',1-v);path.style.opacity=.52
  if(t<1)requestAnimationFrame(frame)
  else{
   field.animate([{boxShadow:'0 0 0 2px #62efe6bb'},{boxShadow:'0 0 0 11px #62efe600'}],440)
   layer.animate([{opacity:1},{opacity:0}],220).onfinish=()=>layer.remove()
  }
 }
 frame(start)
}
