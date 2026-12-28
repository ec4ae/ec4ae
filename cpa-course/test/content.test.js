/* node cpa-course/test/content.test.js : checks that every question, card, simulation and drill is well formed. */
const path=require('path'),assert=require('assert'),r=f=>require(path.join(__dirname,'..',f));
r('js/core.js');for(const f of['info','far','aud','reg','bar','isc','tcp','tbs','drills'])r(`content/${f}.js`);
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
console.log(`ok: ${C.mods.length} modules, ${q} questions, ${c} cards, ${C.tbs.length} simulations, ${C.drills.length} drills`);
