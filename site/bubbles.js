;(()=>{
 const body=document.body,screen=document.createElement('canvas'),ctx=screen.getContext('2d')
 if(!ctx)return
 screen.id='ink';screen.setAttribute('aria-hidden','true');body.prepend(screen)
 const tau=2*Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=()=>Math.random(),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const disabled=()=>document.hidden||reduce.matches||body.matches('.paused,.menuOpen,.sending')||document.querySelector('dialog[open]')
 let width,height,mobile,day,guest,frame=0,last=0,clock=0,orbs=[],drops=[],rings=[],mouse,origin,tally=0,flashTimer,trailTime=0
 const paint=['#70fbef','#8dbfff','#e19fff','#ffc5e4','#ffe391']
 // Each tile is a lit surface of two smoothly joined droplets.
 const cache=new Map()
 function texture(step){
  const key=day?step+33:step
  if(cache.has(key))return cache.get(key)
  const tile=document.createElement('canvas');tile.width=216;tile.height=140
  const c=tile.getContext('2d'),im=c.createImageData(216,140),buf=im.data
  const d=.32+1.46*step/32
  for(let j=0;j<140;j++)for(let i=0;i<216;i++){
   const x=(i-70)/62,y=(j-70)/62
   const a=1-x*x-y*y,b=.155-(x-d)**2-y*y
   const h=clamp(.5+.5*(a-b)/.65,0,1),v=b+(a-b)*h+.65*h*(1-h)
   if(v<=0)continue
   const z=Math.sqrt(v),nx=x-d*(1-h),len=Math.hypot(nx,y,z),X=nx/len,Y=y/len,Z=z/len
   const rim=(1-Z)**2, edge=(1-Z)**6
   const spec=Math.max(0,-.48*X-.74*Y+.47*Z)**75
   const glint=Math.max(0,.39*X+.86*Y+.32*Z)**42
   const bend=Y+.35*X+.27*Math.sin(3.7*X+Z*3)
   const ribbon=Math.exp(-((bend+.32)**2)*64)
   const wave=Math.exp(-((bend+.21)**2)*10)
   const hue=5*Z+X*3-Y*2+wave*1.7
   const shine=spec+glint*.85+edge*.8+ribbon*.34
   const k=(j*216+i)*4
   buf[k]=93-(day?54:0)+78*Math.sin(hue)+shine*180
   buf[k+1]=175-(day?66:0)+70*Math.cos(hue+.34)+shine*106
   buf[k+2]=244-(day?27:0)+10*Math.cos(hue)+shine*24
   buf[k+3]=Math.min(240,9+rim*158+edge*102+shine*160+wave*28+Z*6)*Math.min(1,v*42)
  }
  c.putImageData(im,0,0);cache.set(key,tile);return tile
 }
 function resize(){
  width=innerWidth;height=innerHeight;mobile=width<761
  const scale=Math.min(devicePixelRatio||1,1.7,2300/width)
  screen.width=Math.round(width*scale);screen.height=Math.round(height*scale);ctx.setTransform(scale,0,0,scale,0,0)
  guest=body.classList.contains('guest');day=body.classList.contains('daylight')
  const count=mobile?9:clamp(Math.round(width*height/88000),13,22)
  const maxR=mobile?32:clamp(width*.044,42,68)
  orbs=Array.from({length:count},(_,i)=>{
   const side=i%2,depth=[.92,.62,.48,.76,.38,1,.55][i%7],r=maxR*depth
   const lane=(.5+i*.618034)%1
   return {i,side,lane,r,depth,y:height*(.14+.84*((.42+i*.276393)%1)),speed:8+depth*8+i%3*2,offset:0,v:0,age:3,alive:true}
  })
  dirty=true
  drops=[];rings=[];mouse=null
 }
 function bubble(b){
  const {x,y,r,i}=b,t=clock+i*7.8
  const near=mouse?clamp(1-Math.hypot(x-mouse.x,y-mouse.y)/(r+84),0,1):0
  const phase=b.depth>.7?16+16*Math.sin(t*.77+near*.65):0
  const ang=.4*Math.sin(t*.45)+i*2.4
  const wave=.082*Math.sin(t*1.36)+near*.095
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(1+wave,1-wave)
  const alpha=(b.opacity??(.58+.34*b.depth))*Math.min(1,b.age*1.8)
  const draw=(n,weight)=>{
   ctx.globalAlpha=alpha*weight
   ctx.drawImage(texture(n),-70*r/62,-70*r/62,216*r/62,140*r/62)
  }
  const n=Math.floor(phase),f=phase-n
  draw(n,1-f)
  if(f>0)draw(n+1,f)
  ctx.restore()
  if(b.depth>.7){
   const dist=(.32+1.46*phase/32)*r*(1+wave)
   b.tip={x:x+Math.cos(ang)*dist,y:y+Math.sin(ang)*dist}
  }
 }
 function sparkle(x,y,r,color){
  ctx.beginPath();ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x,y,x+r*.78,y);ctx.quadraticCurveTo(x,y,x,y+r)
  ctx.quadraticCurveTo(x,y,x-r*.78,y);ctx.quadraticCurveTo(x,y,x,y-r);ctx.fillStyle=color;ctx.fill()
 }
 function party(){
  const note=document.createElement('div');note.id='bubbleBuddy';note.setAttribute('role','status')
  note.innerHTML='<svg viewBox="0 0 74 68" aria-hidden="true" fill="none" stroke="#85fbe0" stroke-width="4" stroke-linecap="round"><path d="M24 4v9m12-9v9m12-9v9M24 54v9m12-9v9m12-9v9M4 23h10M4 34h10M4 45h10M59 23h10M59 34h10M59 45h10"/><rect x="12" y="11" width="49" height="45" rx="13" fill="#278c9d"/><path d="M10 24H63M14 24q2 24 19 6v-6m7 0v6q17 18 19-6" fill="#080e25" stroke="#080e25"/><path d="M22 28l-3 4m29-4-3 4" stroke="white" stroke-width="2"/><path d="M30 43q7 9 14 0" stroke="white"/></svg><span><b>5 bubbles popped!</b>Back to checking your grades! 😎</span>'
  document.getElementById('bubbleBuddy')?.remove();body.append(note)
  clearTimeout(flashTimer);flashTimer=setTimeout(()=>note.remove(),3100)
 }
 function hit(x,y){
  return orbs.filter(b=>b.alive&&b.age>.35&&(Math.hypot(x-b.x,y-b.y)<Math.max(17,b.r+6)||b.tip&&Math.hypot(x-b.tip.x,y-b.tip.y)<b.r*.43+4)).sort((a,b)=>b.r-a.r)[0]
 }
 function pop(b){
  b.alive=false;b.age=0;tally++
  const freq=[523,659,784,988,1175][(tally-1)%5]
  pulse.calc([[freq,0,.135,.075],[freq*1.5,.03,.08,.032]])
  rings.push({x:b.x,y:b.y,r:b.r,age:0})
  for(let j=0;j<20;j++){
   const a=tau*j/20,speed=40+pick()*100
   drops.push({x:b.x+b.r*.72*Math.cos(a),y:b.y+b.r*.72*Math.sin(a),vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-25,r:1+pick()*4,i:j,age:0,life:.38+pick()*.48})
  }
  if(tally===5){party();pulse.calc([[1318,.12,.24,.052],[1568,.23,.45,.045]])}
 }
 // Dim the film over lettering and keep active inputs clear. Only measure on layout changes.
 let dirty=true,masks=[],measured=0
 function protect(now){
  if(dirty||now-measured>950){
   dirty=false;measured=now;masks=[]
   const add=(el,fade,trim=0)=>{
    const a=el.getBoundingClientRect()
    if(a.width&&a.bottom>0&&a.top<height&&a.left<width&&a.right>0)
     masks.push([a.left,a.top+trim,a.width,a.height-2*trim,fade])
   }
   document.querySelectorAll('header, #studentGate .entry, .search, input:focus, #taInvite, #musicPanel').forEach(el=>add(el,1))
   document.querySelectorAll('h1, .dept, .eyebrow, #newYear27, #hint, #studentGate label, .mark, .points, .category, .person, .earned, .avatar, .tools, .tabs, .caption, .headings, #head, .finder h2, .finder p, #overview button, #taNote').forEach(el=>add(el,.82))
   if(body.classList.contains('editing')){
    for(const row of document.querySelectorAll('#body tr')){
     const a=row.getBoundingClientRect()
     if(a.top>height)break
     if(a.bottom>0)add(row,.81,Math.max(0,(a.height-23)/2))
    }
   }
  }
  ctx.save();ctx.globalCompositeOperation='destination-out'
  ctx.fillStyle='#000'
  for(const [x,y,w,h,fade] of masks){
   ctx.globalAlpha=fade;ctx.fillRect(x,y,w,h)
   if(h>25){
    for(let pad=3;pad<=12;pad+=3){
     ctx.globalAlpha=.24*fade;ctx.fillRect(x-pad,y-pad,w+pad*2,h+pad*2)
    }
   }
  }
  ctx.restore()
 }
 for(const event of ['scroll','focusin','focusout'])document.addEventListener(event,()=>{dirty=true},true)
 new MutationObserver(()=>{dirty=true}).observe(document.getElementById('desk'),{subtree:true,childList:true})
 function tick(now){
  if(disabled()){stop();return}
  frame=requestAnimationFrame(tick)
  if(now-last<24)return
  const dt=Math.min(.055,(now-last)/1000);last=now;clock+=dt
  ctx.clearRect(0,0,width,height)
  for(const b of orbs){
   b.age+=dt
   if(!b.alive){if(b.age<1.4)continue;b.alive=true;b.age=0;b.y=height*(.4+.5*pick());b.lane=pick()}
   const s=b.side?-1:1,r=b.r
   const home=width*(.045+.91*b.lane)+Math.sin(clock*.45+b.i*2.3)*Math.min(49,width*.064)+Math.sin(clock*.19+b.i)*width*.037
   const dx=home+b.offset-(mouse?.x??-400),dy=b.y-(mouse?.y??-400),dist=Math.hypot(dx,dy)
   const force=mouse&&dist<155&&dist>r+9?-dx/dist*(155-dist)*2.35:0
   b.v+=(force-b.offset*10-b.v*4.2)*dt;b.offset=clamp(b.offset+b.v*dt,-r*.55,r*.55)
   b.x=clamp(home+b.offset,r*.43,width-r*.43)
   b.y-=dt*b.speed*(dist<r+12?.08:1)
   if(b.y<65-r){b.y=height+r;b.age=0;b.lane=(b.lane+.382)%1}
   bubble(b)
  }
  for(const p of rings){
   p.age+=dt;ctx.globalAlpha=Math.max(0,1-p.age*3);ctx.strokeStyle=day?'#367cf0':'#abfffa';ctx.lineWidth=1.6
   ctx.beginPath();ctx.arc(p.x,p.y,p.r+p.age*60,0,tau);ctx.stroke()
  }
  rings=rings.filter(p=>p.age<.34);ctx.globalAlpha=1
  for(const p of drops){
   p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.trail?-14:125)*dt
   const f=Math.max(0,1-p.age/p.life)
   if(p.trail){p.opacity=f*.8;bubble(p)}
   else{ctx.globalAlpha=f;sparkle(p.x,p.y,p.r*f*1.7,paint[p.i%paint.length]);ctx.globalAlpha=1}
  }
  drops=drops.filter(p=>p.age<p.life)
  protect(now)
 }
 function stop(){cancelAnimationFrame(frame);frame=0;ctx.clearRect(0,0,width,height);mouse=null;origin=null;document.getElementById('bubbleBuddy')?.remove()}
 function sync(){
  dirty=true
  if(disabled()){stop();return}
  if(guest!==body.classList.contains('guest'))resize()
  day=body.classList.contains('daylight')
  if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
 }
 const blocked=e=>e.target.closest('header,dialog,button,input,select,textarea,a,label,[contenteditable],.entry,.mark,#musicPanel,#taInvite,.search,.labPanel,[role=button]')
 document.addEventListener('pointermove',e=>{
  if(!frame||e.pointerType==='touch'||blocked(e)){mouse=null;return}
  mouse={x:e.clientX,y:e.clientY}
  if(performance.now()-trailTime>62&&drops.length<42&&guest&&e.target.closest('.intro,.dept,h1')===null){
   trailTime=performance.now()
   drops.push({...mouse,i:Math.floor(pick()*3),age:0,r:4+pick()*8,vx:pick()*22-11,vy:-30,life:.84,trail:true})
  }
 },{passive:true})
 document.addEventListener('pointerdown',e=>{
  origin=null
  if(!frame||blocked(e)||!e.isPrimary||e.button!==0)return
  const b=hit(e.clientX,e.clientY)
  if(b)origin={b,x:e.clientX,y:e.clientY}
 },{passive:true})
 document.addEventListener('pointerup',e=>{
  const tap=origin;origin=null
  if(!tap||!frame||blocked(e)||!tap.b.alive||Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>10)return
  if(body.classList.contains('editing')&&e.target.closest('td'))return
  pop(tap.b)
 },{passive:true})
 document.addEventListener('pointercancel',()=>origin=null)
 document.addEventListener('pointerout',e=>{if(!e.relatedTarget)mouse=null})
 new MutationObserver(sync).observe(body,{attributes:true,attributeFilter:['class']})
 new MutationObserver(sync).observe(body,{subtree:true,attributes:true,attributeFilter:['open']})
 document.addEventListener('close',sync,true)
 document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',sync)
 window.addEventListener('resize',()=>{resize();sync()});resize();sync()
})()

;(()=>{
 const start=Date.parse('2026-12-29T00:00:00+08:00'),midnight=Date.parse('2027-01-01T00:00:00+08:00'),end=Date.parse('2027-01-04T00:00:00+08:00')
 const badge=document.createElement('button')
 badge.type='button';badge.id='newYear27'
 badge.style.cssText='position:relative;pointer-events:auto;overflow:visible;display:inline-flex;align-items:center;gap:9px;margin:14px 0 0;padding:3px 13px;border:1px solid #81c5ed65;border-radius:30px;background:linear-gradient(105deg,#102745,#251c4d);color:#f1f6ff;font:600 13px Space,Arial;letter-spacing:.15px;cursor:pointer;box-shadow:0 0 20px #639bff1c'
 const quiet=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.matches('.paused, .menuOpen, :not(.guest)')||document.hidden||document.querySelector('dialog[open]')
 let timer,phase='',last=-Infinity
 function celebrate(){
  if(quiet()||performance.now()-last<3200||!badge.isConnected)return
  last=performance.now()
  const cat=badge.querySelector('.dashKitty')
  const pose=(offset,x,y,tilt,sy=1)=>({offset,transform:'translate('+x+'px,'+y+'px) rotate('+tilt+'deg) scale('+1/sy+','+sy+')'})
  cat.style.transformOrigin='25px 34px'
  const bead=badge.querySelector('.runBead')
  bead.animate([{transform:'translate(0px,0px)',opacity:0},{transform:'translate(0px,-3px)',opacity:1,offset:.12},{transform:'translate(46px,-6px)',opacity:1,offset:.62},{transform:'translate(63px,-10px) scale(1.08)',opacity:1,offset:.8},{transform:'translate(64px,-10px) scale(1.55)',opacity:0}],{duration:1700,fill:'backwards'})
  const frames=[pose(0,-87,0,0),pose(.115,-89,0,-3,.89)]
  for(let i=0;i<=25;i++){
   const t=i/25
   frames.push(pose(.13+.49*t,-89+48*(t*.68+.32*t*t),-2.4*Math.sin(4*Math.PI*t)**2,4+2*Math.sin(8*Math.PI*t),1-.035*Math.cos(8*Math.PI*t)))
  }
  frames.push(pose(.65,-38,0,5,.84))
  for(let j=1;j<=20;j++){
   const t=j/20
   frames.push(pose(.65+.27*t,-38+38*t,-52*t*(1-t),-13+23*t,1+.025*Math.sin(t*Math.PI)))
  }
  frames.push(pose(.94,1,0,5,.83),pose(.975,0,0,-2,1.035),pose(1,0,0,0))
  cat.style.transform='none'
  cat.animate(frames,{duration:1920})
  for(const [sel,x,sign] of [['.rearPaw',19,1],['.frontPaw',29,-1]]){
   const paw=badge.querySelector(sel)
   paw.style.transformOrigin=x+'px 26px'
   paw.animate([0,-24,-76,-39,0].map((a,i)=>({transform:'translateY('+(i===2?-2:0)+'px) rotate('+a*sign+'deg)'})),{delay:250,duration:245,iterations:4,easing:'ease-in-out'})
   paw.animate([0,22,8,-42,0].map(a=>({transform:'rotate('+a*sign+'deg)'})),{delay:1240,duration:655})
  }
  const tail=badge.querySelector('.softTail')
  tail.style.transformOrigin='17px 25px'
  tail.animate([0,14,-9,0].map(a=>({transform:'rotate('+a+'deg)'})),{duration:480,iterations:4,easing:'ease-in-out'})
  badge.querySelector('strong').animate([{transform:'rotateX(85deg) scale(.65)',opacity:.2},{transform:'rotateX(-15deg) scale(1.18)',opacity:1,offset:.65},{transform:'none'}],{delay:1670,duration:670,easing:'ease-out'})
  for(let n=0;n<3;n++)for(let i=0;i<16;i++){
   const dot=document.createElement('i'),a=i*Math.PI/8+n*.34,r=(i%2?37:62)*(innerWidth<500?.69:1)
   const color=['#91f6ff','#ffce73','#b8a1ff','#ffb7de'][(n+i)%4]
   dot.style.cssText='position:absolute;pointer-events:none;left:'+ [87,72,94][n]+'%;top:25%;width:3px;height:3px;border-radius:50%;background:'+color+';box-shadow:0 0 5px '+color
   badge.append(dot)
   const x=Math.cos(a)*r,y=Math.sin(a)*r
   const anim=dot.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'translateY(-4px)',offset:.19},{opacity:1,transform:'translate('+x*.77+'px,'+(y*.77-8)+'px)',offset:.53},{opacity:0,transform:'translate('+x+'px,'+(y+10)+'px) scale(.3)'}],{duration:1150,delay:1550+n*200,easing:'ease-out',fill:'both'})
   anim.onfinish=()=>dot.remove()
  }
 }
 function update(){
  clearTimeout(timer)
  const now=Date.now()
  if(now<start||now>=end){badge.remove();return}
  const next=now>=midnight?'Happy New Year!':'2026 →'
  if(phase!==next){
   phase=next
   badge.innerHTML=`<span style="color:#c6d6ff">2026</span>
   <span aria-hidden="true" style="position:relative;width:134px;height:38px;display:block;background:linear-gradient(90deg,#7485e0,#62f6da) left bottom 2px/100% 1px no-repeat">
   <svg width="134" height="36" viewBox="0 0 134 36" style="position:absolute;inset:0;overflow:visible;width:134px!important;height:36px!important;max-width:none!important;fill:none;stroke:none;transform:none!important">
   <path d="M1 34H133" stroke="#84dfff" stroke-dasharray="2 8" stroke-width="2"/>
   <path d="M56 15l1.3 3.7L61 20l-3.7 1.3L56 25l-1.3-3.7L51 20l3.7-1.3Z M19 7l1 2 2 1-2 1-1 2-1-2-2-1 2-1Z" fill="#ffdc8b"/>
   <g class="runBead" opacity="0" style="transform-origin:54px 15px"><circle cx="54" cy="15" r="7" fill="#658fed4d" stroke="#75ede7"/><path d="M49 14q1-4 5-4" fill="none" stroke="white" stroke-width="1.6"/></g>
   <g transform="translate(87 0)"><g class="dashKitty">
   <g class="bounceKitty" stroke-linecap="round" stroke-linejoin="round">
   <g class="softTail"><path d="M17 25Q6 29 6 19T1 15" stroke="#ffaf65" stroke-width="4" fill="none"/>
   <path d="M1 15Q4 13 5 16" stroke="#fff3d9" stroke-width="4" fill="none"/>
   </g><path class="rearPaw" d="M19 26l-6 6h-2" fill="none" stroke="#ffb35d" stroke-width="5"/>
   <path class="frontPaw" d="M29 26l5 6h2" fill="none" stroke="#ffb35d" stroke-width="5"/>
   <rect x="12" y="18" width="21" height="12" rx="6" fill="#edf9ff" stroke="#6585ad"/>
   <rect x="11" y="17" width="6" height="10" rx="2" fill="#7fa6fd" stroke="#132d54"/>
   <path d="M14 19v4" stroke="#aaffeb" stroke-width="2"/>
   <path d="M28 21Q18 12 10 15L4 11Q13 11 18 13L26 15Z" fill="#ff684d"/>
   <circle cx="32" cy="14" r="14" stroke="#98f4ff" stroke-width="1.6" fill="#183660"/>
   <path d="M22 16L23 5 29 10Q32 9 35 10L41 5 42 17Q42 24 32 24T22 16" fill="#ffb45f"/>
   <path d="M25 8l3 3-3 1M39 8l-3 3 3 1" fill="#e86c65"/>
   <path d="M26 19Q33 14 40 19Q38 24 33 24T26 19" fill="#fff6dd"/>
   <path d="M29 14v2m9-2v2" stroke="#10203e" stroke-width="2.2"/>
   <path d="M32 18h3l-1.5 2Z" fill="#442335"/>
   <path d="M31 20q1 2 2.5 0 1.5 2 2.5 0" stroke="#442335" fill="none" stroke-width=".9"/>
   <path d="M21 9Q24 2 31 2" stroke="#fff" stroke-width="1.6" fill="none"/>
   </g></g></g></svg></span>
   <strong style="color:#8cfaea;font-size:16px">2027</strong>`+(now>=midnight?'<span style="position:absolute;bottom:100%;left:0;width:100%;font-size:12px;color:var(--text)">Happy New Year!</span>':'')
   badge.title='Replay the New Year sprint'
   badge.setAttribute('aria-label','Replay the space cat sprint from 2026 to 2027')
   document.querySelector('.intro .eyebrow').after(badge)
   badge.querySelector('.dashKitty').style.transform='translateX(-87px)'
   setTimeout(celebrate,now-midnight>=0&&now-midnight<1000?0:700)
  }
  timer=setTimeout(update,Math.min(3600000,(now<midnight?midnight:end)-now+10))
 }
 badge.onclick=celebrate
 document.addEventListener('visibilitychange',update)
 document.addEventListener('click',()=>{if(quiet())badge.getAnimations({subtree:true}).forEach(a=>a.finish())})
 update()
})()
