(()=>{
const el=id=>document.getElementById(id),panel=el('orbit'),trigger=el('menuButton'),veil=el('veil'),items=[...panel.querySelectorAll('button,a')]
const motion=document.querySelector('[data-jump=pause]')
function setMotion(off){
 document.body.classList.toggle('paused',off)
 motion.querySelector('span').textContent=off?'Resume motion':'Pause motion'
 motion.querySelector('path').setAttribute('d',off?'M6 4l13 8-13 8z':'M8 5v14M16 5v14')
 try{localStorage.setItem('pauseSignals',off?'1':'0')}catch{}
}
try{setMotion(localStorage.getItem('pauseSignals')==='1')}catch{}
if(matchMedia('(prefers-reduced-motion: reduce)').matches){
 motion.querySelector('span').textContent='Motion reduced'
 motion.disabled=true
 items.splice(items.indexOf(motion),1)
}
const updateProgress=()=>{
 const t=el('rate').textContent,v=parseFloat(t)
 if(!Number.isFinite(v))return
 el('percent').textContent=t
 el('progress').style.setProperty('--done',v+'%')
}
new MutationObserver(updateProgress).observe(el('rate'),{childList:true,subtree:true,characterData:true})
updateProgress()
const entries=Array.from(el('calcRows').querySelectorAll('input'))
function estimate(){
 let sum=0,invalid=false
 for(const field of entries){
  const ok=field.validity.valid
  field.setAttribute('aria-invalid',String(!ok))
  if(!ok)invalid=true
  else sum+=Number(field.value)*Number(field.dataset.weight)/Number(field.max)
 }
 el('estTotal').querySelector('output').textContent=invalid?'Check range':Math.round(Number(sum.toFixed(8)))+' / 100'
}
el('calcRows').oninput=estimate
el('resetCalc').onclick=()=>{entries.forEach(e=>e.value='');estimate();entries[0].focus()}
el('closeCalc').onclick=()=>el('estimate').close()
el('estimate').onclose=()=>{entries.forEach(e=>e.value='');estimate()}

const choices=[...panel.querySelectorAll('button,a')]
function aim(i){
 panel.style.setProperty('--distance',[.098,.266,.44,.617][i]*100+'%')
 panel.style.setProperty('--ink',['#75f3dc','#8bbcff','#bda4ff','#ffbc99'][i])
 panel.style.setProperty('--spotX',[45,86,145,234][i]+'px')
 panel.style.setProperty('--spotY',[55,142,222,292][i]+'px')
}
choices.forEach((el,i)=>{
 el.style.setProperty('--order',i)
 el.addEventListener('pointerenter',()=>aim(i))
 el.addEventListener('focus',()=>aim(i))
})
panel.addEventListener('pointerleave',()=>aim(Math.max(0,choices.indexOf(document.activeElement))))
function toggle(open,focus=true){
 panel.hidden=veil.hidden=!open
 if(open)aim(0)
 document.body.classList.toggle('menuOpen',open)
 trigger.setAttribute('aria-expanded',String(open))
 trigger.querySelector('span').textContent=open?'Close':'Menu'
 if(focus)(open?items[0]:trigger).focus({preventScroll:true})
}
trigger.onclick=()=>toggle(panel.hidden)
veil.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{
 if(panel.hidden)return
 const all=[trigger,...items],index=all.indexOf(document.activeElement)
 if(e.key==='Escape'){e.preventDefault();toggle(false);return}
 if(!['ArrowDown','ArrowUp','Tab','Home','End'].includes(e.key))return
 e.preventDefault()
 const next=e.key==='Home'?1:e.key==='End'?all.length-1:(index+(e.key==='ArrowUp'||e.shiftKey?-1:1)+all.length)%all.length
 all[next].focus({preventScroll:true})
})
for(const item of items)item.addEventListener('click',()=>{
 const jump=item.dataset.jump
 toggle(false)
 if(jump==='estimate')el('estimate').showModal()
 else if(jump==='pause')setMotion(!document.body.classList.contains('paused'))
 else if(jump)el(jump).click()
})
new MutationObserver(()=>{if(!panel.hidden&&!document.body.classList.contains('guest'))toggle(false,false)}).observe(document.body,{attributes:true,attributeFilter:['class']})
for(const b of document.querySelectorAll('#studentSubmit,#menuButton,#lock,#studentOpen,#studentGate .field')){
 b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--px',(e.clientX-r.left)+'px');b.style.setProperty('--py',(e.clientY-r.top)+'px')})
}
})()
