/* The guide to one exam: facts, the exam day, what is tested, every topic in detail, and how to study. Text is in content/guide. */
COURSE.guides={};
COURSE.guide=(sec,txt)=>{
 const g=COURSE.guides[sec]={about:[],tips:[],areas:{},topics:{}};let a,t;
 for(const l of txt.trim().split('\n')){
  const k=l[0],x=l.slice(2);
  if(k==='@'){const m=/^@(\d) (.+)/.exec(l);a=+m[1];g.areas[a]=m[2]}
  else if(k==='T')t=g.topics[x]={do:[],know:[]};
  else if(k==='&'||k==='+')g.about.push(x);else if(k==='%')g.tips.push(x);
  else if(k==='>')t.what=x;else if(k==='-')t.do.push(x);else if(k==='*')t.know.push(x);else if(k==='!')t.trap=x;
 }
};
/* Share of each skill, from the 2027 blueprints: remember, apply, analyze, evaluate */
const SKILLS=[['Remember and understand','Know a rule, a term or a step.','Which form reports this?'],['Apply','Use the rule on a set of facts, often with a calculation.','What is the balance at year-end?'],['Analyze','Compare, find the cause or the mistake, and draw a conclusion.','Why do these two records disagree?'],['Evaluate','Weigh the evidence and judge.','Is this proof good enough?']],
 SKILLW={AUD:['30-40','30-40','15-25','5-15'],FAR:['5-15','45-55','35-45',''],REG:['25-35','35-45','25-35',''],BAR:['10-20','45-55','30-40',''],ISC:['55-65','20-30','10-20',''],TCP:['5-15','55-65','25-35','']};
const ROMAN=['','I','II','III','IV','V'];
/* Every topic the AICPA lists for the section, with your own progress on it */
const topicStat=t=>{const q=COURSE.topicQs(t),seen=q.filter(x=>S.q[x.id]).length,bad=q.filter(x=>missed(x.id)).length,ok=seen-bad;return{n:q.length,seen,ok,done:seen>=Math.min(5,q.length)&&ok/seen>=.8}};
const secTabs=(sec,pre)=>`<nav class="secbar" aria-label="Sections">${COURSE.order.map(s=>`<a class="${s}" href="#${pre}-${s.toLowerCase()}"${s===sec?' aria-current="page"':''}>${s}</a>`).join('')}</nav>`;
/* Buttons that jump to a heading on the same page */
const jumps=el=>el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const h=document.getElementById(b.dataset.j);h.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});h.tabIndex=-1;h.focus({preventScroll:true})});
function Guide(sec=curSec()){
 const c=COURSE.sections[sec],g=COURSE.guides[sec],areas=COURSE.areas[sec],all=COURSE.of(sec),list=COURSE.blueprint[sec].map(t=>({t,s:topicStat(t)})),d=list.filter(x=>x.s.done).length,lets=real(sec),sm=simMin(240,c.mcq,c.tbs);
 const dash=s=>s.replace('-',' to '),tb=(h,r)=>`<div class="scroll"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map(y=>`<td>${y}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 const toc=[['g1','At a glance'],['g2','Exam day'],['g3','What is tested'],...areas.map(a=>['ga'+a.n,`Area ${ROMAN[a.n]}`]),['g4','How to study']];
 const topic=({t,s},i)=>{const x=g.topics[t.t];return`<article class="gt"><h4><span class="onum${s.done?' on':''}">${s.done?Art.icon('tick'):i}</span>${esc(t.t)}</h4><p class="gw">${inline(x.what)}</p><div class="gc"><section><h5>What you'll be asked to do</h5><ul>${x.do.map(y=>`<li>${inline(y)}</li>`).join('')}</ul></section><section><h5>What to know</h5><ul>${x.know.map(y=>`<li>${inline(y)}</li>`).join('')}</ul></section></div><p class="gx"><b>Exam trap:</b> ${inline(x.trap)}</p><p class="gl"><span>Learn it in ${t.mods.slice(0,2).map(m=>`<a href="#m-${m}-read">${esc(COURSE.mod(m).title)}</a>`).join(' and ')}${s.seen?`. ${s.ok} of ${s.n} questions right so far`:''}</span><button class="btn small ghost" data-t="${t.id}" aria-label="Practice ${esc(t.t)}">Practice ${Math.min(10,s.n)} questions</button></p></article>`};
 let n=0;
 main.innerHTML=`${secTabs(sec,'g')}<h1>${sec} exam guide</h1><p class="lead">What ${sec} covers, how it is tested, and what to know about each topic.</p>
 <nav class="toc gtoc" aria-label="On this page"><b>On this page</b><div>${toc.map(([i,t])=>`<button data-j="${i}">${t}</button>`).join('')}</div></nav>
 <h2 id="g1">${sec} at a glance</h2>${g.about.map(x=>`<p>${inline(x)}</p>`).join('')}
 ${tb(['Fact',c.name],[['Kind of section',c.type==='Core'?'Core. Everyone takes it':'Discipline. You choose one of BAR, ISC or TCP'],['Time','4 hours, plus a 15-minute break that stops the clock'],['Multiple-choice questions',`${c.mcq}, worth ${c.w}% of the score`],['Task-based simulations',`${c.tbs}, worth ${100-c.w}% of the score`],['Passing score','75. It is a scaled score, not 75% correct'],['Pass rate, 2026 to the third quarter',`About ${c.pass}%`],['Study time many people plan for',`${c.hours} hours`],['In this course',`${all.length} lessons with videos, ${all.reduce((a,m)=>a+m.qs.length,0)} questions, ${COURSE.tbs.filter(t=>t.sec===sec).length} simulations`]].map(([a,b])=>[`<b>${a}</b>`,b]))}
 <h2 id="g2">How the four hours go</h2><p>The exam comes in five blocks, called testlets. You can move around inside one, but once you submit it you cannot go back.</p>
 ${tb(['Testlet','What is in it','Time to aim for'],lets.map((x,i)=>i<2?[`<b>${i+1}</b>`,`${x} multiple-choice questions`,`About ${Math.round(x*1.25)} minutes`]:[`<b>${i+1}</b>`,`${x} ${x===1?'simulation':'simulations'}${i===2?', then the break':''}`,`About ${x*sm} minutes`]))}
 <p>That pace is 75 seconds a question, which leaves about ${sm} minutes for each simulation. <a href="#exam">Try it in a practice exam</a>.</p>
 ${COURSE.outlines[sec]?`<p>Want the rules themselves, with examples? Open the <a href="#o-${sec.toLowerCase()}">${sec} study outline</a>.</p>`:''}<h2 id="g3">What is tested</h2><p>The AICPA splits ${sec} into ${areas.length} content areas. Each has a share of the score.</p>
 ${tb(['Content area','Share of the score','Lessons'],areas.map(a=>[`<b>Area ${ROMAN[a.n]}:</b> ${esc(a.t)}`,dash(a.w)+'%',`${all.filter(m=>m.area===a.n).length}`]))}
 <h3>The skills behind the questions</h3><p>The AICPA also decides how deep the questions go. For ${sec}, it aims for this mix:</p>
 ${tb(['Skill','What it means','A question might ask','Share'],SKILLS.map((x,i)=>SKILLW[sec][i]&&[`<b>${x[0]}</b>`,x[1],x[2],dash(SKILLW[sec][i])+'%']).filter(Boolean))}
 <div class="resume2"><span>${Art.ring(100*d/list.length,d+'')}</span><p><small>Your progress</small><b>${d} of ${list.length} topics solid</b><small>A topic counts after 5 or more answers with at least 80% right the last time you saw them.</small></p></div>
 ${areas.map(a=>{let gp='';return`<section class="ga"><h2 id="ga${a.n}"><small>Area ${ROMAN[a.n]}, ${dash(a.w)}% of the score</small>${esc(a.t)}</h2><p>${inline(g.areas[a.n])}</p>${list.filter(x=>x.t.area===a.n).map(x=>{const h=x.t.group!==gp?`<h3>${esc(gp=x.t.group)}</h3>`:'';return h+topic(x,++n)}).join('')}</section>`}).join('')}
 <h2 id="g4">How to study for ${sec}</h2><ol class="tips">${g.tips.map(x=>`<li>${inline(x)}</li>`).join('')}</ol><div class="row"><a class="btn" href="#s-${sec.toLowerCase()}">Start the ${sec} lessons</a><a class="btn ghost" href="#planner">Plan my weeks</a><a class="btn ghost" href="#exam">Take a practice exam</a></div>
 <p class="hint">Topic names are shortened and explained in our own words. The official 2027 outline is on the AICPA site, under <a href="#reference">Sources</a>.</p>`;
 jumps(main);main.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>startSet({sec,topic:b.dataset.t,n:10,filter:'all'}));
}
