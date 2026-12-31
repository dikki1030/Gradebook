;(()=>{
 const $=id=>document.getElementById(id),one=s=>document.querySelector(s)
 const moving=()=>!document.body.classList.contains('paused')&&!matchMedia('(prefers-reduced-motion:reduce)').matches
 const sound=notes=>{if($('sound').getAttribute('aria-pressed')==='true')pulse.calc(notes)}
 const chip=$('chip'),art=$('art'),board=$('board'),cpu=chip.querySelector('svg')
 const info=[
 ['ALU','The arithmetic logic unit adds numbers and performs logic operations such as AND and OR.'],
 ['Registers','Registers hold values the processor is using right now, including operands and results.'],
 ['Cache','A small, fast memory keeps copies of recently used instructions and data close to the processor.'],
 ['Control','The control unit decodes an instruction and signals which operations the processor should perform.']
 ]
 const colors=['#ffe685','#7affee','#cb9dff','#78bfff']
 const panel=document.createElement('section')
 panel.className='labPanel';panel.hidden=true;panel.setAttribute('aria-label','Explore the processor')
 panel.innerHTML='<div class="labKeys"></div><p aria-live="polite"></p>'
 art.append(panel)
 let active=0
 const blocks=Array.from(board.querySelectorAll('rect[width="24"]'))
 function light(i){
  active=i
  Array.from(panel.firstChild.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  panel.lastChild.textContent=info[i][1]
  blocks.forEach((r,n)=>{const hit=Math.floor(n/4)===i;r.style.fill=colors[i];r.style.opacity=hit?'1':'.14';r.style.filter=hit?'drop-shadow(0 0 6px '+colors[i]+')':'none'})
 }
 info.forEach(([label],i)=>{
  const key=document.createElement('button');key.textContent=label;key.style.setProperty('--glow',colors[i])
  key.onclick=()=>{light(i);sound([[330+i*55,0,.12,.045]])}
  panel.firstChild.append(key)
 })
 chip.addEventListener('click',()=>{
  const open=chip.getAttribute('aria-pressed')==='true'
  panel.hidden=!open;art.classList.toggle('inspecting',open)
  if(open)light(active);else blocks.forEach(r=>r.removeAttribute('style'))
 })
 art.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){chip.click();chip.focus()}})
 chip.addEventListener('pointermove',e=>{
  if(!moving()||e.pointerType==='touch')return
  const r=chip.getBoundingClientRect()
  cpu.style.transform='perspective(850px) rotateX('+(0.5-(e.clientY-r.top)/r.height)*15+'deg) rotateY('+((e.clientX-r.left)/r.width-.5)*20+'deg)'
 })
 chip.addEventListener('pointerleave',()=>cpu.style.transform='')
 const logo=one('header .brand')
 logo.tabIndex=0;logo.setAttribute('role','button');logo.setAttribute('aria-label','M.S.D. signature')
 let taps=0,last=0
 logo.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();logo.click()}})
 logo.addEventListener('click',()=>{
  let t=performance.now()
  taps=t-last<1500?taps+1:1;last=t
  if(moving())logo.animate([{scale:'.92'},{scale:'1.12'},{scale:'1'}],280)
  if(taps<5)return
  taps=0;msg('Congratulations! You found the hidden cache.')
  sound([392,494,587,784,988].map((n,i)=>[n,.074*i,.23,.08]))
  if(!moving())return
  const b=logo.getBoundingClientRect()
  for(let i=0;i<22;i++){
   let item=document.createElement('span');item.className='cacheBit';item.textContent=i%4===0?'✦':String(i%2)
   item.style.left=b.left+b.width/2+'px';item.style.top=b.bottom+'px';document.body.append(item)
   const x=Math.random()*240-65,y=Math.random()*170+60
   item.animate([{opacity:1},{translate:x/2+'px -26px',offset:.25},{translate:x+'px '+y+'px',opacity:0}],700+i*28).onfinish=()=>item.remove()
  }
 })
 ;['day','night'].forEach(id=>$(id).addEventListener('click',()=>sound([[id==='day'?440:554,0,.28,.032],[id==='day'?659:370,.06,.33,.04]])))
 document.addEventListener('click',e=>{if(e.target.closest('.mark'))sound([[240,0,.065,.04],[460,.035,.085,.025]])})
 new MutationObserver(()=>{if($('status').textContent==='Saved online')sound([[622,0,.15,.028],[830,.065,.17,.024]])}).observe($('status'),{childList:true})
 const device=one('.dock .device')
 if(device){
  const ns='http://www.w3.org/2000/svg'
  const bits=document.createElementNS(ns,'g')
  bits.setAttribute('class','bootBits')
  for(let i=0;i<44;i++){
   const bit=document.createElementNS(ns,'text')
   bit.textContent=String((i*3)%2);bit.setAttribute('x',180+(i*71)%246);bit.setAttribute('y',210+(i*37)%82)
   bit.style.cssText='--dx:'+((i%2?1:-1)*(115+(i*17)%110))+'px;--dy:'+(-185+(i*71)%207)+'px;--delay:'+i%8*24+'ms'
   bits.append(bit)
  }
  device.before(bits)
 }
 new MutationObserver(()=>{const s=one('.dock');if(s.open&&s.classList.contains('land')&&!s.classList.contains('connected'))sound([[135,.34,.09,.08],[85,.38,.12,.07],[740,.47,.19,.035]])}).observe(one('.dock'),{attributes:true,attributeFilter:['class']})
})()

function scout(host,state){
 const found=state==='found',lost=state==='lost'
 const bot=`<svg class="scout" viewBox="-68 -61 136 122" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <g class="floatBot" stroke="#0a1a38" stroke-width="3">
 <path d="M0 -30v-14" stroke="#6c9ce1" stroke-width="5"/><circle cy="-46" r="5" fill="#ffc36b"/>
 <rect x="-43" y="-13" width="86" height="27" rx="9" fill="#7398ff"/>
 <rect x="-36" y="-32" width="72" height="65" rx="21" fill="#6488e9"/>
 <rect x="-36" y="-32" width="72" height="59" rx="20" fill="#def4ff"/>
 <rect x="-30" y="-25" width="60" height="44" rx="15" fill="#102549"/>
 <g stroke="#79ffdf" stroke-width="5" class="pupils"><path d="${found?'M-19 -5q5 -10 10 0 M9 -5q5 -10 10 0':'M-14 -10v7 M14 -10v7'}"/></g>
 <path stroke="#8dffea" d="${lost?'M-4 9q4 -5 8 0':'M-5 5q5 6 10 0'}"/>
 <path d="M-22 33v6m6-6v6m31-6v6m6-6v6" stroke="#ffc075" stroke-width="4"/>
 <g class="lensArm">${found?'<rect x="13" y="5" rx="6" width="45" height="32" fill="#80f7dd"/><circle cx="26" cy="17" r="4" fill="#17405a"/><path d="M20 27q6 -9 12 0M39 17h12m-12 7h8"/>':'<path d="M29 9l22 22" stroke-width="11"/><path d="M29 9l22 22" stroke="#ffbd75" stroke-width="6"/><circle cx="17" cy="-3" r="17" fill="#52bfff44" stroke-width="7"/><circle cx="17" cy="-3" r="17" stroke="#95e6ff" stroke-width="4"/><path d="M7 -7q2 -5 8 -6" stroke="white"/>'}</g>
 <ellipse cx="43" cy="25" rx="8" ry="7" fill="#e5f4ff"/>
 ${lost?'<text x="39" y="-26" fill="#ffbc63" stroke="none" font-size="31" font-weight="bold">?</text>':'<path fill="#ffce75" stroke="none" d="M-49 -39l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>'}
 </g></svg>`
 host.dataset.scout=state
 if(found){host.innerHTML=bot;return}
 host.insertAdjacentHTML('afterbegin',`<div class="skyline" aria-hidden="true"><svg viewBox="0 0 1200 300" preserveAspectRatio="none">
 <defs><linearGradient id="mist" x2="0" y2="1"><stop stop-color="#7b73ff" stop-opacity=".55"/><stop offset="1" stop-color="#2c7bcb" stop-opacity="0"/></linearGradient>
 <g id="ridge"><path fill="url(#mist)" d="M0 86L74 119 110 98 221 179 251 160 375 248 443 225 540 300H0Z"/><path fill="currentColor" opacity=".18" d="M0 137L113 193 142 178 230 245 310 220 460 300H0Z"/>
 ${Array.from({length:17},(_,i)=>{let x=i*22,y=152+i*7+19*Math.sin(i*5);return '<path fill="var(--panel)" d="M'+x+' 300V'+y+'h21V300Z"/><path stroke="currentColor" stroke-width="4" stroke-dasharray="3 4" d="M'+(x+5)+' '+(y+7)+'h12m-12 9h7"/>'}).join('')}</g></defs>
 <circle cx="106" cy="70" r="36" fill="#ffc385"/><use href="#ridge"/><use href="#ridge" transform="translate(1200) scale(-1 1)"/>
 <g class="sparkSky">${Array.from({length:45},(_,i)=>'<circle cx="'+(i*157%1200)+'" cy="'+(i*43%155)+'" r="'+(i%3+.6)*.74+'" fill="currentColor"/>').join('')}</g>
 <g class="flyby" stroke="currentColor" stroke-width="2"><path d="M-68 0H0" stroke-dasharray="13 6"/><path fill="currentColor" d="M-14 -11L20 -3 -7 11 -5 2Z"/></g></svg></div>`)
 host.querySelector('.die').insertAdjacentHTML('afterend',bot)
}
function pointChart(box,row,groups){
 const link=document.createElement('button')
 link.className='seePoints';link.textContent='Point breakdown ↗'
 link.setAttribute('aria-haspopup','dialog')
 box.querySelector('.earned').append(link)
 link.onclick=()=>{
  const dlg=document.createElement('dialog')
  dlg.className='pointChart';dlg.setAttribute('aria-labelledby','pointTitle')
  const parts=groups.map(([name,start,end,key])=>{
   const all=cols.slice(start,end),sum=fn=>all.reduce((s,i)=>s+fn(i),0)
   return {name,key,earned:sum(i=>(row[i+2]??0)*w[i]/max(i)),graded:sum(i=>row[i+2]==null?0:w[i]),weight:sum(i=>w[i])}
  })
  const total=score(row),remaining=100-done(row)
  let offset=0
  const arcs=parts.map(({key,earned},i)=>{
   const arc='<circle r="74" cx="100" cy="100" pathLength="100" stroke="var(--'+key+')" stroke-dasharray="'+earned+' 100" stroke-dashoffset="-'+offset+'" style="--t:'+i*125+'ms"/>'
   offset+=earned
   return arc
  }).join('')
  dlg.innerHTML=`<div class="chartHead"><h2 id="pointTitle">Point breakdown</h2><button aria-label="Close breakdown">×</button></div>
   <div class="pointRing"><svg aria-hidden="true" viewBox="0 0 200 200" fill="none" stroke-width="23" transform="rotate(-90)"><circle r="74" cx="100" cy="100" stroke="var(--line)"/>
   ${arcs}<circle r="74" cx="100" cy="100" stroke="var(--dim)" stroke-width="13" pathLength="100" stroke-dasharray="${remaining} 100" stroke-dashoffset="-${100-remaining}" opacity=".55"/></svg>
   <div><strong>${total}</strong>points earned</div></div>
   ${parts.map(({name,key,earned,graded,weight},i)=>`<div class="piece" style="--ink:var(--${key});--t:${i*125}ms"><span>${name}</span>${graded<weight?'<small>'+(weight-graded)+' pending</small>':''}<strong>${graded?earned.toFixed(2):'—'}</strong> / ${weight}<div><i style="width:${100*earned/weight}%"></i><em style="width:${100*(weight-graded)/weight}%"></em></div></div>`).join('')}
   <p>${remaining?'Gray stripes mark the '+remaining+' points still pending.':'All assessments have been graded.'} The total is rounded once after weighting.</p>`
  document.body.append(dlg)
  const cleanup=new MutationObserver(()=>{
   if(link.isConnected)return
   const latest=rows.find(r=>r[1]===row[1])
   if(!confirmedStudent||confirmedStudent.id!==row[1]||!box.querySelector(".identity")||!latest||latest.some((v,i)=>v!==row[i]))dlg.close()
  })
  cleanup.observe(box,{childList:true})
  dlg.onclose=()=>{cleanup.disconnect();dlg.remove()}
  dlg.querySelector('button').onclick=()=>dlg.close()
  dlg.showModal()
 }
}

try{
 if(sessionStorage.getItem('departureOnce')){
  sessionStorage.removeItem('departureOnce')
  document.body.dataset.returned='true'
  const note=document.createElement('div')
  note.className='exitNote'
  note.setAttribute('role','status')
  note.innerHTML=`<span>Signed out</span>
  <svg viewBox="0 0 320 108" fill="none" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient id="zoomShell" x2="1" y2=".25"><stop stop-color="#96aaff"/><stop offset=".4" stop-color="#feffff"/><stop offset="1" stop-color="#a0c6ff"/></linearGradient>
      <linearGradient id="zoomIon"><stop stop-color="#72ffdb"/><stop offset=".6" stop-color="#7bbcff"/><stop offset="1" stop-color="#e3adff"/></linearGradient>
      <path id="zoomStar" d="M0-6Q1 0 6 0Q0 1 0 6Q-1 0-6 0Q0-1 0-6" fill="currentColor"/>
    </defs>
    <g class="novaDots" fill="#94b7ff">
      <circle cx="102" cy="25" r="1.5"/><circle cx="212" cy="20" r="1"/><circle cx="236" cy="66" r="1.5"/><circle cx="277" cy="25" r="1.5"/>
      <use href="#zoomStar" x="259" y="45" color="#ffc576"/><use href="#zoomStar" x="110" y="61" color="#9bfbe7"/><use href="#zoomStar" x="291" y="71" color="#b5b4ff"/>
    </g>
    <g stroke="url(#zoomIon)" stroke-width="1.8">
      <path opacity=".24" d="M16 88H97L109 76H224L240 92H299M91 96H202L210 88H232"/>
      <path class="ionTrail" pathLength="1" d="M29 81H90L100 91H215L242 64H266L328 2"/>
      <path class="ionTrail fineTrail" pathLength="1" d="M40 87H84L94 97H219L246 70H270L331 9"/>
    </g>
    <g transform="translate(55 50)">
     <g class="flightChip" stroke="#101b41" stroke-width="2.2">
      <g class="burn"><path d="M-10 25Q-16 38 0 54Q16 38 10 25" fill="#ff9568"/><path d="M-5 27Q-9 39 0 45Q9 39 5 27" fill="#ffe88d" stroke="none"/></g>
      <path d="M-15 4Q-36 10-31 32L-12 22H12L31 32Q35 10 15 4" fill="#9775fa"/>
      <path d="M-13 21L-11 30H11L13 21" fill="#607bea"/>
      <path d="M-17 23Q-32-16 0-43Q32-16 17 23Z" fill="url(#zoomShell)"/>
      <path d="M-15-25Q-10-35 0-43Q11-34 15-25Q0-19-15-25" fill="#ff936e"/>
      <circle r="18" fill="#5475dc"/><circle r="15" fill="#0b2141"/>
      <g stroke="#83ffe2" stroke-width="2"><rect x="-10" y="-9" width="20" height="18" rx="5"/><path d="M-4-3v2m8-2v2M-3 3q3 4 6 0M-4-9v-3m8 3v-3M-10-4h-2m2 8h-2M10-4h2m-2 8h2"/></g>
      <path d="M15 9L27 4" stroke-width="5"/>
      <g transform="translate(27 4)"><g class="waveChip"><path d="M-3 2Q-12-9-7-9L-3-6Q-7-19-2-17L1-10Q1-21 5-18L5-10Q10-18 12-13L8-3Q7 4-3 2" fill="#ffcd82"/></g></g>
     </g>
    </g>
  </svg>`
  document.body.append(note)
  setTimeout(()=>note.remove(),1850)
 }
}catch{}
;(()=>{
 const badge=document.getElementById('siteVisits')
 async function update(){
  if(document.hidden||!badge)return
  const response=await fetch('/api/visits',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({count:!navigator.webdriver}),cache:'no-store'})
  if(!response.ok)return
  const {total}=await response.json()
  if(!Number.isSafeInteger(total)||total<0)return
  badge.querySelector('b').textContent=total.toLocaleString('en-US')
  badge.setAttribute('aria-label',total.toLocaleString('en-US')+' site visits')
  badge.hidden=false
 }
 function start(){
  if(document.hidden)return
  document.removeEventListener('visibilitychange',start)
  const task=navigator.locks?navigator.locks.request('gradebook-visits',update):update()
  task.catch(()=>{})
 }
 if(document.hidden)document.addEventListener('visibilitychange',start)
 else start()
})()
