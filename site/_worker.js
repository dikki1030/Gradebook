const pub='REPLACE_WITH_PUBLIC_KEY', initial={};
const bytes=s=>new TextEncoder().encode(s), decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function json(data,status=200){return Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow'}})}
const removed=new Set()
const enrolled=record=>!removed.has(record[0])
export default {async fetch(req,env){
 const url=new URL(req.url);
 if(!url.pathname.startsWith('/api/')){
  const asset=await env.ASSETS.fetch(req),out=new Response(asset.body,asset);
  for(const [k,v] of Object.entries({'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; img-src 'self' data:; frame-ancestors 'none'; form-action 'none'; base-uri 'none'"}))out.headers.set(k,v);
  return out;
 }
 if(!env.DB)return json({error:'Database is not connected.'},503);
 if(req.method!=='POST'||req.headers.get('origin')!==url.origin||req.headers.get('content-type')!=='application/json')return json({},403);
 const length=Number(req.headers.get('content-length'));
 if(length>180000)return json({},413);
 try{
  const data=await req.json(),db=env.DB;
  if(url.pathname==='/api/visits'){
   const seen=/(?:^|;\s*)gb_visit=1(?:;|$)/.test(req.headers.get('cookie')||'')
   const count=data?.count===true&&!seen
   await db.prepare('CREATE TABLE IF NOT EXISTS site_visits (id INTEGER PRIMARY KEY, total INTEGER NOT NULL)').run()
   const row=await db.prepare(count
    ?'INSERT INTO site_visits(id,total) VALUES(1,1) ON CONFLICT(id) DO UPDATE SET total=total+1 RETURNING total'
    :'SELECT total FROM site_visits WHERE id=1').first()
   const result=json({total:row?.total??0})
   if(count)result.headers.append('Set-Cookie','gb_visit=1; Max-Age=1800; Path=/api/visits; Secure; HttpOnly; SameSite=Strict')
   return result
  }
  let roster=null;
  if(url.pathname==='/api/student'||url.pathname==='/api/feedback'){
   if(typeof data.code!=='string'||!/^[A-Z]{10}$/.test(data.code))return json({},400);
   const windowId=Math.floor(Date.now()/60000);
   const host=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes(windowId+'|'+(req.headers.get('CF-Connecting-IP')||'unknown'))));
   const bucket=(host[0]*256+host[1])%4096;
   await db.prepare('CREATE TABLE IF NOT EXISTS student_attempts(bucket INTEGER PRIMARY KEY, minute INTEGER, fails INTEGER)').run();
   const previous=await db.prepare('SELECT fails FROM student_attempts WHERE bucket=? AND minute=?').bind(bucket,windowId).first();
   if(previous?.fails>=20)return json({},429);
   const material=await crypto.subtle.digest('SHA-256',bytes('cse3259-students/'+data.code));
   const studentKey=await crypto.subtle.importKey('raw',material,'AES-GCM',false,['decrypt']);
   if(!env.ROSTER_CIPHERTEXT)return json({error:'Student sign-in is not configured.'},503);
   const ciphertext=decode(env.ROSTER_CIPHERTEXT);
   try{
    const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:ciphertext.slice(0,12)},studentKey,ciphertext.slice(12));
    roster=JSON.parse(new TextDecoder().decode(plain))
   }catch{
    await db.prepare('INSERT INTO student_attempts(bucket,minute,fails) VALUES(?,?,1) ON CONFLICT(bucket) DO UPDATE SET fails=CASE WHEN minute=excluded.minute THEN fails+1 ELSE 1 END, minute=excluded.minute').bind(bucket,windowId).run();
    return json({},403)
   }
  }
  if(url.pathname==='/api/feedback'||url.pathname==='/api/inbox'){
   const inbox=url.pathname==='/api/inbox';
   if(inbox){
    if(!Number.isSafeInteger(data.time)||Math.abs(Date.now()-data.time)>300000||typeof data.stamp!=='string'||data.stamp.length!==88)return json({},403);
    const key=await crypto.subtle.importKey('spki',decode(pub),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
    if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,decode(data.stamp),bytes('ta-inbox-v1:'+data.time)))return json({},403);
   }else if(!roster||typeof data.comment!=='string'||!data.comment.trim()||data.comment.length>1500||!Number.isInteger(data.rating)||data.rating<0||data.rating>5||typeof data.token!=='string'||!/^[a-f0-9-]{36}$/.test(data.token))return json({},400);
   await db.prepare('CREATE TABLE IF NOT EXISTS ta_feedback(token TEXT UNIQUE, rating INTEGER, comment TEXT)').run();
   if(inbox){
    const {results}=await db.prepare('SELECT rating,comment FROM ta_feedback ORDER BY random()').all();
    return json({results})
   }
   await db.prepare('INSERT OR IGNORE INTO ta_feedback(token,rating,comment) VALUES(?,?,?)').bind(data.token,data.rating,data.comment.trim()).run();
   return json({ok:true})
  }
  if(roster||url.pathname==='/api/read'||url.pathname==='/api/scores'){
   const publicRead=url.pathname!=='/api/read';
   if(publicRead)data.id='scores';
   if(!publicRead && typeof data.id!=='string')return json({},400);
   if(!publicRead && !/^[0-9a-f]{64}$/.test(data.id))return json({},400);
   let item;
   try{item=await db.prepare("SELECT rev, json_extract(payload, ?) AS value FROM grades WHERE id=1").bind('$."'+data.id+'"').first()}
   catch(e){if(!String(e).includes('no such table'))throw e;
    await db.prepare('CREATE TABLE IF NOT EXISTS grades(id INTEGER PRIMARY KEY,rev INTEGER NOT NULL,payload TEXT NOT NULL)').run();
    item=await db.prepare("SELECT rev, json_extract(payload, ?) AS value FROM grades WHERE id=1").bind('$."'+data.id+'"').first()
   }
   if(!item)item={rev:0,value:initial[data.id]};
   if(publicRead){
    if(item.rev===data.known)return json({rev:item.rev});
    if(item.rev&&!item.value)return json({migration:true,rev:item.rev});
    const grades=item.rev?JSON.parse(item.value):[];
    const active=grades.filter(enrolled)
    if(roster){
     for(const key of removed)delete roster[key]
     return json({rev:item.rev,directory:roster,rows:active})
    }
    return json({rev:item.rev,layout:active.map(([id,...points])=>[id,...points.map(n=>n!=null)])});
   }
   if(!item.value)return json({},404);
   return json(item.rev===data.known?{rev:item.rev}:item);
  }
  if(url.pathname!=='/api/write')return json({},404);
  const {payload,stamp}=data;
  if(typeof payload!=='string'||typeof stamp!=='string'||stamp.length!==88||payload.length>150000)return json({},403);
  const verifier=await crypto.subtle.importKey('spki',decode(pub),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
  if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},verifier,decode(stamp),bytes('gradebook-3259-v1:'+payload)))return json({},403);
  const {rev,records}=JSON.parse(payload);
  if(!Number.isSafeInteger(rev)||rev<0||!records||!Object.keys(records).length)return json({},400);
  if(!Array.isArray(records.scores)||records.scores.length!==57||
   new Set(records.scores.map(r=>r?.[0])).size!==57||
   records.scores.some(r=>!Array.isArray(r)||!enrolled(r)||r.length!==14||!/^•••[0-9]••[0-9]{4}$/.test(r[0])||
   r.slice(1).some((n,i)=>n!==null&&(!Number.isFinite(n)||n<0||n>(i===12?10:100)))))return json({},400);
  if(rev>0){
   await db.prepare('CREATE TABLE IF NOT EXISTS pre_withdrawal_backup (id INTEGER PRIMARY KEY,rev INTEGER,payload TEXT)').run()
   await db.prepare("INSERT OR IGNORE INTO pre_withdrawal_backup(id,rev,payload) SELECT id,rev,payload FROM grades WHERE id=1 AND rev=? AND json_array_length(payload,'$.scores')=59").bind(rev).run()
  }
  const res=rev===0?await db.prepare('INSERT OR IGNORE INTO grades(id,rev,payload) VALUES(1,1,?)').bind(JSON.stringify(records)).run():await db.prepare('UPDATE grades SET rev=rev+1,payload=? WHERE id=1 AND rev=?').bind(JSON.stringify(records),rev).run();
  return res.meta.changes===1?json({rev:rev+1}):json({error:'A newer gradebook exists. Export a backup and reload.'},409)
 }catch{return json({error:'Unable to complete the request.'},500)}
}};
