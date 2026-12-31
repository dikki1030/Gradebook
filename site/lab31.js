function openSignal(row,groups){
 const dialog=document.createElement('dialog')
 dialog.id='signalWindow';dialog.setAttribute('aria-label',row?'Grade flow':'Signal Lab')
 document.body.append(dialog)

 const host=document.createElement('div');dialog.append(host)
 const shadow=host.attachShadow({mode:'open'}),$=q=>shadow.querySelector(q),all=q=>shadow.querySelectorAll(q)
 const paused=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('paused')
 const ding=i=>pulse.calc([[392*2**(i/8),0,.14,.05]])
 shadow.innerHTML='<link rel="stylesheet" href="/signal.css"><div class="surface '+(document.body.classList.contains('daylight')?'day ':'')+(paused?'still':'')+'"><button class="exit" aria-label="Close">×</button><section id="lab"></section></div>'
 $('.exit').onclick=()=>dialog.close()
 dialog.onclose=()=>{dialog.remove()}
 dialog.showModal()
 if(row){renderFlow($('#lab'),row,groups,dialog);return}
 $('#lab').innerHTML=`
<div class="title line"><div><div class="micro">CSE 3259　 /　 INTERACTIVE LAB</div><h1>Signal Lab</h1></div><div class="switch line"><button id="workbench" class="on">Logic bench</button><button id="runner">Night run</button></div></div>
<div class="board" id="labPanel"></div>
`
let mode=0,A=10,B=6,op=0,task=false,frame=0
const pane=$('#labPanel'),ops=['AND','OR','XOR','ADD'],bits=v=>v.toString(2).padStart(4,'0')
function changeLab(id){cancelAnimationFrame(frame);if(id==='lab')labMode(mode)}
function labMode(k){mode=k;cancelAnimationFrame(frame);$('#workbench').classList.toggle('on',!k);$('#runner').classList.toggle('on',!!k);if(k)night();else bench()}
$('#workbench').onclick=()=>labMode(0);$('#runner').onclick=()=>labMode(1)
pane.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.flip){const [,n,k]=b.getAttribute('aria-label').match(/Register (A|B) bit (\d)/);flip(n,3-k)}
 else if(b.dataset.op!=null){op=+b.dataset.op;bench();ding(op);pane.querySelector('[data-op].on').focus({preventScroll:true})}
 else if(b.hasAttribute('data-target')){const v=[A&B,A|B,A^B,A+B][op]%16;do{task=1+Math.floor(Math.random()*15)}while(task===v);bench()}
})
function bench(){
 const out=[A&B,A|B,A^B,A+B][op],value=out%16
 function register(n,v){return '<div class="register"><span class="key">'+n+'</span>'+[...bits(v)].map((bit,j)=>n==='Y'?'<span class="bit '+(+bit?'high':'')+'">'+bit+'</span>':'<button aria-label="Register '+n+' bit '+(3-j)+'" aria-pressed="'+!!+bit+'" class="'+(+bit?'high':'')+'" data-flip="flip(\''+n+'\','+j+')">'+bit+'</button>').join('')+'<span class="val">'+v+'</span></div>'}
 let wires=''
 for(let k=0;k<4;k++)for(const side of [-1,1]){
  const x=300+side*(50+k*49),y=92+k*13,z=300+side*(18+k*17),active=(side<0?A:B)>>k&1
  const d='M'+x+' 5V'+(y-39)+'L'+z+' '+(y+5)+'V156'
  wires+='<path d="'+d+'" fill="none" stroke="'+(active?'#3e99b9':'#284463')+'" stroke-width="2"/>'+(active?'<path class="wire" d="'+d+'" fill="none" stroke="#8bffff" stroke-width="3"/>':'')+'<circle cx="'+x+'" cy="5" r="4" fill="'+(active?'#80ffeb':'#365477')+'"/>'
 }
 const explained=['Both input bits must be 1 for the output to be 1.','Either input bit can turn the output on.','Different bits produce 1. Matching bits produce 0.','Add the two numbers. The four output bits hold the low four bits of the sum.'][op]
 pane.innerHTML='<div class="labGrid"><div class="bench">'+register('A',A)+'<div style="height:15px"></div>'+register('B',B)+'<svg viewBox="0 0 600 255">'+wires+'<defs><linearGradient id="lid" x2="1" y2="1"><stop stop-color="#a3ffed"/><stop offset="1" stop-color="#8284fa"/></linearGradient></defs><rect x="201" y="122" width="198" height="100" rx="20" fill="#071325" stroke="url(#lid)" stroke-width="3"/><rect x="211" y="132" width="178" height="80" rx="13" fill="#10294a" stroke="#315a82"/><text x="300" y="163" text-anchor="middle" font-size="13" fill="#9bbde5" letter-spacing="4">4-BIT ALU</text><text x="300" y="196" text-anchor="middle" font-family="Space" font-size="29" font-weight="bold" fill="#95ffe6">'+ops[op]+'</text><path stroke="#77deff" d="M300 222V255" stroke-width="3"/></svg>'+register('Y',value)+'</div><aside class="deck"><div class="micro">01　 /　 LOGIC BENCH</div><h2>Build a signal</h2><p>Flip any bit in A or B. Watch the arithmetic logic unit compute Y.</p><div class="switch line">'+ops.map((v,j)=>'<button class="'+(op===j?'on':'')+'" data-op="'+j+'">'+v+'</button>').join('')+'</div><strong>'+A+' '+ops[op]+' '+B+' = '+out+(op===3?'　·　Carry '+(out>15?1:0):'')+'</strong><p>'+explained+'</p><div class="labAction">'+(task?'<strong>'+(value===task?'Solved! '+bits(task)+' = '+task:'Can you make Y equal '+task+'?')+'</strong>':'')+'<button class="link" data-target>'+(task?'New challenge':'Try a challenge')+'　→</button></div></aside></div>'
}
function flip(n,k){if(n==='A')A^=8>>k;else B^=8>>k;bench();ding(k);pane.querySelector('[aria-label="Register '+n+' bit '+(3-k)+'"]').focus({preventScroll:true})}
function night(){
 pane.innerHTML='<div class="labGrid"><div class="fieldgame"><canvas width="1200" height="750" aria-label="A chip flying through a city. Choose the glowing binary gate matching the target."></canvas><div class="line gameFoot"><span id="round"></span><strong id="goal"></strong><span id="hits"></span></div></div><aside class="deck"><div class="micro">02　 /　 NIGHT RUN</div><h2>Fly through the gate</h2><p>Match the decimal target to its four-bit binary number. Choose a gate and guide Byte through the city.</p><div class="line" id="choices"></div><div id="answer" role="status"></div><div class="labAction"><p>Bit values from left to right</p><strong style="letter-spacing:.4em">8　4　2　1</strong><button class="link" id="again">Restart run　↻</button></div></aside></div>'
 const canvas=pane.querySelector('canvas'),c=canvas.getContext('2d');let q=0,hits=0,gate=[],flight=-1,now=0,done=false,last=performance.now(),offset=0,lock=false
 const targets=Array.from({length:8},(_,i)=>(Math.floor(Math.random()*2)+2*i)).sort(()=>Math.random()-.5)
 function ask(){
  let n=targets[q],other=n^(1<<Math.floor(Math.random()*4));gate=Math.random()<.5?[n,other]:[other,n]
  $('#answer').textContent=''; $('#round').textContent='Gate '+(q+1)+' / 8';$('#goal').textContent='Target '+n;$('#hits').textContent=hits+' correct'
  $('#choices').innerHTML=gate.map((a,k)=>'<button class="primary" style="flex:1;font-family:monospace">'+(k?'↓':'↑')+' '+bits(a)+'</button>').join('')
  all('#choices button').forEach((el,i)=>el.onclick=()=>choose(i))
 }
 function choose(i){
  if(done||lock)return
  flight=i;lock=true;now=0;last=performance.now()
  const ok=gate[i]===targets[q]
  if(ok)hits++
  $('#answer').textContent=(ok?'Correct! ':'Next time, choose '+bits(targets[q])+'. ')+bits(targets[q]).split('').map((b,k)=>b==1?8>>k:0).filter(Boolean).join(' + ').concat(targets[q]?'':'0')+' = '+targets[q]
  $('#hits').textContent=hits+' correct';ding(ok?4:0)
 }
 canvas.onclick=e=>choose(e.offsetY<canvas.clientHeight/2?0:1)
 dialog.addEventListener('keydown',arrows);function arrows(e){if(mode!==1||!canvas.isConnected)return;if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();choose(+(e.key==='ArrowDown'))}};$('#again').onclick=()=>labMode(1)
 const box=(x,y,w,h,color,r=0)=>{c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function draw(t){if(!dialog.open)return;
  let dt=Math.max(0,t-last);last=t
  if(!paused)offset+=Math.min(55,dt)*.045
  if(lock){now+=dt;if(now>1150){lock=false;flight=-1;q++;if(q===8){done=true;$('#round').textContent='Finish';$('#goal').textContent=hits+' / 8';$('#choices').innerHTML='<button class="primary">Play again ↻</button>';$('#choices button').onclick=()=>labMode(1)}else ask()}}
  let f=lock?(paused?1:Math.min(1,now/750)):0
  c.setTransform(2,0,0,2,0,0)
  let bg=c.createLinearGradient(0,0,0,375);['#080f26','#242363','#ad669e','#162e63'].forEach((v,j)=>bg.addColorStop([0,.5,.82,1][j],v));box(0,0,600,375,bg)
  for(let k=0;k<90;k++)box((k*193+600-offset*.08%600)%600,k*k*13%230,1.5,1.5,'#e4ebffc0')
  let sun=c.createLinearGradient(0,100,0,207);sun.addColorStop(0,'#fff0b3');sun.addColorStop(1,'#fb8293');box(215,101,110,110,sun,55)
  for(let k=0;k<8;k++)box(205,155+k*7,131,1+k*.43,'#644480')
  for(let j=0;j<3;j++)for(let k=0;k<24;k++){
   let x=(k*31+744-offset*(.14+j*.22)%744)%744-42,h=28+(k*73+j*37)%99+(2-j)*38
   box(x,375-h,32,h,['#353367','#191f47','#090f27'][j])
   for(let p=0;p<3;p++)for(let z=0;z<h/14;z++)if((z*7+k+p*3)%5<2)box(x+4+p*8,383-h+z*14,3,5,z%3?'#70b5e590':'#ffe5aa90')
  }
  for(let j=0;j<9;j++)box(0,323+j*6,600,1,'#649cf566')
  for(let j=0;j<13;j++){let x=j*60-offset%60;c.strokeStyle='#5996f672';c.beginPath();c.moveTo(x,323);c.lineTo(x*1.4-130,375);c.stroke()}
  if(!done)gate.forEach((n,i)=>{
   const x=431-f*540,y=70+188*i
   const tint=flight===i?(n===targets[q]?'#78ffcb':'#ffad92'):'#a3defd'
   box(x,y,132,61,tint,18);box(x+3,y+3,126,55,'#0d1938',16);c.fillStyle=tint;c.font='bold 29px monospace';c.textAlign='center';c.fillText(bits(n),x+66,y+40)
  })
  c.save();c.translate(done?300:139,187+(flight<0?0:(flight?95:-87)*Math.sin(Math.PI*f))+(paused?0:Math.sin(offset*.08)*4));c.rotate(flight<0?0:(flight?1:-1)*.22*Math.cos(f*Math.PI))
  for(let j=0;j<3;j++)box(-93+j*11,j*6+18,80,2,['#80fdeb','#89acff','#eaaaee'][j])
  box(-37,26,74,7,'#8d7ef8',4);box(-29,32,58,3,'#8ef9ff')
  for(let s of [-1,1]){box(s*27-5,-7,11,6,'#fff2da',3);box(s*13-3,14,7,11,'#72e8dd',3)}
  box(-24,-27,48,45,'#84f2e5',11);box(-20,-23,40,37,'#101939',9);box(-1,-36,3,10,'#84f2e5');box(-4,-40,9,9,'#ffbd7e',5)
  for(let x of [-8,10])box(x,-13,4,8,'#84f2e5',2)
  c.beginPath();c.arc(3,-2,6,.25,Math.PI-.25);c.strokeStyle='#84f2e5';c.lineWidth=2;c.stroke();c.restore()
  if(done){c.fillStyle='white';c.font='bold 28px Space';c.textAlign='center';c.fillText('Run complete • '+hits+' / 8',300,81)}
  if(canvas.isConnected&&mode===1&&!$('#lab').hidden)frame=requestAnimationFrame(draw)
 }
 ask();frame=requestAnimationFrame(draw)
}
labMode(0)

}
document.getElementById('openLab').onclick=()=>openSignal()
function renderFlow(el,r,groups,dialog){
 el.innerHTML='<div class="micro">CSE 3259　 /　 GRADE FLOW</div><h2>Where your points came from</h2><p class="sub">Select a block to see its contribution. Dashed blocks are pending.</p><div class="board flowGrid"><div class="bars"></div><div class="flowinfo"><h2>Points earned</h2><div class="big">'+score(r)+'</div><p class="sub">out of '+done(r)+' graded points</p><div class="detail" role="status"></div><button class="link">All scores →</button></div></div>'
 el.querySelector('.link').onclick=()=>dialog.close()
 const info=el.querySelector('.detail')
 const pts=j=>Math.round((r[j+2]??0)*100)*w[j]/max(j)/100
 groups.forEach(([name,a,b],i)=>{
  const line=document.createElement('div'),indices=cols.slice(a,b)
  line.className='flowrow';line.style.setProperty('--tone','var(--'+ 'abcd'[i]+')')
  line.innerHTML='<b>'+name+'</b><div class="pipe"></div><em>'+fmt(indices.reduce((t,j)=>t+pts(j),0))+'</em>'
  el.querySelector('.bars').append(line)
  indices.forEach(j=>{
   const item=document.createElement('button'),n=r[j+2]
   const desc=labels[j]+' · '+(n==null?'Pending ('+w[j]+'%)':n+'/'+max(j)+' × '+w[j]+' = '+fmt(pts(j))+' points')
   item.style.width=(pts(j)/65*100)+'%';item.style.animationDelay=j*40+'ms'
   if(n==null||n===0)item.style.cssText+=';background:transparent;border:1px '+(n==null?'dashed':'solid')+' var(--tone)'
   item.title=desc;item.setAttribute('aria-label',desc)
   if(pts(j)>20)item.textContent=labels[j]
   item.onclick=item.onfocus=item.onmouseenter=()=>{info.textContent=desc}
   line.querySelector('.pipe').append(item)
  })
 })
 info.textContent='Select an assessment to see its calculation.'
}
