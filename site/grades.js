function chipJourney(card,badge,pct,replay){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const section=document.createElement('div'),canvas=document.createElement('canvas'),button=document.createElement('button')
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 const space=pct>=90,run=pct>=80,perfect=pct>=95,race=pct>=70&&pct<80
 section.className='journey'
 button.className='again';button.type='button';button.title='Replay animation';button.setAttribute('aria-label','Replay animation')
 button.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/></svg>'
 canvas.setAttribute('aria-hidden','true');section.append(canvas,button);card.append(section)
 let W=0,H=112,frame=0,start=0,stop=false
 const tau=Math.PI*2,{sin,cos}=Math
 const clamp=x=>Math.max(0,Math.min(1,x))
 const blocked=()=>document.hidden||reduced.matches||document.body.classList.contains('paused')
 function poly(points,color){
  ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=color;ctx.fill()
 }
 function rect(x,y,w,h,c,r=0){ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
 function dot(x,y,r,c){ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=c;ctx.fill()}
 function line(x,y,a,b,c,w=1){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
 function star(x,y,r,c){poly([[x,y-r],[x+r*.25,y-r*.23],[x+r*.8,y],[x+r*.25,y+r*.23],[x,y+r],[x-r*.25,y+r*.23],[x-r*.8,y],[x-r*.25,y-r*.23]],c)}
 function sky(t,u,light){
  const g=ctx.createLinearGradient(0,0,0,H)
  const colors=race?['#448dda','#ffbc84','#ffef9a']:space?['#100e37','#362576','#dd6d99']:light?['#6db9ed','#ffdda4','#fff0cc']:run?['#151853','#4e47b5','#f3a47e']:['#072046','#286887','#8cf5df']
  colors.forEach((c,i)=>g.addColorStop(i/2,c));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)
  for(let i=0;i<W/9;i++){
   const x=(i*163.8+W-u*(i%3+1)*22)%W,y=4+(i*i*37.37)%69
   star(x,y,(i%9===0?3:1.1)*(1+.32*sin(i+t*5)),'#fff9dbca')
  }
  const sun=W*.67-u*32
  ctx.save();ctx.translate(sun,43);ctx.rotate(space?-.29:0)
  if(space){ctx.beginPath();ctx.ellipse(0,0,62,12,0,0,tau);ctx.strokeStyle='#fbc190';ctx.lineWidth=5;ctx.stroke()}
  const planet=ctx.createLinearGradient(0,-31,0,31)
  planet.addColorStop(0,space?'#ffedaa':'#fffcdc');planet.addColorStop(1,space?'#e75895':'#ff9571')
  dot(0,0,space?27:31,planet)
  if(space){ctx.beginPath();ctx.ellipse(0,0,62,12,0,0,Math.PI);ctx.strokeStyle='#ffe6af';ctx.stroke()}
  else for(let j=0;j<5;j++)rect(-33,7+j*5,66,1+j*.25,'#ffb880')
  ctx.restore()
  for(let j=0;j<3;j++){
   const path=[[0,H]]
   for(let x=0;x<=W+5;x+=4){
    let n=x+u*(j+1)*60
    path.push([x,61+j*16+sin(n*.019)*8+cos(n*.041)*6+sin(n*.12)*1.6])
   }
   path.push([W,H])
   poly(path,(race?['#8b86a7','#3b7180','#135667']:light&&!space?['#8595bf','#537aa1','#265475']:['#464592','#282b67','#141b40'])[j])
  }
  if(race){
   for(let i=0;i<W+100;i+=21){
    const x=i-(u*171)%63,h=19+sin(i*39)*10
    poly([[x-10,94],[x,90-h],[x+10,94]],'#123853')
    poly([[x-7,86],[x,86-h],[x+7,86]],'#205064')
   }
   rect(0,93,W,19,'#192444')
   for(let i=0;i<W+40;i+=22)rect(i-(u*396)%44,93,22,4,i%44?'#fff6c7':'#ff6052')
   for(let i=0;i<W+50;i+=46)rect(i-(u*410)%46,104,25,2,'#b7dbe0')
   const post=W-157
   rect(post,24,3,70,'#fff4cb');dot(post+1.5,23,3,'#ffe26a')
   for(let j=0;j<4;j++)for(let k=0;k<6;k++)rect(post-6*k-5,25+6*j+sin(5*t-k*.76)*k*.68,6.3,6.8,(j+k)%2?'#0e1734':'#fff')
   for(let j=0;j<3;j++){
    const x=W*(j+1)/5-u*23,y=18+sin(j)*9
    line(x-6,y-2,x,y+sin(t*8)*2,'#313c65',1.5);line(x,y+sin(t*8)*2,x+6,y-2,'#313c65',1.5)
   }
   return
  }
  for(let i=0;i<W/19+6;i++){
   const x=i*19-(u*104)%95,y=86-i*13%24
   rect(x,y,15,105-y,'#141b40')
   for(let k=0;k<3;k++)if((i+k)%3)rect(x+3+k*4,y+4,2,3,i%2?'#ffca7a':'#88e9f9')
   if(i%7===1){rect(x+4,y-6,7,6,'#141b40');line(x+7,y-6,x+7,y-17,'#172044',2);dot(x+7,y-17,1.8,'#ff7f92')}
  }
  rect(0,93,W,19,'#0c1232');rect(0,93,W,2,'#77edff')
  for(let i=0;i<W+70;i+=54){let x=i-(u*265)%54;line(x,103,x+28,103,'#3464a9',1.5);line(x+28,103,x+34,97,'#3464a9',1.5);dot(x,103,2,'#73bfff')}
 }
 function hero(x,y,u,t){
  const c=race?'#ffdb72':space?'#ffcd57':run?'#62f0c3':'#99deff',ink='#0a1634'
  ctx.save();ctx.translate(x,y);ctx.rotate(race?0:run?.14*cos(3*Math.PI*u)*sin(Math.PI*u):.055*sin(u*15*Math.PI))
  ctx.lineCap='round'
  if(race){
   for(let j=0;j<3;j++)line(-24,7*j,-30-(1-u)*24-4*sin(t*21+j),j*7,'#fff3ac',2)
   poly([[-14,1],[-35,-4+sin(t*16)*4],[-32,5],[-39,9],[-12,7]],'#ff5646')
  }
  if(space){
   for(let j=0;j<3;j++)poly([[-16,j*6-6],[-32-8*sin(t*22+j),j*6-3],[-16,j*6]],j===1?'#fff5aa':'#ff8239')
   rect(-22,-10,9,22,'#9da6ff',3)
  }
  if(run){
   for(let j=0;j<3;j++)line(-15,19+j*2,-32-j*6,19+j*2,['#66fff5','#b678ff','#ff85ab'][j],1.6)
   rect(-25,17,50,5,'#7984ff',2);rect(-21,21,42,2,'#7bffff',1)
  }
  for(const s of [-1,1]){
   const foot=run||race?0:sin(u*15*Math.PI)*s*5
   line(7*s,9,8*s+foot,16-(run||race?0:Math.max(0,s*sin(u*15*Math.PI))*3),c,4)
   const wave=clamp((t-2.32)/.26),lift=wave*wave*(3-2*wave)
   const handY=s===1?6+lift*(-15+sin((t-2.45)*14)*3):6+foot*.65
   line(13*s,1,21*s,handY,c,3)
   dot(21*s,handY,3.3,'#fff')
  }
  rect(-17,-15,34,29,ink,7);rect(-16,-14,32,27,c,6);rect(-13,-11,26,20,ink,5)
  for(let s of [-1,1]){
   if(u<.99)rect(s*6,-6,3,7,c,1.5)
   else {line(s*6-3,-3,s*6,-6,c,2);line(s*6,-6,s*6+3,-3,c,2)}
  }
  line(-3,3,0,5,c,1.6);line(0,5,3,3,c,1.6)
  if(race){
   rect(-27,9,56,15,'#ed4047',6);rect(-25,13,52,3,'#ffdb72')
   rect(23,12,7,6,'#fff',2);line(-22,10,-26,2,'#192039',3);rect(-32,1,14,4,'#ff594f',1)
   for(const dx of [-17,17]){
    dot(dx,21,9,'#11162b');dot(dx,21,5,'#dce5ff')
    const a=u*(W-146)/9
    line(dx-4*cos(a),21-4*sin(a),dx+4*cos(a),21+4*sin(a),'#3d4568',2)
   }
  }
  if(perfect&&u===1)poly([[-9,-16],[-12,-25],[-5,-21],[0,-29],[5,-21],[12,-25],[9,-16]],'#ffde59')
  else{line(0,-14,0,-20,c,2);dot(0,-21,3,'#ff7f89')}
  ctx.restore()
 }
 function paint(ms){
  const t=ms/1000,u=clamp(ms/2450),light=document.body.classList.contains('daylight')
  const route=Math.max(90,W-146),x=42+route*u
  const jump=(u*3)%1,arc=4*jump*(1-jump)
  sky(t,u,light)
  const y=race?63-1.4*Math.abs(sin(u*45)):run?69-(space?31:26)*(space?sin(3*Math.PI*u)**2:arc):74-3*sin(15*u*Math.PI)**2
  if(run)for(let i=0;i<3;i++){
   const k=(i+.5)/3,a=42+k*route,b=space?37:43
   if(u<k){star(a,b,11+sin(t*6+i)*2,'#ffb338');star(a,b,6,'#fffad0')}
   else if(u<k+.16)for(let l=0;l<10;l++){
    const v=(u-k)/.16
    star(a+cos(l*tau/10)*v*36,b+sin(l*tau/10)*v*28,(1-v)*5,'#fff2a2')
   }
  }
  if(u===1&&run){
   const v=clamp((ms-2450)/1050)
   for(let j=0;j<(space?5:2);j++){
    const f=clamp(v*1.45-j*.107)
    for(let i=0;i<16;i++){
     const a=i*tau/16,r=(i%2?27:42)*f
     star(W*(j+1)/(space?6:3)+r*cos(a),40+r*sin(a)+15*f*f,3*(1-f),['#fff589','#7fffe0','#ffc1cc'][j%3])
    }
   }
  }
  if(race&&x>W-157){
   const v=clamp((t-2.45*(W-199)/(W-146))/1.2)
   for(let j=0;j<34;j++){
    const a=j*2.4
    star(W-157+cos(a)*131*v,53+sin(a)*80*v-50*v+85*v*v,(1-v)*6,['#fff1a4','#65ffdb','#ff5e6a'][j%3])
   }
  }
  hero(x,y,u,t)
  if(perfect&&u===1){
   const tx=x-58
   rect(tx-3,65,6,16,'#ffcd59');rect(tx-13,79,26,6,'#ffaf33',2)
   for(const s of [-1,1])dot(tx+13*s,52,8,'#ffac37')
   rect(tx-13,43,26,25,'#ffe179',6);star(tx,54,8,'#e0831f')
  }
 }
 function size(){
  const width=canvas.clientWidth,ratio=Math.min(devicePixelRatio,2)
  if(!width)return
  const h=canvas.clientHeight
  W=width*H/h;canvas.width=width*ratio;canvas.height=h*ratio
  ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0)
 }
 function finish(){cancelAnimationFrame(frame);frame=0;paint(3600)}
 function tick(now){
  if(!canvas.isConnected)return
  if(blocked()||now-start>=3600){finish();return}
  paint(Math.max(0,now-start));frame=requestAnimationFrame(tick)
 }
 function play(){
  if(blocked()||!canvas.isConnected)return
  cancelAnimationFrame(frame);start=performance.now();frame=requestAnimationFrame(tick)
 }
 button.onclick=()=>{if(!blocked()){replay();play()}}
 size();finish()
 const resize=new ResizeObserver(()=>{size();if(!frame)finish()})
 resize.observe(canvas)
 const watch=new MutationObserver(()=>{
  if(!canvas.isConnected){cancelAnimationFrame(frame);resize.disconnect();watch.disconnect()}
  else if(!frame)finish()
 })
 watch.observe(document.getElementById('match'),{childList:true})
 watch.observe(document.body,{attributes:true,attributeFilter:['class']})
 return play
}

;const cheer=(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let key='',delay,active=null
 function clear(){
  clearTimeout(delay)
  if(active)active.remove()
  active=null
 }
 const muted=()=>document.hidden||reduced.matches||document.body.classList.contains('paused')
 function burst(badge,gold){
  const canvas=document.createElement('canvas')
  canvas.id='celebration';canvas.setAttribute('aria-hidden','true')
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  const W=innerWidth,H=innerHeight,scale=Math.min(devicePixelRatio,1.6)
  canvas.width=W*scale;canvas.height=H*scale;ctx.scale(scale,scale)
  active=canvas;document.body.append(canvas)
  const palette=gold?['#ffbe40','#ffed9d','#ff8e78','#a493ff','#75e9ff']:['#7df2ce','#43c9ff','#b08cff','#ffdc86','#ff90bf']
  const particles=[],start=performance.now()
  function spray(x,y,dir,at,n,range){
   for(let i=0;i<n;i++){
    const angle=.32+Math.random()*1.06,v=range*(.55+Math.random()*.69)
    particles.push({x,y,vx:dir*Math.cos(angle)*v,vy:-Math.sin(angle)*v,at:at+Math.random()*.12,
     spin:Math.random()*12-6,shape:i%6,size:3+Math.random()*4,color:palette[i%5],life:.78+Math.random()*.84})
   }
  }
  const guards=[...document.querySelectorAll('.mark,.points,.earned,.person,.search,.category,.reward')].map(el=>el.getBoundingClientRect()),scrollStart=scrollY
  const rect=badge.getBoundingClientRect(),cy=rect.top+rect.height*.5,cx=rect.left+rect.width*.5
  for(const side of [-1,1]){
   spray(cx+side*23,cy,side,0,gold?30:19,Math.min(410,W*.48))
   if(gold)spray(side===1?0:W,Math.min(H*.75,cy+260),side,.23,28,Math.min(580,W*.75))
  }
  const star=new Path2D('M0 -1 Q.12 -.15 1 0 Q.12 .15 0 1 Q-.12 .15 -1 0 Q-.12 -.15 0 -1Z')
  function frame(now){
   if(active!==canvas)return
   const elapsed=(now-start)/1000
   if(muted()||elapsed>2.05||!badge.isConnected||innerWidth!==W||scrollY!==scrollStart){clear();return}
   ctx.clearRect(0,0,W,H)
   for(const p of particles){
    const t=elapsed-p.at
    if(t<0||t>p.life)continue
    const x=p.x+p.vx*(1-Math.exp(-1.45*t))/1.45,y=p.y+p.vy*t+330*t*t
    ctx.save();ctx.translate(x,y);ctx.rotate(t*p.spin)
    ctx.globalAlpha=Math.min(.95,(p.life-t)*2.6)
    ctx.fillStyle=p.color
    const r=p.size
    if(p.shape<2){ctx.scale(r*1.6,r*1.6);ctx.fill(star)}
    else if(p.shape===2){ctx.beginPath();ctx.arc(0,0,r*.52,0,Math.PI*2);ctx.fill()}
    else{ctx.scale(Math.cos(t*9),1);ctx.fillRect(-r*.48,-r,r*.96,2*r)}
    ctx.restore()
   }
   for(const g of guards)ctx.clearRect(g.left-2,g.top-3,g.width+4,g.height+6)
   requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
 }
 function show(r,isPending){
  clear()
  if(!r){key='';return}
  const total=done(r),points=score(r),id=String(r[1])
  if(isPending||!total)return
  const pct=points*100/total,gold=pct>=90
  const card=document.querySelector('#match .identity')
  if(!card)return
  const best=cols.filter(i=>r[i+2]===max(i))
  const marks=card.parentElement.querySelectorAll('.mark')
  for(const i of best)marks[i]?.classList.add('fullMark')
  const badge=document.createElement('div')
  badge.className='reward '+(gold?'gold':pct>=80?'mint':pct>=70?'racer':'plain')
  const title=pct>=95?'Outstanding!':gold?'Excellent!':pct>=80?'Great work!':pct>=70?'Well done!':''
  badge.innerHTML='<svg viewBox="0 0 72 76" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round"><g class="chipBuddy" stroke="currentColor" stroke-width="4"><path d="M9 33H4m5 10H4m5 10H4M63 33h5m-5 10h5m-5 10h5M25 65v6m11-6v6m11-6v6"/><rect x="10" y="19" width="52" height="47" rx="12" fill="currentColor"/><rect x="14" y="23" width="44" height="38" rx="9" fill="#111b36" stroke="none"/><path d="M23 39q4-10 8 0m10 0q4-10 8 0M29 48q7 9 14 0"/><path d="M21 46h2m26 0h2" stroke="#fc9fb5"/>'+(pct>=95?'<path class="crown" d="M23 15 18 3l11 6 7-8 7 8 11-6-5 12Z" fill="currentColor" stroke-width="1"/>':'<path d="M36 19v-8"/><circle cx="36" cy="7" r="3"/>')+'</g></svg><div><strong>'+title+'</strong></div>'
  if(pct<70)badge.hidden=true
  card.querySelector('.earned').before(badge)
  const animate=chipJourney(card,badge,pct,()=>{
   clear();pulse.prime();pulse.snap(true)
   if(pct>=80)burst(badge,gold)
  })
  if(key===id||muted())return
  delay=setTimeout(()=>{
   if(!badge.isConnected||muted()||!document.body.classList.contains('reader'))return
   key=id;card.classList.add('celebrate');animate()
   if(pct>=80)burst(badge,gold)
  },1080)
 }
 document.addEventListener('visibilitychange',clear)
 return show
})()
;
const pulse=(()=>{
 const el=id=>document.getElementById(id),button=el('sound'),art=el('art')
 let enabled=true,ctx,bus,last='',timer
 try{enabled=localStorage.getItem('grade-sound')!=='off'}catch{}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const still=()=>reduced.matches||document.body.classList.contains('paused')
 function label(){
  button.setAttribute('aria-pressed',String(enabled))
  button.title=enabled?'Mute sound':'Enable sound'
  button.querySelector('span').textContent=enabled?'Sound on':'Sound off'
 }
 label()
 function unlock(){
  if(!enabled)return
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)()
    bus=ctx.createGain();bus.gain.value=.45;bus.connect(ctx.destination)
   }
   if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  }catch{}
 }
 function play(notes){
  if(!enabled||!bus||document.hidden)return
  try{
   const now=ctx.currentTime+.012
   notes.forEach(([freq,delay,duration,level])=>{
    for(const [ratio,v] of [[1,level],[2.004,level*.17],[3.01,level*.045]]){
     const o=ctx.createOscillator(),g=ctx.createGain(),t=now+delay,end=t+duration/Math.sqrt(ratio)
     o.frequency.setValueAtTime(freq*ratio*1.012,t)
     o.frequency.exponentialRampToValueAtTime(freq*ratio,t+.05)
     g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.013)
     g.gain.exponentialRampToValueAtTime(.00001,end)
     o.connect(g).connect(bus);o.start(t);o.stop(end+.01)
    }
   })
  }catch{}
 }
 button.onclick=()=>{
  enabled=!enabled;label()
  try{localStorage.setItem('grade-sound',enabled?'on':'off')}catch{}
  if(enabled){unlock();play([[660,0,.42,.15],[990,.075,.48,.1]])}
  else if(ctx){ctx.close().catch(()=>{});ctx=bus=null}
 }
 const sweep=art.querySelector('.wave')
 function light(){
  if(still()||!sweep.animate)return
  sweep.getAnimations().forEach(a=>a.cancel())
  sweep.animate([{opacity:.95,transform:'scale(.22)'},{opacity:0,transform:'scale(1.5)'}],{duration:760,easing:'cubic-bezier(.1,.5,.38,1)'})
 }
 el('studentText').addEventListener('input',light)
 const box=el('match')
 function record(id){
  if(id===last)return
  last=id;clearTimeout(timer)
  if(!id)return
  box.querySelector('.identity')?.classList.add('arrive')
  box.querySelectorAll('.band').forEach((b,i)=>{b.style.setProperty('--delay',60+i*64+'ms');b.classList.add('arrive')})
  timer=setTimeout(()=>{if(document.body.classList.contains('reader'))play([[330,0,.55,.115],[494,.062,.64,.1],[740,.14,.8,.087],[988,.21,.77,.044]])},125)
 }
 return {
  prime:unlock,calc(notes){unlock();play(notes)},
  staff(){play([[164.81,0,.6,.17],[329.63,.06,.62,.13],[493.88,.14,.7,.12],[659.26,.22,.86,.1]])},
  snap(open){play([[open?392:523,0,.2,.1],[open?587:262,.055,.31,.095]])},
  enter(){unlock();light();document.body.classList.add('sending')},
  ready(){document.body.classList.add('welcome');setTimeout(()=>document.body.classList.remove('welcome'),900);play([[247,0,.49,.14],[370,.07,.58,.1],[554.37,.15,.74,.095]])},
  record
 }
})()
;

const $=id=>document.getElementById(id),icons={chip:'M5 5H19V19H5Z M9 9H15V15H9Z M8 2V5M12 2V5M16 2V5M8 19V22M12 19V22M16 19V22M2 8H5M2 12H5M2 16H5M19 8H22M19 12H22M19 16H22',check:'M5 12l4 4L19 6 M22 12a10 10 0 1 1-10-10',up:'M12 16V3m-5 5 5-5 5 5M3 15v6h18v-6',down:'M12 3v13m-5-5 5 5 5-5M3 16v5h18v-5',grid:'M3 4H21V20H3Z M3 10H21M3 15H21M10 4V20',edit:'M14 6l4 4M4 20l5-1L21 7l-4-4L5 15Z',sliders:'M3 7H8M12 7H21M3 17H14M18 17H21M8 5H12V9H8ZM14 15H18V19H14Z',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',undo:'M8 4L3 9l5 5M3 9h11a6 6 0 1 1 0 12h-4'};
document.querySelectorAll('[data-icon]').forEach(e=>e.outerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[e.dataset.icon]+'"/></svg>');

const publicKey="REPLACE_WITH_PUBLIC_KEY",wrapped="REPLACE_WITH_WRAPPED_KEY",seed=[], key="cse3259-view-6vu9Ivkb4ogw",labels=['Quiz 1','Quiz 2','Quiz 3','Quiz 4','Quiz 5','HW 1','HW 2','HW 3','HW 4','HW 5','Midterm','Final','Participation'],w=[3,3,3,3,3,2,2,2,2,2,30,35,10],cols=w.map((_,i)=>i),max=i=>i===12?10:100;
let rows=seed.map(r=>r.slice()),historyStack=[],pending=false,active=cols,dirty=false,timer,demo=false,owner=null,queue=Promise.resolve(),revision=0,focusCell=null,verifier,ready=false;
const unpack=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),packBytes=b=>btoa(Array.from(b,x=>String.fromCharCode(x)).join(''));
const ec={name:'ECDSA',namedCurve:'P-256'},sig={name:'ECDSA',hash:'SHA-256'},bytes=s=>new TextEncoder().encode(s);
const search=document.querySelector('label.search'),hero=document.querySelector('.hero')
function theme(light){
 document.body.classList.toggle('daylight',light)
 $('day').setAttribute('aria-pressed',String(light))
 $('night').setAttribute('aria-pressed',String(!light))
 try{localStorage.setItem('nchu-grades-theme',light?'light':'dark')}catch{}
}
let lightMode=false
try{lightMode=localStorage.getItem('nchu-grades-theme')==='light'}catch{}
theme(lightMode)
$('day').onclick=()=>theme(true)
$('night').onclick=()=>theme(false)
let chosenStudent=null, confirmedStudent=null
function clearSelection(){
 chosenStudent=confirmedStudent=null
}
function showStudent(){
 const normalize=x=>String(x).normalize('NFKC').toLowerCase().replace(/\s+/g,'')
 const field=$('query'),q=normalize(field.value),box=$('match')
 $('body').replaceChildren()
 $('head').replaceChildren()
 $('all').classList.toggle('on',!pending)
 $('pending').classList.toggle('on',pending)
 const matches=q?rows.filter(r=>[r[0],r[1]].some(v=>normalize(v).includes(q))):[]
 const same=(row,record)=>record&&record.id===row[1]&&record.name===row[0]&&record.query===field.value
 const selection=row=>({id:row[1],name:row[0],query:field.value})
 const r=matches.find(row=>same(row,confirmedStudent))
 $('missing').textContent=r?cols.filter(i=>r[i+2]==null).length:missing().length
 function restart(){
  clearSelection();field.value='';pending=false;render();field.focus()
 }
 if(!r){
  confirmedStudent=null
  pulse.record('');cheer(null)
  const picked=matches.find(row=>same(row,chosenStudent))||(matches.length===1?matches[0]:null)
  if(!q||!matches.length){
   box.innerHTML='<div class="finder"><h2>'+(q?'No student found':'Find your scores')+'</h2><p>'+(q?'Check your spelling or try your student ID.':'Search by name or student ID, then confirm your record.')+'</p></div>'
   box.firstChild.prepend($('processor').content.cloneNode(true))
   scout(box.firstChild,q?"lost":"seek")
   return
  }
  const section=document.createElement('section')
  section.className='lookup'
  box.replaceChildren(section)
  const photo=row=>'<span class="monogram">'+esc(Array.from(String(row[0]).trim())[0]||'•')+'</span><span class="recordText"><strong>'+esc(row[0])+'</strong><span>Student ID &nbsp;'+esc(row[1])+'</span></span>'
  if(picked){
   section.innerHTML='<div class="verifyCard"><div class="microScan" aria-hidden="true"><img src="/chip.svg" alt=""><i></i></div><h2>Is this you?</h2><p>Check your name and student ID before opening your grades.</p><div class="recordLine">'+photo(picked)+'</div><div class="verifyActions"><button class="primary confirmMe">Yes, view my scores <span aria-hidden="true">→</span></button><button class="notMe">Search again</button></div></div>'
   scout(section.querySelector(".microScan"),"found")
   section.querySelector(".floatBot")?.insertAdjacentHTML("beforeend",'<g class="guideHand" stroke="#132857" stroke-width="3" fill="#ffcf78"><path d="M-36 7Q-56 10-51 27" stroke="#8caaff" stroke-width="9"/><path d="M-56 24h12q6 0 6 6v6q0 6-6 6h-6v10q-4 7-8 0V40q-6-1-6-6v-4q0-6 8-6Z"/></g>')
   section.querySelector('.confirmMe').onclick=()=>{
    if(!section.isConnected||normalize(field.value)!==q)return
    const startCard=section.querySelector(".recordLine").getBoundingClientRect();confirmedStudent=selection(picked);chosenStudent=null;pulse.prime()
    render()
    window.spark?.reveal(startCard)
    const title=box.querySelector('.person h2')
    if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
   }
   section.querySelector('.notMe').onclick=restart
   return
  }
  section.innerHTML='<h2>Which record is yours?</h2><p>Choose your name to check the student ID.</p><div class="rosterChoices"></div>'
  for(const row of matches){
   const b=document.createElement('button')
   b.className='recordLine';b.innerHTML=photo(row)+'<span aria-hidden="true">→</span>'
   b.onclick=()=>{chosenStudent=selection(row);render();box.querySelector('.confirmMe')?.focus()}
   section.lastElementChild.append(b)
  }
  return
 }
 const name=String(r[0]).trim(),parts=name.split(/\s+/)
 const initials=parts.length>1?parts.map(x=>Array.from(x)[0]).slice(0,2).join(''):Array.from(name).slice(0,2).join('')
 const groups=[['Quizzes',0,5,'quiz'],['Homework',5,10,'hw'],['Exams',10,12,'exam'],['Participation',12,13,'part']]
 const missingNames=cols.filter(i=>r[i+2]==null).map(i=>labels[i])
 const bands=groups.map(([title,start,end,k])=>{
  const indexes=cols.slice(start,end), visible=indexes.filter(i=>!pending||r[i+2]==null)
  if(!visible.length)return ''
  const weight=indexes.reduce((v,i)=>v+w[i],0),graded=indexes.reduce((v,i)=>v+(r[i+2]==null?0:w[i]),0)
  const amount=indexes.reduce((v,i)=>v+(r[i+2]??0)*w[i]/max(i),0)
  const cells=visible.map(i=>{
   const n=r[i+2]
   return '<div role="button" tabindex="0" data-index="'+i+'" data-value="'+(n??'')+'" class="mark '+(n==null?'empty':'')+'"><span>'+(i===12?'Class':labels[i])+'</span><b>'+(n==null?'—':n+(i===12?'<small> / 10</small>':''))+'</b></div>'
  }).join('')
  const point=pending?'<b>'+visible.reduce((v,i)=>v+w[i],0)+'%</b> remaining':graded?'<b>'+amount.toFixed(2)+'</b> / '+graded+'<div class="meter"><i style="width:'+Math.min(100,100*amount/graded)+'%"></i></div>':'Not graded'
  return '<div class="scoreline band '+k+'"><div class="category">'+title+'<small>'+weight+'%</small></div><div class="cells">'+cells+'</div><div class="points">'+point+'</div></div>'
 }).join('')
 box.innerHTML='<div class="identity"><div class="avatar">'+esc(initials.toUpperCase())+'</div><div class="person"><h2>'+esc(name)+'</h2>'+esc(String(r[1]))+'</div><div class="earned">Points earned<b>'+score(r)+' <small>/ '+done(r)+'</small></b></div></div>'+
 (bands?'<div class="scoreline headings"><span>Category &amp; weight</span><span>'+(pending?'Pending assessments':'Assessment scores')+'</span><span>'+(pending?'Pending weight':'Weighted points')+'</span></div>'+bands:'<p class="finder">All assessments graded.</p>')+
 '<div class="caption"><span>'+(pending?'Only ungraded assessments are shown.':'A dash means the score is pending.')+'</span><span>'+(missingNames.length?'Pending · '+missingNames.join(', '):'All scores posted')+'</span></div>'
 const change=document.createElement('button')
 change.className='switchRecord';change.textContent='Change student';change.onclick=restart
 box.querySelector('.person').append(change)
 pointChart(box,r,groups)
 if(!pending) mountOrbit(box,r,groups)
 pulse.record(String(r[1]));cheer(r,pending);fx.cards(!missingNames.length)
}

function mode(){
 document.body.classList.toggle('guest',masked());
 document.body.classList.toggle('editing',!!owner);
 document.body.classList.toggle('reader',!!directory&&!owner);

 const reader=!!directory&&!owner
 if(reader&&search.parentElement!==hero)hero.append(search)
 if(!reader&&search.parentElement===hero)$('sort').before(search)
 $('sort').hidden=masked()||reader;
 $('sort').options[3].hidden=$('sort').options[4].hidden=masked();

 updateStudentButton();
 $('lock').textContent=owner?'Sign out':'TA sign in';
 $('status').textContent=owner?'TA editing':reader?'Student · Read only':'View only';
 for(const id of ['load','export','undo','bulk'])$(id).hidden=!owner;
 $('desk').classList.toggle('viewing',!owner);
 const x=$('grid').scrollLeft;
 render();$('grid').scrollLeft=x;
}
let version=-1,master,busy=false,conflict=false;
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
async function derive(master,name){
 const key=await crypto.subtle.importKey('raw',master,{name:'HMAC',hash:'SHA-256'},false,['sign']);
 return new Uint8Array(await crypto.subtle.sign('HMAC',key,bytes('gradebook3259/'+name)))
}
async function lookup(raw){return hex(await crypto.subtle.digest('SHA-256',raw))}
async function seal(raw,data){
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const k=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt']);
 return packBytes([...iv,...new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,bytes(JSON.stringify(data))))])
}
const rosterKey=id=>'•••'+String(id)[3]+'••'+String(id).slice(-4)
const activeRow=r=>true // Configure enrollment separately for each course.
async function envelopes(raw,list){
 const secret=await derive(raw,'roster');
 const records={scores:list.map(r=>[rosterKey(r[1]),...r.slice(2)])};
 records[await lookup(secret)]=await seal(secret,list);
 return records
}
async function api(route,params,signal){
 let response;try{response=await fetch('/api/'+route,{signal,method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(params)})}catch(err){if(err.name!=='AbortError')window.spark?.repair();throw err}
 if(response.status>=500)window.spark?.repair();
 if(response.status===409)conflict=true;
 if(!response.ok)throw Error(String(response.status));
 return response.json()
}
async function readRecord(secret,known=-1){
 const {rev,value}=await api('read',{id:await lookup(secret),known});
 if(rev===known)return null;
 const b=unpack(value),k=await crypto.subtle.importKey('raw',secret,'AES-GCM',false,['decrypt']);
 const data=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12))));
 return {data,rev}
}
let directory=null,courseError=false,studentCode=null;
const masked=()=>!owner&&!directory;

function updateStudentButton(){
 $('studentOpen').hidden=!!owner;
 $('studentOpen').textContent=directory?'Sign out':'Student sign in'
}
function leaveView(){
 if(location.hash)history.replaceState(null,'',location.pathname+location.search);
 document.body.inert=true
 $('desk').style.visibility='hidden'
 $('query').value='';$('access').value='';$('studentText').value=''
 fx.bye()
}
$('studentOpen').onclick=()=>{
 if(owner)return;
 if(directory)return leaveView();
 $('studentError').textContent='';$('studentText').focus()
};

$('studentSubmit').onclick=()=>studentSignIn($('studentText').value);
$('studentText').onkeydown=e=>{if(e.key==='Enter')$('studentSubmit').click()};
async function studentSignIn(value){
 if(owner||directory||$('studentSubmit').disabled)return;
 $('studentSubmit').disabled=true;
 try{
  const code=value.replace(/[\s-]/g,'').toUpperCase();
  $('studentError').textContent='';
  if(!/^[A-Z]{10}$/.test(code))throw Error('format');
  pulse.enter();fx.loading(true);const result=await sequence.enter(signal=>api('student',{code},signal));
  if(owner||gate.open)return;
  if(!result.directory||!result.rows||result.rows.some(([id])=>!result.directory[id]))throw Error();
  clearSelection();studentCode=code;
  $('publicbar').prepend($('openLab'),$('taNote'));
  $('query').value='';$('sort').selectedIndex=0;pending=false;
  displayResults(result);pulse.ready();fx.success();
  window.scrollTo(0,0);showFarewell()
 }catch(e){fx.fail();$('studentError').textContent=e.name==='AbortError'||e.message==='cancelled'?'Sign-in interrupted. Please try again.':e.message==='format'?'Enter all 10 letters.':e.message==='403'?'Incorrect class code. Check iLearning and try again.':e.message==='429'?'Too many attempts. Try again in one minute.':'Unable to load the class roster. Please try again.';$('studentText').focus()}
 finally{fx.loading(false);document.body.classList.remove('sending');$('studentText').value='';$('studentSubmit').disabled=false}
}
async function boot(){
 if(location.hash.startsWith('#course='))history.replaceState(null,'',location.pathname+location.search);updateStudentButton();
 try{verifier=await crypto.subtle.importKey('spki',unpack(publicKey),ec,false,['verify']);ready=true}
 catch{$('status').textContent='TA sign-in requires HTTPS and Web Crypto'}
 await refresh()
}
function displayResults(result){
 if(result.migration){$('sync').textContent='The TA must sign in once to publish the latest saved scores.';return}
 if(result.layout||result.rows){
  directory=result.directory||null;
  rows=directory?result.rows.map(([id,...marks])=>[...directory[id],...marks]):result.layout.map(([id,...flags])=>[id,'',...flags.map(flag=>flag?true:null)]);
  version=result.rev;
  $('desk').classList.toggle('named',!!directory);
  $('admin').hidden=$('summary').hidden=false;
  $('query').placeholder=directory?'Search by name or ID':'Search last 4 digits';
  mode()
 }
 $('sync').textContent=(directory?'':'Public view · Sign in to see grades. The number after / shows the points graded so far. ')+'Updated '+new Date().toLocaleTimeString()
}
async function refresh(){
 if(owner||busy||document.hidden)return;
 busy=true;fx.refresh('busy');
 const current=studentCode;
 try{
 const result=await api(current?'student':'scores',current?{code:current,known:version}:{known:version});
 if(owner||current!==studentCode){fx.refresh('');return}
 displayResults(result);fx.refresh('done');
 }catch{fx.refresh('');if(!owner)$('sync').textContent=rows.length?'Refresh failed. Showing previously loaded scores.':'Scores unavailable. Check the D1 binding named DB, then refresh.'}
 finally{busy=false}
}
$('checknow').onclick=refresh;document.addEventListener('visibilitychange',refresh);setInterval(refresh,60000);
async function unlock(token){
 const k=await crypto.subtle.importKey('raw',unpack(token.trim()),'AES-GCM',false,['decrypt']);
 const b=unpack(wrapped),secret=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12));
 const signer=await crypto.subtle.importKey('pkcs8',secret,ec,false,['sign']);
 const test=crypto.getRandomValues(new Uint8Array(24));
 if(!await crypto.subtle.verify(sig,verifier,await crypto.subtle.sign(sig,signer,test),test))throw Error();
 const raw=unpack(token.trim()),snapshot=await readRecord(await derive(raw,'roster'));
 const migrate=snapshot.rev>0&&(await api('scores',{})).migration;
 master=raw;version=snapshot.rev;rows=snapshot.data.filter(activeRow);owner=signer;
 $('summary').hidden=false;$('admin').hidden=false;$('publicbar').hidden=true;$('query').value='';$('query').placeholder='Search by name or ID';$('sort').options[3].hidden=$('sort').options[4].hidden=false;mode();
 if(migrate)save();
}
function ask(cell){
 if(owner)return;
 focusCell=cell?.dataset?.i!=null?'input[data-j="'+cell.dataset.j+'"][data-i="'+cell.dataset.i+'"]':null;
 $('error').textContent='';
 if(!$('gate').open)$('gate').showModal();$('access').focus();if(!ready)$('error').textContent='Sign-in requires HTTPS in a modern browser.'
}
const gate=$('gate');
gate.onclose=()=>{$('access').value='';$('error').textContent=''};
async function signIn(value){
 if(!ready||owner||$('submitKey').disabled)return;
 $('error').textContent='';gate.querySelector('.dismiss').disabled=$('submitKey').disabled=$('choose').disabled=true;
 try{
 if(!value.trim())throw Error('empty');
 pulse.prime();await unlock(value);gate.close();pulse.staff()
 }catch(e){$('error').textContent=e.message==='empty'?'Paste your TA key or choose its text file.':e.message==='503'?'Database unavailable. Check the DB binding.':e.message==='404'?'Roster unavailable. Check the deployed database.':e.name==='TypeError'||/^5/.test(e.message)?'Connection failed. Please retry.':'Invalid TA key. Use the original TA access key.'}
 finally{$('access').value='';gate.querySelector('.dismiss').disabled=$('submitKey').disabled=$('choose').disabled=false}
}
gate.oncancel=e=>{if($('submitKey').disabled)e.preventDefault()};
$('submitKey').onclick=()=>signIn($('access').value);
$('access').onkeydown=e=>{if(e.key==='Enter')$('submitKey').click()};
$('choose').onclick=()=>{pulse.prime();$('token').click()};
$('token').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{if(f.size>200)throw Error();await signIn(await f.text())}
 catch{$('error').textContent='Choose the original TA key text file.'}
};
$('lock').onclick=async()=>{
 if(!owner)return ask();
 await queue;
 if(dirty){msg('Export a backup before locking. Online save failed.');return}
 leaveView()
};
$('weights').innerHTML=[['Quizzes <small>5 × 3%</small>','15%'],['Homework <small>5 × 2%</small>','10%'],['Midterm exam','30%'],['Final exam','35%'],['Class participation','10%'],['Total','100%']].map(([a,b])=>'<div class="weights"><span>'+a+'</span><b>'+b+'</b></div>').join('');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
// Store each input at its existing hundredth precision and round the combined points just once.
const score=r=>Math.round(cols.reduce((a,i)=>a+Math.round((r[i+2]??0)*100)*w[i]*(100/max(i)),0)/10000),done=r=>cols.reduce((a,i)=>a+(r[i+2]==null?0:w[i]),0),fmt=n=>Number(n.toFixed(2)),missing=()=>cols.filter(i=>rows.some(r=>r[i+2]==null));
function msg(s){$('notice').textContent=s;$('notice').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('notice').hidden=true,3500)}
function save(){
 if(!owner||conflict)return;
 dirty=true;let v=++revision,copy=rows.map(r=>r.slice());
 $('status').textContent='Saving…';
 queue=queue.then(async()=>{
 if(conflict||v!==revision)return;
 const payload=JSON.stringify({rev:version,records:await envelopes(master,copy)});
 const stamp=packBytes(new Uint8Array(await crypto.subtle.sign(sig,owner,bytes('gradebook-3259-v1:'+payload))));
 const result=await api('write',{payload,stamp});
 version=result.rev;
 if(v===revision){dirty=false;$('status').textContent='Saved online';$('alert').hidden=true}
 }).catch(()=>{
 $('status').textContent='Unsaved';$('alert').hidden=false;
 $('alert').textContent=conflict?'A newer version exists. Export Excel as a backup and reload before editing again.':'Save failed. Check your connection and retry.';
 if(!conflict){const retry=document.createElement('button');retry.textContent='Retry save';retry.onclick=save;$('alert').append(retry)}
 msg($('alert').textContent);if(conflict)document.querySelectorAll('td input').forEach(e=>e.readOnly=true)
 })
}
window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=true}};
function stats(){
let n=rows.length,weights=rows.map(done),rate=weights.reduce((a,b)=>a+b,0)/n;
$('count').textContent=n;$('avg').textContent=masked()?'•••':(rows.reduce((a,r)=>a+score(r),0)/n).toFixed(2);$('out').textContent=' / '+(weights.every(v=>v===weights[0])?weights[0]:100);
$('rate').textContent=fmt(rate)+'%';$('bar').style.width=rate+'%';$('missing').textContent=missing().length;
$('left').textContent=rows.reduce((a,r)=>a+r.slice(2).filter(v=>v==null).length,0)+' blank scores';$('undo').disabled=!historyStack.length;
}
function render(){$('desk').classList.toggle('filtered',pending);
stats();active=pending?missing():cols;
if(directory&&!owner){showStudent();return}
$('match').replaceChildren()
$('all').classList.toggle('on',!pending);$('pending').classList.toggle('on',pending);$('heading').textContent=pending?'Pending scores':'Student scores';
let groups=[[0,4,'Quizzes','q'],[5,9,'Homework','h'],[10,11,'Exams','x'],[12,12,'Class','c']];
$('head').innerHTML='<tr><th rowspan="2" class="student">'+((owner||directory)?'Student / ID':'Masked ID')+'</th>'+groups.map(([a,b,l,c])=>{let g=active.filter(i=>i>=a&&i<=b);return g.length?'<th class="group '+c+' sep" colspan="'+g.length+'">'+l+' · '+g.reduce((v,i)=>v+w[i],0)+'%</th>':''}).join('')+'<th rowspan="2" class="total">Score<small>Earned / graded</small></th></tr><tr>'+active.map(i=>'<th class="'+([5,10,12].includes(i)?'sep ':'')+'sub'+(i<5?'q':i<10?'h':i<12?'x':'c')+'" title="'+labels[i]+' out of '+max(i)+'">'+(i===12?'Part.':labels[i])+'<small>'+w[i]+'%</small></th>').join('')+'</tr>';
$('head').parentElement.style.minWidth=pending&&active.length<=3?'520px':'990px';
let normalize=value=>value.normalize('NFKC').toLowerCase().replace(/\s+/g,''),q=normalize($('query').value),list=rows.map((r,j)=>j).filter(j=>rows[j].slice(0,2).some(value=>normalize(value).includes(q))&&(!pending||done(rows[j])<100));
let order=$('sort').selectedIndex;
if(order&&!masked())list.sort((a,b)=>order<=2?(score(rows[b])-score(rows[a]))*(order===1?1:-1):rows[a][4-order].localeCompare(rows[b][4-order]));
$('body').innerHTML=list.map(j=>{let r=rows[j],name=esc(r[0]);return '<tr><td class="student"><div class="line"><span class="num">'+String(j+1).padStart(2,'0')+'</span><div class="who"><b title="'+name+'">'+name+'</b><small>'+esc(r[1])+'</small></div><button class="report" title="Download individual score report" aria-label="Download report for '+name+'" data-report="'+j+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 2h10l4 4v16H5Z M14 2v6h5 M8 12h8 M8 16h5"/></svg></button></div></td>'+active.map(i=>masked()?'<td class="concealed '+([5,10,12].includes(i)?'sep':'')+'" aria-label="Score hidden">•••</td>':!owner?'<td class="'+([5,10,12].includes(i)?'sep ':'')+(r[i+2]==null?'blank':'')+'">'+(r[i+2]??'—')+'</td>':'<td class="'+([5,10,12].includes(i)?'sep':'')+'"><input '+(owner?'':'readonly title="TA key required to edit"')+' autocomplete="off"  inputmode="decimal" aria-label="'+name+' '+labels[i]+'" data-j="'+j+'" data-i="'+i+'" placeholder="'+(owner?' ':'—')+'" value="'+(r[i+2]??'')+'"></td>').join('')+'<td class="total" id="s'+j+'">'+total(r)+'</td></tr>'}).join('')||'<tr><td colspan="'+(active.length+2)+'">'+(pending&&!active.length?'All assessments graded.':'No matching students.')+'</td></tr>';
$('shown').textContent=list.length+' of '+rows.length+' students';$('grid').scrollTop=0;
}
function total(r){return (masked()?'•••':score(r))+' <small style="font-weight:400;color:#59777a">/ '+done(r)+'</small>'}
function parse(v,i){v=v.trim();if(!v)return null;if(!/^\d{1,3}(\.\d{1,2})?$/.test(v)||Number(v)>max(i))throw Error(labels[i]+' must be 0–'+max(i)+' with up to two decimals, or blank.');return Number(v)}
function commit(changes){if(!owner||conflict)return;
let old=[];for(let [e,v] of changes){let j=+e.dataset.j,i=+e.dataset.i,r=rows[j];e.value=v??'';if(r[i+2]===v)continue;fx.cell(e);old.push([j,i,r[i+2]]);r[i+2]=v;$('s'+j).innerHTML=total(r)}
if(old.length){historyStack.push(old);save();stats();if(pending&&!missing().length)render()}}
$('body').onchange=({target:e})=>{if(!owner)return;let i=+e.dataset.i;try{commit([[e,parse(e.value,i)]])}catch(err){msg(err.message);e.value=rows[e.dataset.j][i+2]??''}};
$('body').onfocusin=e=>{if(owner)e.target.select?.()};
$('body').onkeydown=e=>{if(!e.target.matches('input'))return;if(!owner){if(!e.ctrlKey&&!e.metaKey&&(e.key.length===1||['Delete','Backspace','Enter','F2'].includes(e.key))){e.preventDefault();ask(e.target)}return}if(['Enter','ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();let t=e.target,tr=t.closest('tr'),next=(e.key==='ArrowUp'||e.shiftKey?tr.previousElementSibling:tr.nextElementSibling)?.querySelector('[data-i="'+t.dataset.i+'"]');if(next)next.focus();else t.blur()}};
$('body').onpaste=e=>{if(!owner){e.preventDefault();return ask(e.target)}let s=e.clipboardData.getData('text').replace(/\r/g,'').replace(/\n$/,'');if(!/[\t\n]/.test(s))return;e.preventDefault();let t=e.target,tr=t.closest('tr'),changes=[];try{for(let line of s.split('\n')){let k=t.closest('td').cellIndex;for(let value of line.split('\t')){let cell=tr?.cells[k++]?.querySelector('input');if(!cell)throw Error('Paste exceeds the visible grid.');changes.push([cell,parse(value,+cell.dataset.i)])}tr=tr.nextElementSibling}if(confirm('Paste '+changes.length+' scores in the displayed row order? Blank cells will clear scores.'))commit(changes)}catch(err){msg(err.message)}};
$('undo').onclick=()=>{if(!owner||!historyStack.length)return;let y=$('grid').scrollTop;let restored=historyStack.pop();for(let [j,i,v] of restored)rows[j][i+2]=v;save();render();fx.undo(restored);$('grid').scrollTop=y};
$('query').oninput=()=>{clearSelection();render()};$('sort').onchange=render;$('rules').onclick=()=>$('info').showModal();
$('all').onclick=()=>{pending=false;render()};$('pending').onclick=()=>{pending=true;render()};
// Read the first worksheet of the course workbook locally.
const headers=['Name','ID',...labels.slice(0,10),'Mid Term','Final Exam','Class Participation','Final Score'];
async function readExcel(f){
if(f.size>10000000)throw Error('Workbook exceeds 10 MB.');
let buf=await f.arrayBuffer(),dv=new DataView(buf),u=i=>dv.getUint16(i,true),d=i=>dv.getUint32(i,true),dec=new TextDecoder(),parts={},p=buf.byteLength-22;
while(p>=0&&d(p)!==0x06054b50)p--;
if(p<0)throw Error('Select an .xlsx workbook.');
let n=u(p+10),pos=d(p+16);
for(let k=0;k<n;k++){let len=u(pos+28),name=dec.decode(buf.slice(pos+46,pos+46+len)),o=d(pos+42),start=o+30+u(o+26)+u(o+28);
if(['xl/worksheets/sheet1.xml','xl/sharedStrings.xml'].includes(name)){
if(d(pos+24)>12000000)throw Error('Sheet too large.');
let blob=new Blob([buf.slice(start,start+d(pos+20))]),xml=u(pos+10)===0?await blob.text():await new Response(blob.stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
parts[name]=new DOMParser().parseFromString(xml,'application/xml')}
pos+=46+len+u(pos+30)+u(pos+32)}
let strings=Array.from(parts['xl/sharedStrings.xml']?.querySelectorAll('si')||[],e=>e.textContent),data=[],seen=new Set(),norm=s=>String(s).toLowerCase().replace(/\s/g,'');
const records=parts['xl/worksheets/sheet1.xml'].querySelectorAll('row');let processed=0;for(let tr of records){if(processed%25===0)await fx.progress(processed,records.length);processed++;
let a=Array(15).fill('');
for(let c of tr.querySelectorAll('c')){let ref=c.getAttribute('r');if(!/^[A-O]\d+$/.test(ref))continue;let v=c.querySelector('v')?.textContent||'',type=c.getAttribute('t');a[ref.charCodeAt(0)-65]=(type==='s'?strings[+v]:type==='inlineStr'?c.querySelector('is').textContent:v).trim()}
if(tr.getAttribute('r')==='1'){if(a.some((v,i)=>norm(v)!==norm(headers[i])))throw Error('Use the original gradebook columns A–O in order.');seen.add('');continue}
if(!a.some(Boolean))continue;
if(/^\d+(?:\.\d+)?e[+]?\d+$/i.test(a[1]) && Number.isSafeInteger(Number(a[1])))a[1]=String(Number(a[1]));
if(!seen.has('')||!a[0]||!a[1]||seen.has(a[1]))throw Error('Check the headers, names and unique IDs on row '+tr.getAttribute('r'));
if(!activeRow(a))continue;seen.add(a[1]);data.push([a[0],a[1],...a.slice(2).map(parse)])}
if(!data.length)throw Error('No student records found.');return data}
$('load').onclick=()=>owner?$('file').click():ask();
$('file').onchange=async e=>{let f=e.target.files[0];if(!f)return;e.target.value='';try{let current=owner;if(!current)return;let incoming;try{fx.importing();incoming=await readExcel(f);await fx.progress(incoming.length+1,incoming.length+1)}finally{fx.finish()}if(current!==owner||conflict)return;if(incoming.length!==rows.length||incoming.some(r=>!rows.some(q=>q[1]===r[1]&&q[0]===r[0])))throw Error('Student names and IDs must match the enrolled roster.');if(!demo&&!confirm('Replace all local grades with '+incoming.length+' students from this workbook? Export first to keep current edits.'))return;rows=incoming;demo=false;$('demo').hidden=true;historyStack=[];pending=false;$('query').value='';$('sort').selectedIndex=0;save();render();msg('Imported '+rows.length+' students.')}catch(err){msg(err.message)}};
// Store uncompressed OOXML parts in a ZIP archive.
function zip(parts){
let enc=new TextEncoder(),files=[],dir=[],offset=0,size=0;
function pack(...values){let bytes=[];for(let v of values){let x=Array.isArray(v)?v[0]:v;bytes.push(x&255,x>>>8&255);if(Array.isArray(v))bytes.push(x>>>16&255,x>>>24&255)}return new Uint8Array(bytes)}
for(let [path,source] of Object.entries(parts)){
let name=enc.encode(path),data=enc.encode(source),crc=-1;
for(let b of data){crc^=b;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
let h=pack(20,0,0,0,33,[~crc],[data.length],[data.length],name.length,0);
files.push(pack([0x04034b50]),h,name,data);dir.push(pack([0x02014b50],20),h,pack(0,0,0,[0],[offset]),name);offset+=30+name.length+data.length;size+=46+name.length}
let n=Object.keys(parts).length;return new Blob([...files,...dir,pack([0x06054b50],0,0,n,n,[size],[offset],0)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
function workbook(){
let ns='http://schemas.openxmlformats.org/',rel=ns+'officeDocument/2006/relationships',main=ns+'spreadsheetml/2006/main',mime='application/vnd.openxmlformats-officedocument.spreadsheetml.',link=(type,path)=>'<Relationships xmlns="'+ns+'package/2006/relationships"><Relationship Id="rId1" Type="'+rel+'/'+type+'" Target="'+path+'"/></Relationships>';
let sheet=[headers,...rows].map((r,j)=>{let k=j+1;return '<row r="'+k+'">'+r.map((v,i)=>{let c='<c r="'+String.fromCharCode(65+i)+k+'"';return v===null?'':typeof v==='string'?c+' t="inlineStr"><is><t>'+esc(v)+'</t></is></c>':c+'><v>'+v+'</v></c>'}).join('')+(j?'<c r="P'+k+'"><f>ROUND((SUM(C'+k+':G'+k+')*3+SUM(H'+k+':L'+k+')*2+M'+k+'*30+N'+k+'*35+O'+k+'*100)/100,0)</f><v>'+score(r)+'</v></c>':'')+'</row>'}).join('');
return zip({'[Content_Types].xml':'<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="'+mime+'sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="'+mime+'worksheet+xml"/></Types>','_rels/.rels':link('officeDocument','xl/workbook.xml'),'xl/workbook.xml':'<workbook xmlns="'+main+'" xmlns:r="'+rel+'"><sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets><calcPr fullCalcOnLoad="1"/></workbook>','xl/_rels/workbook.xml.rels':link('worksheet','worksheets/sheet1.xml'),'xl/worksheets/sheet1.xml':'<worksheet xmlns="'+main+'"><sheetViews><sheetView workbookViewId="0"><pane xSplit="2" ySplit="1" topLeftCell="C2" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="1" width="40" customWidth="1"/><col min="2" max="2" width="17" customWidth="1"/><col min="3" max="12" width="10" customWidth="1"/><col min="13" max="16" width="22" customWidth="1"/></cols><sheetData>'+sheet+'</sheetData><autoFilter ref="A1:P'+(rows.length+1)+'"/></worksheet>'})}
$('export').onclick=()=>{if(!owner)return;fx.fold();let a=document.createElement('a');a.href=URL.createObjectURL(workbook());a.download=(demo?'Demo-':'')+'Computer-Organization-Grades-'+new Date().toISOString().slice(0,10)+'.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);if(conflict)dirty=false};
function report(j){
 const r=rows[j];
 return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src &apos;none&apos;;style-src &apos;unsafe-inline&apos;"><title>Computer Organization • Score report</title><style>body{background:#edf3fb;color:#192d4e;font:15px Arial,sans-serif;margin:3% auto;padding:12px;max-width:650px}main{background:white;border-radius:18px;overflow:hidden}header{padding:25px;background:linear-gradient(120deg,#15274f,#2a448f);color:white}small{color:#9df6dc;letter-spacing:1px}h1{font-size:25px}table{border-collapse:collapse;width:100%}th,td{text-align:right;padding:11px 20px;border-bottom:1px solid #e6edf6}th:first-child,td:first-child{text-align:left}th{background:#edf3ff}footer{background:#d9f8ef;color:#006450;padding:20px;font-size:19px;font-weight:bold}#gate #choose{background:#006f65;color:white;height:37px;font-size:13px}#error,#alert{color:#952937}#error:empty{display:none}.viewing td input{cursor:pointer}.viewing .report{display:none}.viewing td input:placeholder-shown{background:#fff9ea;border:0}.viewing td input:placeholder-shown::placeholder{color:#947d4a}.viewing td input:focus{outline:1px solid #8b9ebd}#bulk{margin-left:auto}footer #left{margin-left:0}.tools{flex-wrap:wrap}#gate{border-top:5px solid #3067cd}#gate p{color:#455875}#gate #error{color:#aa3430}</style><main><header><small>FALL 2026</small><h1>Computer Organization</h1>'+esc(r[0])+' · '+esc(r[1])+'</header><table><tr><th>Assessment</th><th>Weight</th><th>Score</th></tr>'+cols.map(i=>'<tr><td>'+esc(headers[i+2])+'</td><td>'+w[i]+'%</td><td>'+(r[i+2]==null?'Pending':r[i+2]+' / '+max(i))+'</td></tr>').join('')+'</table><footer>Points earned &nbsp; '+score(r)+' / '+done(r)+'</footer></main></html>'
}
$('body').onclick=e=>{if(!owner)return;
 const b=e.target.closest('button[data-report]');if(!b)return;
 const j=Number(b.dataset.report),r=rows[j];
 if(!confirm('Download the individual score report for '+r[0]+' ('+r[1]+')?'))return;
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([report(j)],{type:'text/html'}));a.download='Computer-Organization-'+r[1]+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000)
};
$('bulk').onclick=()=>{
 if(!owner)return;
 let files={};rows.forEach((r,j)=>files['Computer-Organization-'+r[1].replace(/[^A-Za-z0-9_-]/g,'_')+'-'+(j+1)+'.html']=report(j));
 let a=document.createElement('a');a.href=URL.createObjectURL(zip(files).slice(0,undefined,'application/zip'));a.download='Student-Reports.zip';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
};
document.querySelectorAll('.dismiss').forEach(b=>b.onclick=()=>b.closest('dialog').close());
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
$('more').onclick=()=>$('info').showModal()
$('reveal').onclick=()=>{
 const t=$('studentText'),show=t.type==='password'
 t.type=show?'text':'password'
 $('reveal').setAttribute('aria-pressed',String(show))
 $('reveal').setAttribute('aria-label',show?'Hide class code':'Show class code')
 t.focus()
}
$('studentText').addEventListener('input',()=>{$('studentError').textContent=''})
$('body').addEventListener('focusin',({target})=>{
 if(!owner||!target.matches('input'))return
 $('head').rows[1]?.cells[target.closest('td').cellIndex-1]?.classList.add('current')
})
$('body').addEventListener('focusout',()=>document.querySelector('#head .current')?.classList.remove('current'))
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 const hero=document.querySelector('.hero')
 hero.onpointermove=e=>{
  if(!masked())return
  const box=hero.getBoundingClientRect()
  $('art').style.transform='translate('+((e.clientX-box.left)/box.width-.5)*16+'px,'+((e.clientY-box.top)/box.height-.5)*12+'px)'
 }
 hero.onpointerleave=()=>{$('art').style.transform=''}
}
const context=document.createElement('div')
context.id='context'
document.body.append(context)
$('body').addEventListener('focusin',({target})=>{
 if(owner&&target.matches('input')){
  const r=rows[+target.dataset.j],i=+target.dataset.i
  context.textContent=r[1]+'  ·  '+labels[i]+'  /  '+max(i)
 }
})
$('body').addEventListener('focusout',()=>context.textContent='')

const startup=new Promise(resolve=>document.addEventListener('DOMContentLoaded',()=>resolve(boot()),{once:true}));

;(()=>{
 const chip=document.getElementById('chip'), field=document.getElementById('studentText')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const motion=()=>!reduced.matches&&!document.body.classList.contains('paused')
 chip.onclick=()=>{
  const open=chip.getAttribute('aria-pressed')!=='true'
  chip.setAttribute('aria-pressed',String(open))
  chip.querySelector('span').textContent=open?'Reassemble':'Explore layers'
  pulse.prime();pulse.snap(open)
 }
 const eyes=document.getElementById('face')
 const scene=document.querySelector('.hero')
 scene.addEventListener('pointermove',e=>{
  if(!motion()||e.pointerType==='touch'||!document.body.classList.contains('guest'))return
  const r=chip.getBoundingClientRect(),x=Math.max(-1,Math.min(1,(e.clientX-r.x-r.width/2)*2/r.width)),y=(e.clientY-r.top)/r.height-.5
  eyes.style.transform='translate('+(x*10+y*8)+'px,'+(y*8-x*10)+'px)'
  chip.style.setProperty('--tilt',x*6+'deg')
 })
 scene.addEventListener('pointerleave',()=>{eyes.style.transform='';chip.style.removeProperty('--tilt')})
 field.addEventListener('input',()=>chip.style.setProperty('--lift',-Math.min(10,field.value.length)*3+'px'))
 field.addEventListener('blur',()=>chip.style.removeProperty('--lift'))
 for(const word of document.querySelectorAll('.guest .word')){
  const text=word.textContent
  word.setAttribute('aria-label',text)
  word.replaceChildren(...Array.from(text,(letter,i)=>{
   const span=document.createElement('span')
   span.textContent=letter;span.setAttribute('aria-hidden','true')
   span.style.setProperty('--i',i)
   span.style.setProperty('--angle',(i%2?-6:6)+'deg')
   return span
  }))
 }
})()
document.getElementById('lock').addEventListener('click',()=>{
 if(document.body.classList.contains('guest')){pulse.prime();pulse.snap(true)}
})
;(()=>{
 const mast=document.querySelector('.mast'),title=mast.textContent
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const chars=Array.from(title,(char,i)=>{
  const cell=document.createElement('span')
  cell.textContent=char;cell.setAttribute('aria-hidden','true');return cell
 })
 mast.setAttribute('aria-label',title)
 mast.setAttribute('role','heading');mast.setAttribute('aria-level','2')
 mast.replaceChildren(...chars)
 const wrap=document.createElement('div')
 wrap.className='layerTitle'
 mast.before(wrap);wrap.append(mast)
 const stack=document.createElement('button')
 stack.type='button';stack.className='layerStack';stack.title='Grading weights'
 stack.setAttribute('aria-label','Grading weights');stack.setAttribute('aria-haspopup','dialog')
 const shades=['#6355fa','#a973ff','#ec94d0','#ffbe91']
 stack.innerHTML='<svg viewBox="-84 -78 168 156" aria-hidden="true">'+shades.map((s,i)=>
 '<g style="--level:'+(1.5-i)+'"><path fill="#5136a9" d="M-76 0L0 27 76 0V7L0 36 -76 7Z"/><path fill="#331d81" d="M0 27L76 0V7L0 36Z"/><path fill="'+s+'" d="M-76 0L0 -29 76 0 0 29Z"/><path stroke="#ffffff96" stroke-width="2" fill="none" d="M-76 0L0 29 76 0"/>'+(i===3?'<path transform="matrix(1 .38 -1 .38 0 -2)" stroke="#622946" stroke-width="4" fill="none" d="M-18 -15H18V19H-18Z M-10 -6H10 M-10 2H10 M-10 10H3"/>':'')+'</g>').join('')+'</svg>'
 wrap.append(stack)
 stack.onclick=()=>$('info').showModal()
 chars.forEach((el,i)=>el.style.setProperty('--j',i))
})()
;(()=>{
 const dlg=document.getElementById('estimate'),fields=[...dlg.querySelectorAll('input')]
 let timer,current=null
 const cancel=()=>{clearTimeout(timer);current=null}
 function confirm(){
  const field=current;cancel()
  if(!dlg.open||!field||!field.validity.valid||field.value===''||fields.some(f=>!f.validity.valid))return
  const note=[440,494,554.37,659.25,740][fields.indexOf(field)]||440
  pulse.calc([[note,0,.24,.11],[note*1.5,.045,.29,.052]])
 }
 document.querySelector('[data-jump="estimate"]').addEventListener('click',()=>{
  cancel();pulse.calc([[392,0,.31,.11],[587.33,.068,.42,.09]])
 })
 for(const field of fields){
  field.addEventListener('input',()=>{cancel();current=field;timer=setTimeout(confirm,470)})
  field.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key==='Tab')confirm()})
 }
 document.getElementById('resetCalc').addEventListener('click',()=>{cancel();pulse.calc([[494,0,.21,.11],[330,.063,.31,.09]])})
 dlg.addEventListener('close',()=>{cancel();pulse.calc([[294,0,.32,.1]])})
})()
;(()=>{
 const panel=$('taPanel'),form=$('taForm'),status=$('taStatus'),list=$('taList'),send=$('taSend')
 let sent=false,token=crypto.randomUUID(),run=0
 $('taLater').onclick=()=>{$('taInvite').hidden=true}
 $('taStart').onclick=$('taInbox').onclick=()=>$('taNote').click()
 setTimeout(()=>{if(!owner&&!sent&&!panel.open&&!document.body.hasAttribute('data-returned'))$('taInvite').hidden=false},1400)
 panel.addEventListener('close',()=>{$('taCode').value='';run++;list.replaceChildren()})
 $('taNote').onclick=async()=>{
  $('taInvite').hidden=true
  $('taCodeLabel').hidden=!!studentCode||!!owner
  $('taCode').required=!studentCode&&!owner
  const current=++run
  form.hidden=!!owner||sent
  $('taTitle').textContent=owner?'Feedback inbox':'TA feedback'
  status.textContent=owner?'Loading responses…':sent?'Thank you for helping me improve! — M.S.D.':''
  panel.classList.toggle('inboxMode',!!owner);panel.showModal()
  if(!owner)return
  try{
   const time=Date.now(),stamp=packBytes(new Uint8Array(await crypto.subtle.sign(sig,owner,bytes('ta-inbox-v1:'+time))))
   const {results}=await api('inbox',{time,stamp})
   if(current!==run)return
   status.textContent=results.length?results.length+' response'+(results.length===1?'':'s'):'No responses yet.'
   for(const r of results){
    const card=document.createElement('article')
    const recent=r.comment.startsWith('[Grading] ')
    card.textContent=(r.rating?(recent?'Grading fairness':'Helpfulness')+' · '+r.rating+'/5\n':'')+r.comment
    list.append(card)
   }
  }catch{if(current===run)status.textContent='Could not load feedback. Close and reopen to retry.'}
 }
 form.onsubmit=async e=>{
  e.preventDefault()
  if(sent||send.disabled||owner)return
  const code=studentCode||$('taCode').value.replace(/[\s-]/g,'').toUpperCase()
  if(!/^[A-Z]{10}$/.test(code)){status.textContent='Enter the 10-letter class code from iLearning.';return}
  const grading=$('taGrading').value.trim(),improve=$('taBody').value.trim()
  const design=Number($('designRate').value),notes=$('designComment').value.trim()
  if(!design&&!notes&&!grading&&!improve&&!Number($('taRate').value)){status.textContent='Please answer at least one question.';return}
  const comment='[Grading] '+(grading||'—')+'\n\nWhat to improve: '+(improve||'—')+(design||notes?'\n\nWebsite design'+(design?' · '+design+'/5':'')+(notes?'\n'+notes:''):'')
  send.disabled=true;status.textContent='Sending…'
  try{
   const response=await api('feedback',{code,token,rating:Number($('taRate').value),comment})
   if(!response.ok)throw Error()
   sent=true;form.reset();form.hidden=true;window.spark.thanks()
  }catch(e){status.textContent=e.message==='403'?'Check the class code and try again.':e.message==='429'?'Please try again in one minute.':'Could not send your feedback. Please try again.'}
  finally{send.disabled=false}
 }
})()
