/* node cpa-course/test/content.test.js : checks that every question, card, simulation and drill is well formed. */
const path=require('path'),assert=require('assert'),r=f=>require(path.join(__dirname,'..',f));
r('js/core.js');for(const f of['info','far','aud','reg','bar','isc','tcp','tbs','tbs2','gen','gen2','more','lit','drills','deep/far','deep/aud','deep/reg','deep/bar','deep/isc','deep/tcp','gaps/far','gaps/aud','gaps/reg','gaps/bar','gaps/isc','gaps/tcp','gaps/topics','pro/far1','pro/far2','pro/far3','pro/far4','pro/reg1','pro/reg2','pro/aud1','pro/aud2','pro/bar1','pro/bar2','pro/tcp1','pro/tcp2','pro/isc1','pro/isc2','pro/far-sims','cycles','cycles2','cycles3','cycles4','cycles5','cycles6','blueprint','outline/far1','outline/far2','outline/far3','outline/aud1','outline/aud2','outline/aud3','outline/reg1','outline/reg2','outline/reg3','outline/bar1','outline/bar2','outline/bar3','outline/tcp1','outline/tcp2','outline/tcp3','outline/isc1','outline/isc2','outline/isc3'])r(`content/${f}.js`);
const before=Object.fromEntries(COURSE.mods.map(m=>[m.id,m.body.length]));r('content/order.js');
const G={};{const g=/COURSE\.guide=[\s\S]*?\n\};/.exec(require('fs').readFileSync(path.join(__dirname,'../js/guide.js'),'utf8'))[0];COURSE.guides=G;eval(g);for(const s of COURSE.order)r('content/guide/'+s.toLowerCase())}
const C=COURSE,ids=new Set();let q=0,c=0;
for(const m of C.mods){
 for(const l of m.body)if(l.startsWith('J ')){const e=r('js/core.js').entryLines(l.slice(2)),d=e.L.reduce((a,x)=>a+(x.dr?x.n:-x.n),0);assert(e.L.length>1&&d===0,m.id+' entry does not balance: '+e.t)}
 assert(m.body.length>8,m.id+' body');assert(C.areas[m.sec].some(a=>a.n===m.area),m.id+' area');
 for(const x of m.qs){q++;assert(!ids.has(x.id),'dup '+x.id);ids.add(x.id);assert.equal(x.opts.length,4,x.q);assert.equal(x.opts.filter(o=>o.ok).length,1,x.q);assert(x.why.length>20,x.q);assert(!/\bsame (facts|dates)\b|(previous|last) question|question above/i.test(x.q),'cannot stand alone: '+x.q);assert.equal(new Set(x.opts.map(o=>o.t)).size,4,x.q);assert(!/\b(choice|option|answer) [A-D]\b/.test(x.why),x.q)}
 for(const x of m.cards){c++;assert(x.b,x.f);assert(!ids.has(x.id));ids.add(x.id)}
}
// the AICPA outline: every topic has a lesson that covers it and at least five questions
let topics=0;for(const s of C.order)for(const t of C.blueprint[s]){topics++;assert(t.mods.every(m=>C.mod(m)?.sec===s),t.t);assert(C.areas[s].some(a=>a.n===t.area),t.t);assert(C.topicQs(t).length>=5,`${s} ${t.t}: too few questions`);assert(t.mods.some(m=>C.mod(m).body.some(l=>t.re.test(l))),s+' '+t.t+': not in the lesson')}
// study outlines: linked lessons exist, entries balance, no table row has a stray cell, enough questions
const okeys=new Set();let outs=0;for(const s in C.outlines){const ks=new Set();for(const t of C.outlines[s]){outs++;assert(!ks.has(t.k),t.k);ks.add(t.k);assert(!okeys.has(t.id),t.id+' used twice');okeys.add(t.id);assert(t.mods.every(m=>C.mod(m)?.sec===s),t.t);assert(C.areas[s].some(a=>a.n===t.area),t.t);assert(C.topicQs(t).length>=10,`${t.t}: only ${C.topicQs(t).length} questions`);assert(t.body.some(l=>l.startsWith('! ')),t.t+' trap');
 let w=0;for(const l of t.body){assert(/^(## |\*{1,3} |\d+\. |\| ?|[!~$FQS] |JJ? |[A-Z*])/.test(l),t.t+': '+l);if(l[0]==='|'){const n=l.replace(/^\||\|$/g,'').split('|').length;if(w)assert.equal(n,w,t.t+': '+l);w=n}else w=0;
 if(/^JJ? /.test(l)){const e=r('js/core.js').entryLines(l.replace(/^JJ? /,'')),d=e.L.reduce((a,x)=>a+(x.dr?x.n:-x.n),0);assert(e.L.length>1&&d===0,t.t+' entry does not balance: '+e.t)}}}
 assert(C.of(s).every(m=>C.outlines[s].some(t=>t.mods.includes(m.id))),s+' lesson missing from the outline')}
// lessons: the order names every section once. Guides: every outline topic is explained
for(const m of C.mods){const n=C.lessonOrder[m.id].flatMap(p=>p.n).sort((a,b)=>a-b);assert.deepEqual(n,Array.from({length:m.sections},(_,i)=>i+1),m.id+' lesson order');assert.equal(m.body.length,before[m.id]+m.parts.length,m.id+' lost lines')}
for(const s of C.order){assert.deepEqual(Object.keys(G[s].topics),C.blueprint[s].map(t=>t.t),s+' guide topics');assert.equal(Object.keys(G[s].areas).length,C.areas[s].length);for(const[t,x]of Object.entries(G[s].topics))assert(x.what&&x.do.length&&x.know.length&&x.trap,s+' '+t)}
// practice exams have the testlets of the real exam
const SHAPE=eval('('+/SHAPE=(\{.*?\})/.exec(require('fs').readFileSync(path.join(__dirname,'../js/room.js'),'utf8'))[1]+')'),REAL={AUD:[39,39,2,3,2],FAR:[25,25,2,3,2],REG:[36,36,2,3,3],BAR:[25,25,2,3,2],ISC:[41,41,1,3,2],TCP:[34,34,2,3,2]};
for(const s in REAL)assert.deepEqual([C.sections[s].mcq/2,C.sections[s].mcq/2,...SHAPE[s]],REAL[s],s+' testlets');
for(const[s,,l]of C.changes)assert(C.mod(l)&&C.mod(l).sec===s);
const all=C.tbs.flatMap(t=>t.gen?Array.from({length:200},(_,i)=>C.sim(t.id+'~'+(i*7919+1))):[t]);
for(const t of all){assert(C.mod(t.mod),t.id);if(t.gen)assert(t.parts.length>=6&&t.ex.length>=2,t.id);assert(!/NaN|undefined|Infinity/.test(JSON.stringify(t)),t.id);assert.equal(r('js/core.js').exhibit(t.ex.map(e=>e[1]).join('\n\n')).includes('NaN'),false,t.id);for(const p of t.parts){
 if(p.t==='n')assert(Number.isFinite(p.a),t.id+p.q);if(p.t==='s')assert(p.o[p.a]&&new Set(p.o).size===p.o.length,t.id+p.q);
 if(p.t==='j'){let b=0;for(const[a,s,x]of p.lines){assert(p.accts.includes(a));b+=s==='d'?x:-x}assert(Math.abs(b)<=1,t.id+' does not balance')}}}
for(const d of C.drills){assert(C.mod(d.mod),d.title);for(let i=0;i<500;i++){const x=d.make();if(x)assert([x.a,...x.wrong].every(Number.isFinite)&&!/NaN|undefined/.test(x.q+x.why),d.title)}}
// entry-by-entry simulations: every version balances in whole dollars, and the marker accepts its own answers
{const vm=require('vm'),src=require('fs').readFileSync(path.join(__dirname,'../js/cycle.js'),'utf8').split('const cycOf=')[0],mark=vm.runInThisContext('(()=>{'+src+';return[markEntry,markAsk]})()'),[markE,markA]=mark;let e=0;
for(const c of C.cycles.filter(c=>c.calc)){assert(!ids.has(c.id));ids.add(c.id);assert.equal(C.mod(c.mod).sec,c.sec,c.id);e+=c.make(1).length;for(let v=1;v<=200;v++)for(const[i,st]of c.make(v).entries()){const w=`${c.id} step ${i+1} version ${v}`;assert(st.asks.length&&st.asks.length<=5&&st.why.length>20&&st.facts.length,w);assert(!/NaN|undefined|Infinity/.test(JSON.stringify(st)),w);
 for(const q of st.asks)assert(q.o?q.o.includes(q.n)&&new Set(q.o).size===q.o.length:Number.isInteger(+(q.n*10**(q.d||0)).toFixed(6))&&q.n>=0,w+' '+q.l);
 const good=st.asks.map(q=>q.o?q.n:'$'+q.n.toLocaleString('en-US'));assert(markA(st,{v:good}).ok,w+' own answer refused');assert(!markA(st,{v:st.asks.map((q,k)=>k?good[k]:q.o?q.o.find(o=>o!==q.n):String(q.n+50))}).ok,w+' wrong answer accepted');assert(markA(st,{}).empty);
 for(const[k,q]of st.asks.entries())if(!q.o&&!q.d&&q.n<200)assert(!markA(st,{v:good.map((g,j)=>j===k?String(q.n+1):g)}).ok,w+' near miss accepted: '+q.l)}}
for(const c of C.cycles.filter(c=>!c.calc)){assert(!ids.has(c.id));ids.add(c.id);assert.equal(C.mod(c.mod).sec,c.sec,c.id);e+=c.make(1).length;for(let v=1;v<=200;v++)for(const[i,st]of c.make(v).entries()){const w=`${c.id} entry ${i+1} version ${v}`;assert(st.lines.length<=5&&st.lines.length!==1&&st.why.length>20&&st.facts.length,w);assert(!/NaN|undefined|Infinity/.test(JSON.stringify(st)),w);
 let d=0;for(const l of st.lines){assert(l.n>0&&Math.abs(l.n-Math.round(l.n))<1e-6,w+' '+l.a+' '+l.n);d+=l.dr?l.n:-l.n}assert(Math.abs(d)<.01,w+' does not balance');
 for(const alt of[0,9]){const rows=st.lines.map(l=>{const o=l.a.split('|');return[(o[alt]||o[o.length-1]).toUpperCase(),l.dr?'$'+l.n.toLocaleString('en-US'):'',l.dr?'':String(l.n)]}).reverse();assert(markE(st,st.lines.length?{rows}:{none:1}).ok,w+' own answer refused');
  if(st.lines.length){assert(!markE(st,{none:1}).ok,w);assert(!markE(st,{rows:rows.slice(1)}).ok,w+' missing line accepted');assert(!markE(st,{rows:rows.map(([a,x,y])=>[a,y,x])}).ok,w+' flipped entry accepted');assert(!markE(st,{rows:[...rows,['Goodwill','5','']]}).ok,w+' extra line accepted')}else assert(!markE(st,{rows:[['Cash','5',''],['Sales','','5']]}).ok,w)}}}
for(const t of C.outlines.REG)assert(C.reading.REG.p[t.k]>0,t.k+' reading page');for(const s in C.reading)for(const k in C.reading[s].p)assert(C.outlines[s].some(t=>t.k===k),k+' reading page without a topic');
for(const k in C.cycleOf)assert(C.order.some(s=>C.topic(s,k))&&C.cycles.some(c=>c.id===C.cycleOf[k]),k);
console.log(`${C.cycles.length} guided simulations, ${e} entries and steps`)}
// videos: every module has one, and its sound was made from the words now in the script
const fs=require('fs'),{COURSE:V}=require('../video/build/speech.js');r('video/times.js');let secs=0;
const segs=JSON.parse(require('child_process').execFileSync('node',[path.join(__dirname,'../video/build/speech.js')],{maxBuffer:1e8}));
for(const m of C.mods){const v=V.videos[m.id],T=VTIMES[m.id],s=segs.find(x=>x.id===m.id);assert(v&&T,'no video '+m.id);assert.equal(T.key,s.key,m.id+' sound is older than its script');assert.equal(T.t.length,v.seg.length,m.id+' timings');assert(T.t.every((x,i)=>x<T.d&&(!i||x>T.t[i-1])),m.id+' order');assert(fs.statSync(path.join(__dirname,`../video/${m.id}.mp3`)).size>1e5,m.id+' sound');secs+=T.d}
// exams: enough simulations for a full-length exam, and research answers are in the literature index
for(const s of C.order){assert(C.tbs.filter(t=>t.sec===s).length>=C.sections[s].tbs,s+' simulations');assert(C.of(s).reduce((a,m)=>a+m.qs.length,0)>=C.sections[s].mcq,s+' questions')}
for(const t of C.tbs){assert(!ids.has(t.id));ids.add(t.id);for(const p of t.parts)if(p.t==='r')assert(LIT.some(l=>l[1]===p.a&&l[0].includes(t.sec)),t.id+' research answer not in the index')}
console.log(`ok: ${C.mods.length} modules, ${C.mods.length} videos (${Math.round(secs/60)} minutes), ${q} questions, ${c} cards, ${C.tbs.length} simulations, ${topics} exam topics, ${outs} study outline topics, ${C.drills.length} drills`);
