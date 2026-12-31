;(()=>{
 const cat=`<svg class="jet" viewBox="0 0 180 186" aria-hidden="true" stroke="#131932" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
 <path class="tail" d="M69 148Q22 176 17 138T35 120" fill="none" stroke-width="14"/>
 <g class="leg1"><rect x="54" y="141" width="28" height="35" rx="12" fill="#ff8354"/><path d="M55 161h26" /></g><g class="leg2"><rect x="95" y="141" width="28" height="35" rx="12" fill="#ff8354"/><path d="M97 161h24"/></g>
 <rect x="34" y="101" width="47" height="49" rx="10" fill="#ff7345"/>
 <rect x="50" y="93" width="77" height="65" rx="23" fill="#fff3de"/>
 <path d="M62 151h54" stroke="#ff8450" stroke-width="8"/>
 <rect x="74" y="117" width="34" height="22" rx="6" fill="#343854"/><path d="M82 125h16" stroke="#69ffdf"/><circle cx="85" cy="132" r="2" fill="#ff985a" stroke="none"/>
 <path d="M53 111q-22 6-16 25q8 10 18 1l8-15" fill="#fff3de"/>
 <g class="wavePaw"><path d="M116 114q10-18 20-24l17 9q-10 32-32 35" fill="#fff3de"/><path d="M135 102q-17-17-8-23q4-2 8 4q-5-21 5-14l4 9q4-21 10-12v14q13-13 11 0l-7 16q-8 15-23 6" fill="#ff8657"/><ellipse cx="146" cy="93" rx="6" ry="5" fill="#fff3de" stroke="none"/></g>
 <rect x="50" y="96" width="79" height="15" rx="7" fill="#ff8757"/>
 <g class="visor"><rect x="24" y="9" width="126" height="94" rx="44" fill="#ff8d57"/><rect x="18" y="47" width="17" height="33" rx="7" fill="#ffce87"/><rect x="33" y="15" width="109" height="82" rx="37" fill="#96e6ff"/>
 <path fill="#1a2140" d="M48 65L47 27l23 16q19-7 39 0l19-18 1 40q6 32-40 30T48 65"/>
 <path d="M52 39l10 7-9 6zm70-2-8 9 9 5z" stroke="none" fill="#ff928a"/>
 <path d="M68 82q0-11 15-11l6-13 7 13q17 0 15 12Q89 99 68 82" fill="#fff4dd" stroke="none"/>
 <g class="blinky" fill="#adffe7" stroke="none"><ellipse cx="67" cy="61" rx="5" ry="8"/><ellipse cx="110" cy="61" rx="5" ry="8"/></g>
 <path d="M84 72h10l-5 5z" fill="#ef7f82" stroke-width="2"/><path d="M82 80q4 4 7-2 4 6 8 2" fill="none" stroke-width="2"/>
 <path d="M49 31q10-11 29-11" fill="none" stroke="white" opacity=".85" stroke-width="6"/></g></svg>`
 const bot=`<svg class="byte" viewBox="0 0 145 122" aria-hidden="true" stroke="#111933" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
 <path d="M41 87Q4 108 9 76t16-13" fill="none" stroke="#75e6da" stroke-width="6"/>
 <rect x="33" y="69" width="80" height="36" rx="17" fill="#5de0cb"/>
 <g fill="#243254"><circle cx="52" cy="101" r="13"/><circle cx="96" cy="101" r="13"/></g><path d="M48 101h8m36 0h8" stroke="#ffdf76"/>
 <g class="visor"><circle cx="43" cy="37" r="24" fill="#88ffde"/><circle cx="43" cy="37" r="13" fill="#4674a5"/>
 <circle cx="99" cy="30" r="23" fill="#88ffde"/><circle cx="99" cy="30" r="12" fill="#4674a5"/>
 <rect x="39" y="39" width="87" height="49" rx="23" fill="#9affea"/><rect x="51" y="45" width="69" height="36" rx="16" fill="#121b35"/>
 <path class="blinky" d="M66 62l5-6 5 6m20 0 5-6 5 6" stroke="#96ffe5" fill="none"/>
 <path d="M80 68q5 8 11 0" stroke="#ffad89" stroke-width="3" fill="none"/><circle cx="127" cy="66" r="7" fill="#ff9362"/></g></svg>`
 let dismissed=false,flight,tid
 const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('paused')
 const note=document.createElement('section')
 note.className='semester';note.setAttribute('aria-label','A message from your TA')
 note.innerHTML=`<div class="pair">${cat}${bot}</div><div class="letter"><div class="stamp">A NOTE FROM YOUR TA &nbsp; / &nbsp; FALL 2026</div><h2>Thank you for this semester, guys!</h2><p>I hope I was fair in my grading. I hope you had a great semester. Have even more fun in 2027!</p><div class="autograph"></div></div>`
 const repeat=document.createElement('button')
 repeat.className='readAgain';repeat.textContent='Semester message'
 const slot=document.getElementById('match'),foot=document.getElementById('bottom')
 foot.insertBefore(repeat,foot.lastElementChild)
 const modal=document.createElement('dialog')
 modal.className='farewellFrame';modal.setAttribute('aria-label','A note from your TA')
 document.body.append(modal);modal.append(note)
 const input=document.getElementById('query')
 const go=document.createElement('button')
 go.className='continueSearch'
 go.innerHTML='Continue to search <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 L9 17 L20 6 L20 6 L20 6 L20 6 L20 6"/></svg>'
 note.querySelector('.letter').append(go)
 const autograph=note.querySelector(".autograph");autograph.append(fx.signature())
 window.showFarewell=()=>{
  if(!document.body.classList.contains('reader')||modal.open)return
  end();input.disabled=true;modal.showModal();fx.writeSign(autograph.firstChild);go.focus({preventScroll:true})
 }
 modal.oncancel=e=>{e.preventDefault();bye()}
 go.onclick=bye
 let ctx,muted=false
 const sound=document.getElementById('sound')
 const mute=()=>{muted=sound.getAttribute('aria-pressed')==='false';if(muted)quiet()}
 new MutationObserver(mute).observe(sound,{attributes:true,attributeFilter:['aria-pressed']});mute()
 function quiet(){ctx?.close().catch(()=>{});ctx=null}
 function music(){
  if(muted||!window.AudioContext)return
  const c=ctx=new AudioContext()
  c.resume().catch(()=>{})
  const start=c.currentTime+.03
  function tone(t,f,to,d,v,type='sine'){
   const o=c.createOscillator(),g=c.createGain(),s=start+t
   o.type=type;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(to,s+d)
   g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+.009);g.gain.exponentialRampToValueAtTime(.0001,s+d)
   o.connect(g).connect(c.destination);o.start(s);o.stop(s+d+.01)
  }
  for(let i=0;i<48;i++){
   const t=i*.125
   if(i>=36&&i<43)continue
   tone(t,i%2?350:220,60,.09,.074,'triangle')
   tone(t+.052,930,380,.045,.023)
   if(i%2===0){const n=[294,370,440,587,554,440,330,247,277,330,415,494][i/2%12];tone(t,n,n*.975,.2,.062,'triangle')}
  }
  for(const t of [0,1.14,2.3,3.52,5.35]){
   tone(t,500,1430,.17,.045);tone(t+.115,1460,600,.17,.039)
  }
  ;[587,740,880,1175].forEach((f,i)=>tone(4.54+i*.115,f,f,.36,.065))
  tone(6.92,810,1210,.14,.035);tone(7.08,1190,1500,.2,.03);tone(5.88,1190,170,.42,.06)
 }
 function end(){clearTimeout(tid);flight?.remove();flight=null;quiet()}
 new MutationObserver(()=>{if(calm()||!document.body.classList.contains('reader'))end()}).observe(document.body,{attributes:true,attributeFilter:['class']})
 document.getElementById('query').addEventListener('input',end)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&e.target!==note.querySelector('button'))end()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)end()})
 function bye(){
  if(!modal.open)return;modal.close();input.disabled=false;end();document.querySelectorAll('.finder .die path[opacity]').forEach(p=>p.getAnimations().forEach(a=>{a.currentTime=0;a.play()}))
  document.getElementById('query')?.focus({preventScroll:true})
  requestAnimationFrame(guideSearch)
  flight=document.createElement('div');flight.className='flyBy'
  flight.innerHTML=`<div class="sprint"><span role="status">I’m just having fun!<br>Bye, guys!</span><div class="duo">${cat}${bot}</div></div><div class="peek">${bot}<i>✦</i></div>`
  document.body.append(flight)
  tid=setTimeout(end,calm()?2700:8450)
  if(!calm())music()
 }
 go.type='button'
 repeat.onclick=window.showFarewell
})()
