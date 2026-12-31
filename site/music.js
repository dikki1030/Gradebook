;(()=>{
 const el=id=>document.getElementById(id), effects=el('sound')
 const trigger=document.createElement('button')
 trigger.id='musicMenu';trigger.type='button';trigger.title='Music and sound effects'
 trigger.setAttribute('aria-label',trigger.title);trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls','musicPanel')
 trigger.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M8 17V6l12-3v12M8 10l12-3"/><ellipse cx="5" cy="17.5" rx="3" ry="2.5"/><ellipse cx="17" cy="15.5" rx="3" ry="2.5"/></svg>'
 effects.before(trigger)
 const panel=document.createElement('section')
 panel.id='musicPanel';panel.hidden=true;panel.setAttribute('aria-label','Music and sound effects')
 panel.innerHTML='<div class="now"><button id="playMusic" aria-label="Play background music" type="button"></button><div><small>BACKGROUND MUSIC</small><strong>After Hours</strong></div><div class="levels" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div><label for="musicLevel">Volume <output id="musicValue"></output></label><input type="range" id="musicLevel" min="0" max="100" step="1"><div id="musicStatus" role="status"></div><div class="fxLine">Sound effects</div>'
 document.body.append(panel);panel.lastChild.append(effects)
 const play=el('playMusic'),level=el('musicLevel'),status=el('musicStatus')
 let ctx,gain,source,loading,active=false,offset=0,started=0,version=0
 level.value=25
 try{const v=localStorage.getItem('grade-music-volume');if(v!==null&&/^\d{1,3}$/.test(v))level.value=v}catch{}
 function volume(){
  el('musicValue').textContent=level.value+'%'
  level.setAttribute('aria-valuetext',level.value+' percent')
  if(gain)gain.gain.setTargetAtTime(Number(level.value)/100,ctx.currentTime,.035)
 }
 level.oninput=()=>{volume();try{localStorage.setItem('grade-music-volume',level.value)}catch{}}
 function paint(){
  const label=active?'Pause background music':'Play background music'
  play.setAttribute('aria-label',label);play.title=label
  play.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="'+(active?'M6 4h4v16H6zM14 4h4v16h-4z':'M6 3l15 9-15 9Z')+'"/></svg>'
  trigger.classList.toggle('playing',active);panel.classList.toggle('playing',active)
 }
 function pause(){
  ++version;active=false;status.textContent=''
  if(source){
   const t=ctx.currentTime
   offset=(offset+t-started)%source.buffer.duration
   gain.gain.cancelScheduledValues(t);gain.gain.setTargetAtTime(0,t,.015)
   source.stop(t+.09);source=null;gain=null
  }
  paint()
 }
 play.onclick=async()=>{
  if(active)return pause()
  const turn=++version;active=true;paint();status.textContent='Loading music…'
  try{
   ctx??=new (window.AudioContext||window.webkitAudioContext)()
   await ctx.resume()
   if(turn!==version)return
   if(!loading)loading=fetch('/after-hours.mp3').then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}).then(bytes=>ctx.decodeAudioData(bytes)).catch(e=>{loading=null;throw e})
   const buffer=await loading
   if(turn!==version)return
   gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination)
   source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;source.connect(gain)
   started=ctx.currentTime;source.start(0,offset);volume();status.textContent=''
  }catch{if(turn===version){pause();status.textContent='Music unavailable. Press play to retry.'}}
 }
 function close(){panel.hidden=true;trigger.setAttribute('aria-expanded','false')}
 function position(){
  const box=trigger.getBoundingClientRect()
  panel.style.left=Math.max(10,Math.min(innerWidth-panel.offsetWidth-10,box.right-panel.offsetWidth+34))+'px'
  panel.style.top=Math.max(8,Math.min(innerHeight-panel.offsetHeight-10,box.bottom+12))+'px'
 }
 trigger.onclick=()=>{
  if(!panel.hidden)return close()
  panel.hidden=false;trigger.setAttribute('aria-expanded','true');position();play.focus({preventScroll:true})
 }
 for(const ev of ['focusin','pointerdown'])document.addEventListener(ev,e=>{if(!panel.hidden&&!trigger.contains(e.target)&&!panel.contains(e.target))close()})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus()}})
 addEventListener('resize',()=>{if(!panel.hidden)position()})
 addEventListener('pagehide',pause)
 volume();paint()
})()
