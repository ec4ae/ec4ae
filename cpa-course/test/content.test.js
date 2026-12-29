/* node cpa-course/test/content.test.js : checks that every question, card, simulation and drill is well formed. */
const path=require('path'),assert=require('assert'),r=f=>require(path.join(__dirname,'..',f));
r('js/core.js');for(const f of['info','far','aud','reg','bar','isc','tcp','tbs','tbs2','more','lit','drills','deep/far','deep/aud','deep/reg','deep/bar','deep/isc','deep/tcp','gaps/far','gaps/aud','gaps/reg','gaps/bar','gaps/isc','gaps/tcp'])r(`content/${f}.js`);
const C=COURSE,ids=new Set();let q=0,c=0;
for(const m of C.mods){
 assert(m.body.length>8,m.id+' body');assert(C.areas[m.sec].some(a=>a.n===m.area),m.id+' area');
 for(const x of m.qs){q++;assert(!ids.has(x.id),'dup '+x.id);ids.add(x.id);assert.equal(x.opts.length,4,x.q);assert.equal(x.opts.filter(o=>o.ok).length,1,x.q);assert(x.why.length>20,x.q);assert.equal(new Set(x.opts.map(o=>o.t)).size,4,x.q);assert(!/\b(choice|option|answer) [A-D]\b/.test(x.why),x.q)}
 for(const x of m.cards){c++;assert(x.b,x.f);assert(!ids.has(x.id));ids.add(x.id)}
}
for(const[s,,l]of C.changes)assert(C.mod(l)&&C.mod(l).sec===s);
for(const t of C.tbs){assert(C.mod(t.mod),t.id);for(const p of t.parts){
 if(p.t==='n')assert(Number.isFinite(p.a),t.id+p.q);if(p.t==='s')assert(p.o[p.a],t.id+p.q);
 if(p.t==='j'){let b=0;for(const[a,s,x]of p.lines){assert(p.accts.includes(a));b+=s==='d'?x:-x}assert(Math.abs(b)<=1,t.id+' does not balance')}}}
for(const d of C.drills){assert(C.mod(d.mod),d.title);for(let i=0;i<500;i++){const x=d.make();if(x)assert([x.a,...x.wrong].every(Number.isFinite)&&!/NaN|undefined/.test(x.q+x.why),d.title)}}
// videos: every module has one, and its sound was made from the words now in the script
const fs=require('fs'),{COURSE:V}=require('../video/build/speech.js');r('video/times.js');let secs=0;
const segs=JSON.parse(require('child_process').execFileSync('node',[path.join(__dirname,'../video/build/speech.js')],{maxBuffer:1e8}));
for(const m of C.mods){const v=V.videos[m.id],T=VTIMES[m.id],s=segs.find(x=>x.id===m.id);assert(v&&T,'no video '+m.id);assert.equal(T.key,s.key,m.id+' sound is older than its script');assert.equal(T.t.length,v.seg.length,m.id+' timings');assert(T.t.every((x,i)=>x<T.d&&(!i||x>T.t[i-1])),m.id+' order');assert(fs.statSync(path.join(__dirname,`../video/${m.id}.mp3`)).size>1e5,m.id+' sound');secs+=T.d}
// exams: enough simulations for a full-length exam, and research answers are in the literature index
for(const s of C.order){assert(C.tbs.filter(t=>t.sec===s).length>=C.sections[s].tbs,s+' simulations');assert(C.of(s).reduce((a,m)=>a+m.qs.length,0)>=C.sections[s].mcq,s+' questions')}
for(const t of C.tbs){assert(!ids.has(t.id));ids.add(t.id);for(const p of t.parts)if(p.t==='r')assert(LIT.some(l=>l[1]===p.a&&l[0].includes(t.sec)),t.id+' research answer not in the index')}
console.log(`ok: ${C.mods.length} modules, ${C.mods.length} videos (${Math.round(secs/60)} minutes), ${q} questions, ${c} cards, ${C.tbs.length} simulations, ${C.drills.length} drills`);
