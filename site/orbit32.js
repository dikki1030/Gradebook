let studentView='Orbit'
function mountOrbit(box,record,sections){
 const host=document.createElement('div')
 box.querySelector('.identity').after(host)
 const shadow=host.attachShadow({mode:'open'})
 const $=s=>shadow.querySelector(s),all=s=>[...shadow.querySelectorAll(s)]
 const scores=[record.slice(2)],person=0,weight=w,groups=sections.map(g=>g[0]),ids=sections.map(g=>cols.slice(g[1],g[2])),colors=['a','b','c','d']
 const pts=(row,i)=>Math.round((row[i]??0)*100)*weight[i]/max(i)/100
 const sum=(row,ix=cols)=>ix.reduce((n,i)=>n+pts(row,i),0),possible=(row,ix=cols)=>ix.reduce((n,i)=>n+(row[i]==null?0:weight[i]),0),rounded=()=>score(record),tone=i=>'--tone:var(--'+colors[i]+')',fmt=x=>(Math.round((x+1e-9)*100)/100).toFixed(2)
 let sel=-1,paused=false
 const ding=i=>pulse.calc([[392*2**(i/8),0,.16,.05]])
 shadow.innerHTML='<link rel="stylesheet" href="/orbit32.css"><div class="surface"><div class="bar"><span class="micro">GRADE VIEW</span><div class="switch line" role="group" aria-label="Grade view"><button>Orbit</button><button>Flow</button><button>All scores</button></div></div><div id="body"></div></div>'
 function sync(){
  paused=document.body.classList.contains('paused')||matchMedia('(prefers-reduced-motion:reduce)').matches
  $('.surface').classList.toggle('day',document.body.classList.contains('daylight'))
  $('.surface').classList.toggle('still',paused)
 }
 sync()
 const observer=new MutationObserver(()=>host.isConnected?sync():observer.disconnect())
 observer.observe(document.body,{attributes:true,attributeFilter:['class']})
 observer.observe(box,{childList:true})
 function switchTo(name){
  studentView=name
  all('.switch button').forEach(b=>{b.classList.toggle('on',b.textContent===name);b.setAttribute('aria-pressed',b.textContent===name)})
  box.querySelectorAll('.scoreline,.caption').forEach(line=>line.hidden=name!=='All scores')
  $('#body').replaceChildren()
  if(name==='Orbit'){sel=-1;render()}
  if(name==='Flow')renderFlow($('#body'),record,sections,{close:()=>switchTo('All scores')})
 }
 shadow.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.closest('.switch')){switchTo(b.textContent);ding(1)}
  else if(b.hasAttribute('data-table'))switchTo('All scores')
  else if(b.dataset.category!=null)selectGroup(+b.dataset.category)
  else if(b.dataset.score!=null)explain(+b.dataset.score)
 })
 function explain(j){
  const n=record[j+2]
  const text=labels[j]+' · '+(n==null?'Pending · '+weight[j]+'% of the course':n+' ÷ '+max(j)+' × '+weight[j]+' = '+fmt(pts(scores[0],j))+' points')
  $('.hint').textContent=text
  $('.detail .more').textContent=text
  all('[data-score]').forEach(b=>b.classList.toggle('chosen',+b.dataset.score===j))
  ding(3)
 }
const stars=Array.from({length:184},(_,i)=>'<circle cx="'+(i*137.26%680)+'" cy="'+(i*i*43.87%500)+'" r="'+(.35+i%6*.14)+'" opacity="'+(.12+i%5*.11)+'"/>').join('')
const coords=[[50,50,34],[22,26,20],[79,24,21],[77,74,24],[23,74,21]]
function render(){const row=scores[person]
 $('#body').innerHTML='<div class="space"><div class="sky"><svg viewBox="0 0 680 500" fill="var(--accent)" preserveAspectRatio="xMidYMid slice">'+stars+'</svg><div class="galaxy"><svg class="rings" viewBox="0 0 680 500" fill="none" stroke="var(--accent)">'+[-28,28,0].map((a,i)=>'<ellipse transform="rotate('+a+' 340 250)" cx="340" cy="250" rx="'+(i===2?306:263)+'" ry="'+(i===2?172:112)+'" stroke-opacity=".27" stroke-dasharray="'+(i===2?'2 6':'none')+'"/>').join('')+'</svg>'+coords.map(([x,y,s],i)=>{
 const k=i-1,w=possible(row,ids[k]),v=sum(row,ids[k]),label=i?groups[k]:w===100?'Final grade':'Points earned'
 return '<button class="orb '+(i?'':'core')+'" style="--x:'+x+'%;--y:'+y+'%;--s:'+s+'%;--delay:-'+i*1.7+'s;--img:url(orb'+i+'.webp);'+(i?tone(k):'--tone:var(--accent)')+'" data-category="'+k+'"><span>'+label+'</span><b>'+(i?fmt(v):w===100?rounded(row):fmt(v))+'</b><small>of '+w+' pts</small></button>'
 }).join('')+'</div><div class="hint" role="status">Select a sphere to explore your grade</div></div><aside class="detail"></aside></div>';selectGroup(sel,false)
}
function selectGroup(i,act=true){
 sel=i;const row=scores[person],w=possible(row,ids[i]),v=sum(row,ids[i])
 all('.orb').forEach((el,k)=>{el.classList.toggle('chosen',k===i+1);el.setAttribute('aria-pressed',k===i+1)})
 let content=i<0?'<div class="micro">SEMESTER SUMMARY</div><h2>Grade breakdown</h2><p class="sub">'+fmt(v)+' of '+w+' points '+(w===100?'· Rounded to '+rounded(row):'· '+(100-w)+' pending')+'</p><div class="track">'+ids.map((a,k)=>'<i style="'+tone(k)+';width:'+sum(row,a)+'%"></i>').join('')+'</div>'+groups.map((g,k)=>'<button class="item" style="'+tone(k)+'" data-category="'+k+'"><i class="bead"></i><strong>'+g+'</strong><small>'+ids[k].reduce((n,j)=>n+weight[j],0)+'%</small><em>'+fmt(sum(row,ids[k]))+' <small>/ '+possible(row,ids[k])+'</small></em> ›</button>').join('')+'<button class="link more" data-table>View full gradebook　→</button>':'<button class="link" data-category="-1">←　All categories</button><h2>'+groups[i]+'</h2><p class="sub">'+fmt(v)+' of '+w+' graded points</p>'+ids[i].map(j=>'<button class="item" style="'+tone(i)+'" data-score="'+j+'"><i class="bead"></i><strong>'+labels[j]+'</strong><small>'+weight[j]+'%</small><em>'+(row[j]??'—')+' <small>/ '+max(j)+'</small></em> ›</button>').join('')+'<p class="sub more">Select an assessment to see the calculation.</p>'
 $('.detail').innerHTML='<div>'+content+'</div>';$('.hint').textContent='Select a sphere to explore your grade';focusOrbit(i);if(act){ding(i+1);if(innerWidth<951&&i<0)$('.detail').scrollIntoView({behavior:paused?'instant':'smooth',block:'nearest'})}
}
function focusOrbit(i){
 const galaxy=$('.galaxy')
 if(!galaxy)return
 galaxy.querySelectorAll('.satellite').forEach(el=>el.remove())
 galaxy.classList.toggle('looking',i>=0)
 const main=galaxy.querySelector('.core')
 if(i<0){main.innerHTML=main.original||main.innerHTML;main.style.setProperty('--img','url(orb0.webp)');main.removeAttribute('aria-label');return}
 main.original??=main.innerHTML
 main.style.setProperty('--img','url(orb'+(i+1)+'.webp)')
 main.setAttribute('aria-label','Return to overall grade')
 main.innerHTML='<span>'+groups[i]+'</span><b style="font-size:7cqw">'+fmt(sum(scores[person],ids[i]))+'</b><small>← All categories</small>'
 const positions=ids[i].length===5?[[50,14],[82,38],[70,80],[30,80],[18,38]]:ids[i].length===2?[[17,50],[83,50]]:[[80,50]]
 ids[i].forEach((j,n)=>{
  const [x,y]=positions[n],b=document.createElement('button')
  b.className='orb satellite';b.style.cssText='--x:'+x+'%;--y:'+y+'%;--s:18%;--delay:-'+n+'s;--img:url(orb'+(i+1)+'.webp);'+tone(i)
  b.innerHTML='<span>'+labels[j]+'</span><b>'+(scores[person][j]??'—')+'</b><small>'+weight[j]+'% weight</small>'
  b.dataset.score=j;galaxy.append(b)
  if(!paused)b.animate([{translate:(-50+(50-x)/.18)+'% '+(-50+(50-y)/.18/1.36)+'%',scale:.25,opacity:0},{translate:'-50% -50%',scale:1,opacity:1}],{duration:530,delay:n*44,fill:'backwards',easing:'cubic-bezier(.18,.8,.26,1.15)'})
 })
 $('.hint').textContent='Select a score to see how it was calculated'
}
 switchTo(studentView)
}
