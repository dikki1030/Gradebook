;(()=>{
 const id=s=>document.getElementById(s),q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],body=document.body
 const reduced=matchMedia('(prefers-reduced-motion:reduce)'),still=()=>reduced.matches||body.classList.contains('paused')
 const play=(el,frames,duration,delay=0)=>{if(!el||still())return;const anim=el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.2,.7,.24,1)'});anim.id='spark';return anim}
 function make(host,cls,html){
  const node=document.createElement('div');node.className=cls;node.setAttribute('aria-hidden','true');node.innerHTML=html;host.append(node);return node
 }
 function stop(){
  if(!still())return
  document.getAnimations().filter(a=>a.id==='spark').forEach(a=>a.cancel())
  all('.flowTrace,.shreds,.miniRepair').forEach(e=>e.remove())
  resetDepth();resetButton();restoreIcon()
 }
 new MutationObserver(stop).observe(body,{attributes:true,attributeFilter:['class']});reduced.addEventListener('change',stop)
 q('.tools').prepend(id('indicator'))
 const mint='#64ebd5',colors=['#69baff','#b599ff','#ffac70',mint,'#ec90cd']
 const center=el=>{const b=el.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}
 function circuit(coords,ms=550,delay=0,ink=mint){
  if(still()||!coords.length)return
  const d=coords.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ')
  const layer=make(body,'flowTrace','<svg width="100%" height="100%"><path d="'+d+'" stroke="'+ink+'" stroke-width="1.6" opacity=".6" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" fill="none"/></svg><i></i>')
  const tip=layer.lastChild
  tip.style.cssText='offset-path:path("'+d+'");background:'+ink+';color:'+ink
  play(layer.querySelector('path'),[{strokeDashoffset:1},{strokeDashoffset:0}],ms,delay)
  play(tip,[{offsetDistance:'0%'},{offsetDistance:'100%'}],ms,delay)
  play(layer,[{opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.8},{opacity:0}],ms+220,delay)
  setTimeout(()=>layer.remove(),delay+ms+210)
 }
 const cpu=id('chip'),input=id('studentText'),view=id('studentSubmit')
 function bootSignal(){
  if(still()||!body.classList.contains('guest')||!cpu.offsetWidth)return
  const [x,y]=center(q('header .msd')),[u,v]=center(cpu),h=q('header').getBoundingClientRect().bottom
  circuit([[x,y],[x,h-7],[x+7,h],[u-15,h],[u,h+15],[u,v]],1050)
 }
 setTimeout(bootSignal,1270);q('header .brand').addEventListener('click',bootSignal)
 function gateSignal(){
  const [x,y]=center(input),[u,v]=center(cpu),r=input.getBoundingClientRect()
  if(v<y-100)circuit([[r.left,y],[r.left-9,y-9],[r.left-9,v+15],[r.left+6,v],[u,v]])
  else circuit([[x,r.bottom],[x,r.bottom+12],[view.getBoundingClientRect().right+8,r.bottom+12],[u,v+28],[u,v]],580)
 }
 input.addEventListener('input',()=>{if(input.value.replace(/[\s-]/g,'').length===10)gateSignal()})
 const depth=['socket','board','lid'].map(id)
 function resetDepth(){depth.forEach(e=>e.style.removeProperty('translate'))}
 cpu.addEventListener('pointermove',e=>{
  if(still()||e.pointerType==='touch')return
  const [x,y]=center(cpu)
  depth.forEach((el,i)=>el.style.translate=((e.clientX-x)*(i-1)*.055)+'px '+((e.clientY-y)*(i-1)*.07)+'px')
 });cpu.addEventListener('pointerleave',resetDepth)
 function resetButton(){view.style.removeProperty('translate')}
 view.addEventListener('pointermove',e=>{
  if(still()||e.pointerType==='touch')return
  const [x,y]=center(view);view.style.translate=(e.clientX-x)*.055+'px '+(e.clientY-y)*.12+'px'
 });view.addEventListener('pointerleave',resetButton);view.addEventListener('click',resetButton)
 view.insertAdjacentHTML('beforeend','<span class="wireEdge" aria-hidden="true"><svg width="100%" height="100%"><rect x="1" y="1" rx="12" pathLength="1" stroke-dasharray="1" fill="none" stroke="#adfff2" stroke-width="2"/></svg></span>')
 const pal=q('.pal svg')
 pal?.insertAdjacentHTML('beforeend','<g class="palArm"><path d="M58 41Q70 42 70 25"/><circle cx="70" cy="21" r="5" fill="#ffcb78"/></g>')
 play(q('.pal'),[{scale:'.9 .62'},{scale:'1.04 1.2',offset:.56},{scale:'1'}],700,300)
 const portal=make(q('.station'),'jumpRing','<i></i><i></i>')
 const weights=[w.slice(0,5).reduce((a,b)=>a+b),w.slice(5,10).reduce((a,b)=>a+b),...w.slice(10)]
 let offset=0
 const wheel=make(id('info'),'weightWheel','<svg viewBox="0 0 120 120">'+weights.map((n,i)=>{
   const c='<circle cx="60" cy="60" r="50" fill="none" stroke="'+colors[i]+'" stroke-width="13" pathLength="100" stroke-dasharray="'+n+' 100" stroke-dashoffset="'+(-offset)+'" style="--wait:'+offset*8+'ms"/>'
   offset+=n;return c
 }).join('')+'</svg><b>'+offset+'%</b>')
 const breakdown=document.createElement('div');breakdown.className='weightPair';id('weights').before(breakdown);breakdown.append(wheel,id('weights'))
 all('#weights .weights').slice(0,5).forEach((el,i)=>el.style.setProperty('--dot',colors[i]))
 const favicon=q('link[rel=icon][type="image/svg+xml"]'),original=favicon.href
 let iconTimer
 function restoreIcon(){clearInterval(iconTimer);if(favicon.href!==original){favicon.href=original;document.head.append(favicon)}}
 function blinkIcon(){
  if(still())return
  restoreIcon();let frame=0
  iconTimer=setInterval(()=>{
   if(++frame>5||still()){restoreIcon();return}
   const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#102345"/><path d="M7 16l6 6 12-13" fill="none" stroke="'+(frame%2?mint:'#9eaaff')+'" stroke-linecap="round" stroke-width="'+(frame%2?4:2)+'"/></svg>'
   favicon.href='data:image/svg+xml,'+encodeURIComponent(svg);document.head.append(favicon)
  },230)
 }
 function reveal(start){
  const card=q('#match .identity')
  if(!card||still())return
  const b=card.getBoundingClientRect()
  play(card,[{transformOrigin:'0 0',transform:'translate('+(start.x-b.x)+'px,'+(start.y-b.y)+'px) scale('+start.width/b.width+','+start.height/b.height+')',borderRadius:'30px'},{transformOrigin:'0 0',transform:'none'}],470)
  const bands=all('#match .band'),last=q('.earned')
  let t=275
  const coords=[[b.left+10,b.bottom-8]]
  bands.forEach((band,i)=>{
   const r=band.getBoundingClientRect()
   coords.push([b.left+10,r.y+r.height/2])
   play(band,[{opacity:.45,translate:'0 9px',backgroundColor:'#69cfff22'},{opacity:1,translate:'none',backgroundColor:'transparent'}],330,t)
   t+=115
  })
  const [x,y]=center(last)
  if(bands.length){coords.push([b.right-10,coords.at(-1)[1]],[b.right-10,y],[x,y]);circuit(coords,690,300)}
  play(last,[{filter:'brightness(1)'},{filter:'brightness(1.55)',scale:'1.07'},{filter:'brightness(1)',scale:'1'}],460,920)
  blinkIcon()
 }
 id('match').addEventListener('pointermove',e=>{
  const el=e.target.closest('.mark');if(!el||still()||e.pointerType==='touch')return
  const r=el.getBoundingClientRect(),x=(e.clientX-r.x)/r.width,y=(e.clientY-r.y)/r.height
  el.style.setProperty('--rx',(0.5-y)*12+'deg');el.style.setProperty('--ry',(x-.5)*13+'deg');el.style.setProperty('--hx',x*100+'%');el.style.setProperty('--hy',y*100+'%')
 })
 const panel=id('taPanel')
 function bindRating(group,field,label,clear,descriptions){
 const rating=id(field),stars=all(group+' input[type=radio]')
 function rate(n){
  rating.value=n;id(label).textContent=(n?n+' / 5 · ':'')+descriptions[n]
  stars.forEach((s,i)=>{
   s.checked=i+1===n;s.parentElement.classList.toggle('lit',i<n)
   if(i<n)play(s.nextElementSibling,[{scale:'.72',rotate:'-14deg'},{scale:'1.17',rotate:'5deg'},{scale:'1',rotate:'0deg'}],330,i*48)
  })
 }
 stars.forEach((s,i)=>s.onchange=()=>rate(i+1));id(clear).onclick=()=>rate(0)
 }
 bindRating('#fair','taRate','rateLabel','clearStars',['Optional · 1 very unfair to 5 very fair','Very unfair','Somewhat unfair','Neither fair nor unfair','Somewhat fair','Very fair'])
 bindRating('#design','designRate','designLabel','clearDesign',['Optional · 1 poor to 5 excellent','Poor','Below average','Average','Good','Excellent'])
 const stage=id('mailStage')
 panel.addEventListener('close',()=>stage.classList.remove('sent'))
 id('taForm').addEventListener('input',e=>{
  if(e.target.tagName==='TEXTAREA')play(q('.pencil'),[{translate:'0 0'},{translate:'5px -3px'},{translate:'9px 1px'},{translate:'0 0'}],250)
 })
 function thanks(){
  const text=id('taStatus');stage.classList.add('sent');panel.classList.add('delivered')
  text.textContent='Thank you for helping me improve!'
  const sig=fx.signature();sig.setAttribute('aria-label','M.S.D.');text.append(sig);fx.writeSign(sig)
  play(text,[{opacity:0,translate:'0 7px'},{opacity:1,translate:'none'}],300,550)
 }
 panel.addEventListener('close',()=>panel.classList.remove('delivered'))
 id('resetCalc').addEventListener('click',()=>{
  if(still())return
  const scraps=make(id('estimate'),'shreds','<b></b>'.repeat(16))
  ;[...scraps.children].forEach((s,i)=>play(s,[{translate:'0 -24px'},{translate:'0 0'},{translate:'0 '+(55+i%5*8)+'px',rotate:(i%3-1)*23+'deg',opacity:0}],600,i%4*40))
  setTimeout(()=>scraps.remove(),740)
 })
 function repair(){
  if(q('.miniRepair'))return
  const host=q('dialog[open]')||body
  const unit=make(host,'miniRepair','<svg viewBox="0 0 150 50" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M0 31H33L42 22H57M93 22H108L117 31H150"/><g class="fixBot"><rect x="58" y="9" width="34" height="30" rx="8" fill="#162340"/><path d="M69 17v6m12-6v6m-11 8q5-4 10 0M90 28l12 8"/><path d="M97 42l14-19m-1 6 6-4m-9-1 3-7" stroke="#ffc170"/></g></svg>Connection interrupted')
  setTimeout(()=>unit.remove(),2600)
 }
 window.spark={reveal,thanks,repair}
})()
