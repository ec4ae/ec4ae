/* Study state. Every entry is an array whose last item is a timestamp, so two copies merge by "newest wins".
   Saved in this browser at once, and in the signed-in person's private storage when the page runs on claude.ai. */
const KEY='tick-and-tie-1',PARTS={answers:['q','flags'],study:['mod','vid','sim','days','exams','set'],cards:['card','my'],notes:['notes']};
const S={q:{},flags:{},mod:{},vid:{},sim:{},days:{},exams:{},set:{},card:{},my:{},notes:{}};
const now=()=>Date.now(),pad=n=>String(n).padStart(2,'0');
const dkey=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pdate=s=>{const[y,m,d]=s.split('-');return new Date(+y,m-1,+d)};
const local={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem(k)}catch{}}};
function merge(src){let ch=false;for(const p in S)for(const[k,v]of Object.entries(src?.[p]||{})){if(!Array.isArray(v))continue;const c=S[p][k];if(!c||v.at(-1)>c.at(-1)){S[p][k]=v;ch=true}}return ch}
merge(local.get(KEY));
const cloud={db:null,user:null,id:null,ready:false,status:'local',timer:{},busy:{},seen:{}};
function put(part,key,val){S[part][key]=[...val,now()];local.set(KEY,S);const doc=Object.keys(PARTS).find(d=>PARTS[d].includes(part));queue(doc)}
const getset=(k,d)=>S.set[k]?S.set[k][0]:d;
const setset=(k,v)=>put('set',k,[v]);
const curSec=()=>getset('cur','')||getset('plan',{}).sec||'FAR';
const slice=doc=>JSON.parse(JSON.stringify(Object.fromEntries(PARTS[doc].map(p=>[p,S[p]]))));
function queue(doc,ms=2500){if(!cloud.db||!cloud.id||!cloud.seen[doc]||cloud.status==='off')return;clearTimeout(cloud.timer[doc]);cloud.timer[doc]=setTimeout(()=>push(doc),ms)}
async function push(doc){
 if(cloud.busy[doc])return queue(doc);
 cloud.busy[doc]=true;
 try{await cloud.db.doc(`data/users/${cloud.id}/${doc}`).set(slice(doc));cloud.status='synced'}
 catch(e){cloud.status=e?.code==='unavailable'?'local':'off';if(cloud.status==='local')queue(doc,15000+Math.random()*9000)}
 cloud.busy[doc]=false;document.dispatchEvent(new Event('sync'));
}
function connectState(){
 for(const doc in PARTS)cloud.db.doc(`data/users/${cloud.id}/${doc}`).onSnapshot(s=>{
  const d=s.exists?s.data():null;
  if(merge(d)){local.set(KEY,S);document.dispatchEvent(new Event('state'))}
  if(s.metadata.fromCache||s.metadata.hasPendingWrites)return;
  cloud.seen[doc]=true;cloud.status='synced';document.dispatchEvent(new Event('sync'));
  const mine=PARTS[doc].some(p=>Object.entries(S[p]).some(([k,v])=>!(d?.[p]?.[k])||d[p][k].at(-1)<v.at(-1)));
  if(mine)queue(doc);
 },()=>{cloud.status='off';document.dispatchEvent(new Event('sync'))});
}
/* Recording and measures */
function bump(ok){const k=dkey(),d=S.days[k]||[0,0];put('days',k,[d[0]+1,d[1]+(ok?1:0)])}
function record(id,ok){const c=S.q[id]||[0,0,0];put('q',id,[c[0]+1,c[1]+(ok?1:0),ok?1:0]);bump(ok)}
const flagged=id=>!!S.flags[id]?.[0],missed=id=>S.q[id]&&!S.q[id][2];
const modStat=m=>{let seen=0,right=0;for(const q of m.qs)if(S.q[q.id]){seen++;right+=S.q[q.id][2]}return{seen,right,n:m.qs.length,read:!!S.mod[m.id]?.[0]}};
function secStat(sec){
 const ms=COURSE.of(sec);let seen=0,n=0,right=0,read=0,w=0,mast=0;
 for(const a of COURSE.areas[sec]){let r=0,t=0;for(const m of ms.filter(m=>m.area===a.n)){const s=modStat(m);seen+=s.seen;n+=s.n;right+=s.right;read+=s.read;r+=s.right;t+=s.n}if(t){mast+=a.mid*r/t;w+=a.mid}}
 const sims=COURSE.tbs.filter(t=>t.sec===sec),sim=sims.reduce((x,t)=>x+(S.sim[t.id]?.[0]||0),0)/sims.length;
 return{seen,n,right,read,mods:ms.length,sim,acc:seen?right/seen:null,ready:Math.round(100*(.65*mast/w+.25*sim+.1*read/ms.length))};
}
function streak(){let n=0;const d=new Date();if(!S.days[dkey(d)]?.[0])d.setDate(d.getDate()-1);while(S.days[dkey(d)]?.[0]){n++;d.setDate(d.getDate()-1)}return n}
function weekKey(){const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);return dkey(d)}
function weekStat(){const d=pdate(weekKey());let a=0,c=0;for(let i=0;i<7;i++){const x=S.days[dkey(d)];if(x){a+=x[0];c+=x[1]}d.setDate(d.getDate()+1)}return{a,c}}
const allCards=()=>COURSE.mods.flatMap(m=>m.cards).concat(Object.entries(S.my).filter(([,v])=>!v[3]).map(([id,v])=>({id,f:v[0],b:v[1],mod:v[2],mine:true})));
const due=c=>!S.card[c.id]||S.card[c.id][1]<=now();
const STEP=[0,1,3,7,16,35];
function grade(c,g){const b=S.card[c.id]?.[0]||0,nb=g===0?0:Math.min(5,b+(g===2?2:1));put('card',c.id,[nb,g===0?now()+6e5:now()+STEP[nb]*864e5]);bump(g>0)}
