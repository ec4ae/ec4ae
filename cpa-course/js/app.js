/* Screens and startup. */
const main=document.getElementById('main'),NAV=[['home','Today'],['course','Course'],['practice','Practice'],['sims','Simulations'],['cards','Flashcards'],['exam','Exams'],['planner','Planner'],['community','Community'],['reference','Reference'],...NAVX];
const barRow=(t,p,v)=>`<div class="brow"><span>${inline(t)}</span><span class="track"><i style="width:${Math.max(0,Math.min(100,p||0))}%"></i></span><b>${v}</b></div>`;
const nice=(s,o={month:'long',day:'numeric',year:'numeric'})=>pdate(s).toLocaleDateString([],o);
const nextMod=sec=>COURSE.of(sec).find(m=>!S.mod[m.id]?.[0])||COURSE.of(sec).map(m=>({m,s:modStat(m)})).sort((a,b)=>a.s.right/a.s.n-b.s.right/b.s.n)[0].m;
const daysTo=d=>Math.round((pdate(d)-pdate(dkey()))/864e5);

function Home(){
 const p=getset('plan',{}),sec=p.sec||'FAR',nx=nextMod(sec),ms=modStat(nx),dc=allCards().filter(c=>S.card[c.id]&&due(c)).length,mi=COURSE.mods.flatMap(m=>m.qs).filter(q=>missed(q.id)).length,d=p.date?daysTo(p.date):null;
 const ms2=COURSE.of(sec),lv=Joy.level(),t=Joy.today(),g=Joy.goal(),sk=streak(),pt=Joy.patches();
 main.innerHTML=`<section class="hero" style="--sec:var(--${sec})">${Art.sky}${Art.hills}<div class="say1"><p class="chip">${d!==null&&d>=0?`<b>${d}</b> ${d===1?'day':'days'} until ${sec}`:`<a href="#planner">Set your ${sec} exam date</a>`}</p><h1>${ms.read?'Strengthen':'Up next'}: ${esc(nx.title)}</h1><p>${nx.min} minutes to read, then ${nx.qs.length} questions.</p><div class="row"><a class="btn" href="#m-${nx.id}">${ms.read?'Review lesson':'Start climbing'}</a><button class="btn ghost" id="q10">10 mixed questions</button>${local.get(EX)?'<a class="btn ghost" href="#exam">Resume your exam</a>':''}</div></div>${Art.peak(sec,ms2,nx)}</section>
 <section class="trio"><div>${Art.ring(100*t/g,t,'')}<p><b>${t>=g?'Goal reached':`${g-t} to go today`}</b><label class="goal">Daily goal <select id="goal">${[10,20,40,60].map(n=>`<option ${n===g?'selected':''}>${n}</option>`).join('')}</select></label></p></div><div><span class="blob BAR">${Art.icon('flame')}</span><p><b>${sk}-day streak</b>${sk?t?'Safe for today':'Answer one to keep it':'Starts with one answer'}</p></div><div class="lv"><span class="blob ISC">${lv.n}</span><p><b>${lv.name}</b><span class="track"><i style="width:${lv.pct}%"></i></span>${lv.left} points to the next camp</p></div></section>
 <section class="quick"><a class="tile TCP" href="#cards">${Art.icon('cards')}<b>${dc?`${dc} ${dc===1?'card':'cards'} due`:'Flashcards'}</b><span>${dc?'Catch them before they fade':'Learn a new deck'}</span></a><a class="tile FAR" href="#practice" id="tomiss">${Art.icon('practice')}<b>${mi?`${mi} to win back`:'Nothing missed'}</b><span>${mi?'Questions you missed last time':'Missed questions collect here'}</span></a><a class="tile AUD" href="#community" id="today">${Art.icon('community')}<b>Question of the day</b><span>One question, same for everyone</span></a></section>
 <h2>Your six peaks</h2><div class="peaks">${COURSE.order.map(s=>{const x=secStat(s);return`<a class="tile ${s}" href="#s-${s.toLowerCase()}">${Art.ring(x.ready,x.ready+'%')}<b>${s}</b><span>${COURSE.sections[s].type}</span><small>${x.read}/${x.mods} lessons, ${x.acc===null?'no answers yet':Math.round(100*x.acc)+'% accuracy'}</small></a>`}).join('')}</div>
 <p class="hint">Mastery weighs questions you last got right by exam area (65%), best simulation scores (25%) and lessons read (10%). It measures progress through this course and does not predict an exam score.</p>
 <h2>Patches, ${pt.filter(x=>x[2]).length} of ${pt.length}</h2><ul class="patches">${pt.map(x=>`<li${x[2]?'':' class="off"'}>${Art.patch(x[2],x[3],x[4])}<b>${x[0]}</b><small>${x[1]}${x[2]?', earned':''}</small></li>`).join('')}</ul>
 <aside class="news"><h2>What changes in 2027</h2><p>New blueprints start on January 1, 2027. Testing stops July 1 to 11 and returns on July 12 on a new exam platform, with slower Core score releases for about a year. <a href="#reference">See dates and details</a></p></aside>`;
 Art.place(main,ms2,nx);
 main.querySelector('#goal').onchange=e=>{setset('goal',+e.target.value);Home()};
 main.querySelector('#q10').onclick=()=>startSet({sec,n:10,filter:'all',drills:true});
 main.querySelector('#tomiss').onclick=e=>{e.preventDefault();startSet({sec:'',n:20,filter:'missed'})};
 main.querySelector('#today').onclick=()=>{Comm.tab='today'};
}
function startSet(o){PracticeRun=o;location.hash==='#practice'?route():location.hash='practice'}
let PracticeRun=null;
function buildSet(o){
 let ms=COURSE.mods.filter(m=>(!o.sec||m.sec===o.sec)&&(!o.mod||m.id===o.mod)&&(!o.area||m.area===+o.area)),qs=ms.flatMap(m=>m.qs);
 if(o.filter==='new')qs=qs.filter(q=>!S.q[q.id]);if(o.filter==='missed')qs=qs.filter(q=>missed(q.id));if(o.filter==='flagged')qs=qs.filter(q=>flagged(q.id));
 let out=o.only==='drills'?[]:pick(qs,o.n).map(makeQ);
 const dr=COURSE.drills.filter(d=>ms.some(m=>m.id===d.mod));
 if(o.drills&&dr.length){const k=o.only==='drills'?o.n:Math.max(o.n-out.length,Math.round(o.n*.2));out=shuffle([...out.slice(0,o.n-k),...Array.from({length:k},()=>makeDrill(dr[Math.floor(Math.random()*dr.length)]))])}
 return out;
}
function Practice(){
 if(PracticeRun){const o=PracticeRun;PracticeRun=null;main.innerHTML='<h1>Practice</h1><div id="quiz"></div>';return Quiz(main.querySelector('#quiz'),buildSet(o),{again:()=>startSet(o)})}
 const cur=getset('plan',{}).sec||'FAR';
 main.innerHTML=`<h1>Practice</h1><p class="lead">${COURSE.mods.reduce((a,m)=>a+m.qs.length,0)} written questions with explanations, plus ${COURSE.drills.length} number drills that never repeat.</p><form class="panel form" id="pf"><label>Section<select id="fsec">${secOpts(cur,'All sections')}</select></label><label>Content area<select id="farea"></select></label><label>Module<select id="fmod"></select></label><label>Questions<select id="ffil"><option value="all">All</option><option value="new">Not seen yet</option><option value="missed">Missed last time</option><option value="flagged">Flagged</option></select></label><label>How many<select id="fn"><option>5</option><option selected>10</option><option>20</option><option>30</option></select></label><label>Number drills<select id="fdr"><option value="mix">Mix some in</option><option value="no">Leave out</option><option value="only">Drills only</option></select></label><button class="btn">Start</button></form><h2>Weakest modules in <span id="ws"></span></h2><div class="bars" id="weak"></div>`;
 const $=i=>main.querySelector(i),fill=()=>{const s=$('#fsec').value,a=$('#farea').value;$('#fmod').innerHTML='<option value="">All modules</option>'+COURSE.mods.filter(m=>(!s||m.sec===s)&&(!a||m.area===+a)).map(m=>`<option value="${m.id}">${s?'':m.sec+': '}${esc(m.title)}</option>`).join('')};
 const areas=()=>{const s=$('#fsec').value;$('#farea').innerHTML='<option value="">All areas</option>'+(COURSE.areas[s]||[]).map(a=>`<option value="${a.n}">${esc(a.t)}</option>`).join('');fill();const v=s||cur;$('#ws').textContent=v;$('#weak').innerHTML=COURSE.of(v).map(m=>({m,s:modStat(m)})).sort((a,b)=>a.s.right/a.s.n-b.s.right/b.s.n).slice(0,5).map(({m,s})=>`<a href="#m-${m.id}">${barRow(m.title,100*s.right/s.n,`${s.right}/${s.n}`)}</a>`).join('')};
 $('#fsec').onchange=areas;$('#farea').onchange=fill;areas();
 $('#pf').onsubmit=e=>{e.preventDefault();const d=$('#fdr').value;startSet({sec:$('#fsec').value,area:$('#farea').value,mod:$('#fmod').value,filter:$('#ffil').value,n:+$('#fn').value,drills:d!=='no'&&($('#ffil').value==='all'||d==='only'),only:d==='only'?'drills':''})};
}
function Course(sec){
 if(!sec){
  main.innerHTML=`<h1>Course</h1><p class="lead">Pass the three Core sections and one Discipline. Pick a section to see its lessons, or search everything.</p><label class="search">Search lessons, questions and cards<input id="find" type="search" autocomplete="off" placeholder="Try: goodwill, wash sale, RTO"></label><div id="found"></div><div class="secs">${COURSE.order.map(s=>{const c=COURSE.sections[s],x=secStat(s);return`<a class="sec tile ${s}" href="#s-${s.toLowerCase()}"><b>${s}</b><span>${c.name}</span><small>${c.type}. ${x.mods} modules, ${x.n} questions, 3 simulations</small><span class="track"><i style="width:${x.ready}%"></i></span></a>`}).join('')}</div>`;
  const f=main.querySelector('#find'),o=main.querySelector('#found');
  f.oninput=()=>{const v=f.value.trim().toLowerCase();if(v.length<2){o.innerHTML='';return}const r=COURSE.mods.map(m=>{const b=plain(m.body).join(' ')+' '+m.body.filter(l=>l[0]==='|').join(' '),i=b.toLowerCase().indexOf(v),c=m.cards.find(c=>(c.f+c.b).toLowerCase().includes(v)),q=m.qs.filter(q=>(q.q+q.why).toLowerCase().includes(v)).length,t=m.title.toLowerCase().includes(v);return{m,sc:(t?5:0)+(i>=0?3:0)+(c?2:0)+q*.5,s:i>=0?(i>50?'...':'')+b.slice(Math.max(0,i-50),i+110)+'...':c?c.f+': '+c.b:'',q}}).filter(x=>x.sc).sort((a,b)=>b.sc-a.sc);o.innerHTML=r.length?`<ul class="plain found">${r.slice(0,12).map(x=>`<li><a href="#m-${x.m.id}"><b>${x.m.sec}: ${esc(x.m.title)}</b></a><br>${esc(x.s.replace(/\*\*/g,''))} <span class="by">${x.q?x.q+' matching question'+(x.q>1?'s':''):''}</span></li>`).join('')}</ul>`:'<p class="empty">Nothing found. Try a shorter word.</p>'};
  return;
 }
 const c=COURSE.sections[sec];
 main.innerHTML=`<p class="crumb"><a href="#course">Course</a> / ${sec}</p><h1>${sec}: ${c.name}</h1><p class="meta">${c.type} section. ${c.mcq} multiple-choice questions and ${c.tbs} simulations in 4 hours, scored ${c.w}% and ${100-c.w}%. Cumulative 2026 pass rate through Q3: about ${c.pass}%.</p>${COURSE.areas[sec].map(a=>`<h2>${esc(a.t)} <span class="wt">${a.w}%</span></h2><ul class="trail">${COURSE.of(sec).filter(m=>m.area===a.n).map((m,i)=>{const s=modStat(m),cur=m===nextMod(sec);return`<li style="--k:${[0,1,2,1][i%4]};--d:${[1,1,-1,-1][i%4]}"><a href="#m-${m.id}"${cur?' class="cur"':''}><span class="knob${s.read?' on':''}">${Art.ring(100*s.right/s.n,s.read?Art.icon('tick'):COURSE.of(sec).indexOf(m)+1)}${cur?Art.goat():''}</span><span><b>${esc(m.title)}</b><small>${s.read?'Read. ':''}${m.min} min, ${s.right} of ${s.n} questions right</small></span></a></li>`}).join('')}</ul>`).join('')}<h2>Simulations</h2>${simList(sec)}<div class="row"><button class="btn" id="mix">Mixed ${sec} set</button><a class="btn ghost" href="#exam">Practice exam</a></div>`;
 main.querySelector('#mix').onclick=()=>startSet({sec,n:20,filter:'all',drills:true});
}
const simList=sec=>`<ul class="mods">${COURSE.tbs.filter(t=>!sec||t.sec===sec).map(t=>`<li><a href="#sim-${t.id}"><span class="tick${S.sim[t.id]?.[0]>=.75?' on':''}"></span><span>${sec?'':`<b>${t.sec}</b> `}${esc(t.title)}</span><small>${esc(t.kind)}</small><small class="num">${S.sim[t.id]?Math.round(100*S.sim[t.id][0])+'%':'Not tried'}</small></a></li>`).join('')}</ul>`;
function Module(id,step='read'){
 const m=COURSE.mod(id);if(!m)return Course();
 const list=COURSE.of(m.sec),i=list.indexOf(m),dr=COURSE.drills.filter(d=>d.mod===id),sm=COURSE.tbs.filter(t=>t.mod===id),a=COURSE.areas[m.sec].find(a=>a.n===m.area);
 const steps=[['read','Lesson'],['work',`Homework (${m.qs.length})`],...(dr.length?[['drill','Number drills']]:[]),['card',`Flashcards (${m.cards.length})`],...(sm.length?[['sim','Simulation']]:[]),['note','My notes']];
 main.innerHTML=`<p class="crumb"><a href="#course">Course</a> / <a href="#s-${m.sec.toLowerCase()}">${m.sec}</a> / ${esc(a.t)}</p><h1>${esc(m.title)}</h1><div class="tabs scroll" role="tablist">${steps.map(([k,t])=>`<button role="tab" data-s="${k}" aria-selected="${k===step}">${t}</button>`).join('')}</div><div id="step"></div>`;
 main.querySelectorAll('.tabs [data-s]').forEach(b=>b.onclick=()=>Module(id,b.dataset.s));
 const el=main.querySelector('#step');
 if(step==='read'){
  el.innerHTML=`<div class="row"><span class="hint">About ${m.min} minutes with notes</span>${Voice.t?'<button class="btn small ghost" id="say">Listen to the lesson</button>':''}<button class="btn small ghost" id="askl">Ask the tutor</button></div><article class="lesson">${lesson(m.body)}</article><div class="row end"><button class="btn" id="did">${S.mod[id]?.[0]?'Go to homework':'Mark as read and start homework'}</button><span class="grow"></span>${list[i-1]?`<a class="btn ghost" href="#m-${list[i-1].id}">Previous</a>`:''}${list[i+1]?`<a class="btn ghost" href="#m-${list[i+1].id}">Next lesson</a>`:''}</div>`;
  el.querySelector('#did').onclick=()=>{if(!S.mod[id]?.[0]){put('mod',id,[1]);Joy.confetti(50);Joy.note([523,784]);Joy.check()}Module(id,'work');scrollTo(0,0)};
  el.querySelector('#askl').onclick=()=>Tutor.open(`Lesson: ${m.sec}, ${m.title}\n${m.body.join('\n')}`);
  const s=el.querySelector('#say');if(s)s.onclick=()=>Voice.toggle(m,s);
 }else if(step==='work')Quiz(el,shuffle(m.qs).map(makeQ),{again:()=>Module(id,'work')});
 else if(step==='drill')Quiz(el,Array.from({length:10},()=>makeDrill(dr[Math.floor(Math.random()*dr.length)])),{again:()=>Module(id,'drill')});
 else if(step==='card')Deck(el,m.cards,()=>Module(id,'card'));
 else if(step==='sim')el.innerHTML=`<ul class="mods">${sm.map(t=>`<li><a href="#sim-${t.id}"><span class="tick${S.sim[t.id]?.[0]>=.75?' on':''}"></span><span>${esc(t.title)}</span><small>${esc(t.kind)}</small><small class="num">${S.sim[t.id]?Math.round(100*S.sim[t.id][0])+'%':'Not tried'}</small></a></li>`).join('')}</ul>`;
 else{el.innerHTML='<label class="wide">Private notes for this module<textarea id="nt" rows="12" maxlength="8000" placeholder="Write the rule in your own words. That is the part you will remember."></textarea></label><p class="hint" id="ns" role="status"></p>';const t=el.querySelector('#nt');t.value=S.notes[id]?.[0]||'';let k;t.oninput=()=>{clearTimeout(k);k=setTimeout(()=>{put('notes',id,[t.value]);if(el.isConnected)el.querySelector('#ns').textContent='Saved'},500)}}
}
function Deck(el,cards,again){
 let i=0,open=false;cards=[...cards];const n=cards.length;
 const draw=()=>{
  if(i>=cards.length){document.removeEventListener('keydown',key);Joy.finish(1);el.innerHTML=`${Art.goat('happy')}<h2>Deck finished</h2><p>${n} cards reviewed. Cards you knew come back after 1, 3, 7, 16 and then 35 days. Cards you missed come back today.</p><button class="btn" id="ag">Done</button>`;el.querySelector('#ag').onclick=again;return}
  const c=cards[i],m=COURSE.mod(c.mod);
  el.innerHTML=`<div class="qhead"><span>Card ${i+1} of ${cards.length}</span><span class="grow"></span><span>${m?m.sec+': '+esc(m.title):'My card'}</span></div><button class="card${open?' open':''}" id="flip" aria-live="polite"><span>${inline(c.f)}</span>${open?`<b>${inline(c.b)}</b>`:'<small>Say the answer out loud, then tap</small>'}</button><div class="row mid">${open?'<button class="btn ghost" data-g="0">Missed it</button><button class="btn" data-g="1">Got it</button><button class="btn ghost" data-g="2">Too easy</button>':'<button class="btn" data-g="x">Show answer</button>'}</div><p class="hint mid">Swipe right if you got it, left if you missed it. Keys: Space, then 1, 2 or 3</p>`;
  const f=el.querySelector('#flip');let x0=null,dx=0;f.onpointerdown=e=>{x0=e.clientX;dx=0};f.onpointermove=e=>{if(x0===null||!open)return;dx=e.clientX-x0;if(Math.abs(dx)>8){f.setPointerCapture(e.pointerId);f.style.transform=`translateX(${dx}px) rotate(${dx/22}deg)`;f.dataset.w=dx>70?'yes':dx<-70?'no':''}};f.onpointerup=f.onpointercancel=e=>{x0=null;f.style.transform='';f.dataset.w='';if(e.type==='pointerup'&&Math.abs(dx)>70)rate(dx>0?1:0)};
  f.onclick=()=>{if(Math.abs(dx)>8)return;open=!open;draw()};
  el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>b.dataset.g==='x'?(open=true,draw()):rate(+b.dataset.g));
 };
 const rate=g=>{const c=cards[i];grade(c,g);Joy.note(g?[587,740]:[262]);Joy.check();if(g===0&&cards.filter(x=>x===c).length<3)cards.push(c);i++;open=false;draw()};
 const key=e=>{if(!el.isConnected)return document.removeEventListener('keydown',key);if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||document.querySelector('aside.tool:not([hidden])'))return;if(e.key===' '){e.preventDefault();open=!open;draw()}else if(open&&'123'.includes(e.key))rate(+e.key-1)};
 document.addEventListener('keydown',key);if(!n){el.innerHTML='<p class="empty">No cards here yet.</p>';return}draw();
}
function Cards(){
 const all=allCards(),cur=getset('plan',{}).sec||'FAR',mine=all.filter(c=>c.mine);
 main.innerHTML=`<h1>Flashcards</h1><p class="lead">Spaced repetition: each card returns just before you would forget it.</p><div class="bars">${COURSE.order.map(s=>{const c=all.filter(c=>c.mod?.startsWith(s.toLowerCase())),k=c.filter(c=>S.card[c.id]?.[0]>=3).length;return barRow(s,100*k/c.length,`${k}/${c.length} learned`)}).join('')}</div><form class="panel form" id="df"><label>Section<select id="dsec">${secOpts(cur,'All sections')}</select></label><label>Cards<select id="dset"><option value="due">Due and new</option><option value="rev">Due for review only</option><option value="all">All, shuffled</option><option value="mine">My own cards (${mine.length})</option></select></label><label>How many<select id="dn"><option>10</option><option selected>20</option><option>40</option></select></label><button class="btn">Start deck</button></form><div id="deck"></div><details class="panel"><summary>Write your own card</summary><form class="form" id="nf"><label>Module<select id="cmod">${COURSE.mods.map(m=>`<option value="${m.id}">${m.sec}: ${esc(m.title)}</option>`).join('')}</select></label><label class="wide">Front<input id="cf" maxlength="300" required></label><label class="wide">Back<textarea id="cb" rows="2" maxlength="600" required></textarea></label><button class="btn">Add card</button></form></details>${mine.length?`<details class="panel"><summary>My cards</summary><ul class="plain">${mine.map(c=>`<li><b>${esc(c.f)}</b><br>${esc(c.b)} <button class="link" data-rm="${c.id}">Delete</button></li>`).join('')}</ul></details>`:''}`;
 const $=i=>main.querySelector(i);
 $('#df').onsubmit=e=>{e.preventDefault();const s=$('#dsec').value.toLowerCase(),k=$('#dset').value;let c=allCards().filter(c=>!s||c.mod.startsWith(s));if(k==='mine')c=c.filter(c=>c.mine);if(k==='rev')c=c.filter(c=>S.card[c.id]&&due(c));if(k==='due')c=shuffle(c.filter(due)).sort((a,b)=>!!S.card[b.id]-!!S.card[a.id]);else c=shuffle(c);$('#df').hidden=true;Deck($('#deck'),c.slice(0,+$('#dn').value),Cards)};
 $('#nf').onsubmit=e=>{e.preventDefault();put('my','my'+now().toString(36),[$('#cf').value.trim(),$('#cb').value.trim(),$('#cmod').value,0]);Cards()};
 main.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{const v=S.my[b.dataset.rm];put('my',b.dataset.rm,['','',v[2],1]);Cards()});
}
function window4(sec,d){const core=COURSE.sections[sec].type==='Core';return(core?COURSE.core:COURSE.disc).find(r=>d>=r[0]&&d<=r[1])}
function Planner(){
 const p=getset('plan',{}),sec=p.sec||'FAR';
 main.innerHTML=`<h1>Planner</h1><p class="lead">Set one exam at a time. The plan spreads its lessons over your weeks and keeps the end free for review.</p><form class="panel form" id="plf"><label>Section<select id="plsec">${secOpts(sec)}</select></label><label>Exam date<input type="date" id="pldate" value="${esc(p.date||'')}" min="${dkey()}" required></label><label>Hours a week<input type="number" id="plh" min="2" max="60" value="${+p.h||12}" required></label><button class="btn">Build my plan</button></form><div id="plan"></div>`;
 main.querySelector('#plf').onsubmit=e=>{e.preventDefault();setset('plan',{sec:main.querySelector('#plsec').value,date:main.querySelector('#pldate').value,h:+main.querySelector('#plh').value,from:dkey()});Planner()};
 if(!p.date)return;
 const box=main.querySelector('#plan'),left=daysTo(p.date);
 if(left<0){box.innerHTML='<p class="empty">That exam date has passed. Choose the next one.</p>';return}
 const start=p.from<dkey()&&p.from?p.from:dkey(),wks=Math.max(1,Math.ceil((pdate(p.date)-pdate(start))/6048e5)),rev=wks>=6?2:wks>=3?1:0,ms=COURSE.of(sec),lw=Math.max(1,wks-rev),need=COURSE.sections[sec].hours,hrs=Math.round(p.h*(pdate(p.date)-pdate(start))/6048e5),low=+need.split(' ')[0],rel=window4(sec,p.date);
 let rows='';for(let w=0;w<wks;w++){const a=pdate(start);a.setDate(a.getDate()+7*w);const mods=w<lw?ms.slice(Math.round(w*ms.length/lw),Math.round((w+1)*ms.length/lw)):[],cur=dkey(a)<=dkey()&&(()=>{const b=new Date(a);b.setDate(b.getDate()+7);return dkey(b)>dkey()})();
  rows+=`<li class="${cur?'cur':''}"><div><b>Week ${w+1}</b><small>${a.toLocaleDateString([], {month:'short',day:'numeric'})}${cur?', this week':''}</small></div><div>${mods.map(m=>`<a href="#m-${m.id}"><span class="tick${S.mod[m.id]?.[0]?' on':''}"></span>${esc(m.title)}</a>`).join('')}${w<lw?`<p>${mods.length?'Homework for each lesson, then 20 mixed questions and your due flashcards':'Catch up, then 40 mixed questions and one simulation'}</p>`:w===wks-1?'<p>Half exam early in the week. Redo missed questions, scan the formula sheet, rest the day before.</p>':'<p>One half exam, all three simulations, and 100 questions in your weakest area.</p>'}</div></li>`}
 box.innerHTML=`<div class="figs"><div><b>${left}</b>days left</div><div><b>${hrs}</b>study hours in the plan</div><div><b>${need}</b>hours many candidates plan for</div></div>${hrs<low?`<p class="note trap"><b>Tight schedule</b> You have about ${hrs} hours. Add hours each week or choose a later date.</p>`:''}<p>${rel?`Testing is open on ${nice(p.date)}. Target score release: <b>${nice(rel[2])}</b>, if the AICPA gets your file on time.`:p.date>='2028'?'Score dates for 2028 are not in this course yet. Check the AICPA schedule.':p.date<'2027'?'Check the AICPA schedule for score dates before 2027.':`<b>${sec} is not offered on ${nice(p.date)}.</b> See the testing dates under <a href="#reference">Reference</a>.`}</p><ol class="weeks">${rows}</ol>`;
}
function Reference(){
 const f=d=>nice(d,{month:'short',day:'numeric'}),tb=(h,r)=>`<div class="scroll"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map(y=>`<td>${y}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 main.innerHTML=`<h1>Reference</h1><p class="lead">Exam facts checked on ${COURSE.checked}. Score dates are targets that the AICPA may change, so confirm before you book.</p><nav class="scroll jump" aria-label="On this page">${[['Exam format','rf'],['2027 blueprint','rb'],['Testing and scores','rd'],['Tax amounts','rt'],['Formulas','rm'],['Licensing','rl'],['Sources','rs']].map(([t,i])=>`<button data-j="${i}">${t}</button>`).join('')}</nav>
 <h2 id="rf">Exam format</h2>${tb(['Section','Questions','Simulations','MCQ / TBS weight','Pass rate, 2026 to Q3'],COURSE.order.map(s=>{const c=COURSE.sections[s];return[`<b>${s}</b> ${c.name}`,c.mcq,c.tbs,`${c.w}% / ${100-c.w}%`,`about ${c.pass}%`]}))}<p>Each section takes 4 hours in five testlets: two of questions, three of simulations. A 15-minute break after the third testlet stops the clock. You need a scaled score of 75. Pass AUD, FAR and REG plus one Discipline: BAR, ISC or TCP.</p>
 <h2 id="rb">2027 blueprint</h2><p>In effect from January 1, 2027. Area weights did not change.</p>${tb(['Section','What changed','Covered in'],COURSE.changes.map(c=>[`<b>${c[0]}</b>`,c[1],`<a href="#m-${c[2]}">Lesson</a>`]))}<p><b>Tax law timing.</b> A change becomes testable in the calendar quarter that begins six months after the later of its effective or enactment date. The July 2025 tax act has been tested since July 1, 2026. By the same rule, 2027 amounts would arrive around July 2027. This course therefore works with 2026 amounts.</p>
 <h2 id="rd">Testing and scores</h2><p><b>No testing July 1 to 11, 2027.</b> A new exam platform with a changed screen layout starts July 12. Practice with the AICPA sample tests for the version you will sit.</p><h3>Core: AUD, FAR, REG</h3>${tb(['Exam data received or test date','Target release'],COURSE.core.map(r=>[`${f(r[0])} to ${f(r[1])}`,nice(r[2])]))}<h3>Disciplines: BAR, ISC, TCP</h3>${tb(['Test dates','Target release'],COURSE.disc.map(r=>[`${f(r[0])} to ${f(r[1])}`,nice(r[2])]))}
 <h2 id="rt">Tax amounts</h2>${tb(['Item','Tax year 2026','Tax year 2027'],COURSE.tax)}
 <h2 id="rm">Formulas</h2>${COURSE.formulas.map(([s,r])=>`<h3>${s}</h3>${tb(['Measure','Formula'],r)}`).join('')}
 <h2 id="rl">Licensing</h2><p>Many states now accept 120 credit hours plus two years of experience beside the older route of 150 hours plus one year. Start dates differ: Ohio and Georgia began January 1, 2026, New York on November 21, 2026, and California's is fully in force in 2027. State boards also set how long a passed section counts, often 30 months or more. Check your own board before you register.</p>
 <h2 id="rs">Sources</h2><ul>${COURSE.sources.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul><p class="hint">Independent study material with original questions. Not affiliated with or endorsed by the AICPA, NASBA, Becker or any other review company. The official blueprints decide what is tested. AI helped write this course, so report anything that looks wrong in Community and check it against the official sources.</p>`;
 main.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.j).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
}
let shown='';
function route(){
 const h=location.hash.slice(1)||'home',moved=h!==shown;shown=h;if(Voice.on)Voice.t.stop();clearInterval(Comm.rt);
 const tab=h.startsWith('m-')||h.startsWith('s-')?'course':h.startsWith('sim-')?'sims':h;
 document.querySelectorAll('#nav a').forEach(a=>{const on=a.hash==='#'+tab;on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');});if(moved)moreMenu(false);Joy.run=moved?0:Joy.run;
 if(h.startsWith('m-'))Module(h.slice(2));
 else if(h.startsWith('s-')&&COURSE.sections[h.slice(2).toUpperCase()])Course(h.slice(2).toUpperCase());
 else if(h.startsWith('sim-')&&COURSE.tbs.some(t=>t.id===h.slice(4)))SimPage(main,COURSE.tbs.find(t=>t.id===h.slice(4)));
 else if(h==='course')Course();else if(h==='practice')Practice();
 else if(h==='sims')main.innerHTML=`<h1>Simulations</h1><p class="lead">${COURSE.tbs.length} task-based simulations with exhibits, journal entries, document review and research. Your work is kept if you leave and come back.</p>${COURSE.order.map(s=>`<h2>${s}</h2>${simList(s)}`).join('')}`;
 else if(h==='cards')Cards();else if(h==='exam')Exam(main);else if(h==='planner')Planner();else if(h==='community')CommunityPage(main);else if(h==='reference')Reference();else if(globalThis.Public?.pages[h])Public.pages[h]();else Home();
 if(moved)scrollTo(0,0);
}
const syncText=()=>{document.getElementById('sync').textContent=cloud.status==='synced'?'Progress saved to your account':'Progress saved in this browser'};
document.getElementById('nav').innerHTML=`<ul>${NAV.map(([k,t])=>`<li${['home','course','practice','cards'].includes(k)?'':' class="xtra"'}><a href="#${k}">${Art.icon(k)}<span>${t}</span></a></li>`).join('')}<li class="morebtn"><button id="more" aria-expanded="false">${Art.icon('more')}<span>More</span></button></li></ul>`;document.getElementById('logo').innerHTML=Art.goat();
const moreMenu=v=>{document.getElementById('nav').classList.toggle('open',v);document.getElementById('more').setAttribute('aria-expanded',v)};document.getElementById('more').onclick=()=>moreMenu(!document.getElementById('nav').classList.contains('open'));
const snd=document.getElementById('snd'),sndText=()=>{const o=!!getset('sound',0);snd.innerHTML=Art.icon('sound')+`<span>${o?'Sound on':'Sound off'}</span>`;snd.setAttribute('aria-pressed',o)};snd.onclick=()=>{setset('sound',getset('sound',0)?0:1);sndText();Joy.note([523,784])};sndText();
new MutationObserver(banner).observe(main,{childList:true});
document.querySelectorAll('[data-tool]').forEach(b=>{b.innerHTML=Art.icon(b.dataset.tool)+`<span>${b.textContent}</span>`;b.onclick=()=>Tools.open(b.dataset.tool)});
addEventListener('hashchange',route);document.addEventListener('sync',()=>{syncText();Comm.board()});
document.addEventListener('state',()=>{Joy.mark();sndText();if((location.hash||'#home')==='#home')Home()});
if(!local.get('tt-joy'))Joy.mark();Tools.init();syncText();route();
(async()=>{
 const pub=globalThis.Public?.on?Public:null,use=async n=>{try{return await(pub||globalThis.claude)?.use(n)??null}catch{return null}};
 use('sample').then(f=>{Tutor.fn=f;Tutor.draw()});
 use('tts').then(t=>{Voice.t=t;if(t&&/^#m-/.test(location.hash)&&document.querySelector('.lesson')&&scrollY<80)route()});
 const[db,user]=await Promise.all([use('db'),use('user')]);
 cloud.user=user;cloud.id=user?await user.id():null;
 if(!db||!cloud.id){Comm.state='off';Comm.form();Comm.paint();return}
 cloud.db=db;Comm.owner=await user.isOwner().catch(()=>false);Comm.readonly=await user.can('data.write').catch(()=>null)===false;
 connectState();if(!pub||Comm.named())Comm.start();if(pub){if(location.hash==='#community')route();return}if(location.hash==='#community')Comm.form();
 const room=await use('room');if(room){Comm.room=room;room.onPeers(({peers})=>{Comm.peers=peers;Comm.who(peers.map(p=>p.by).filter(Boolean))},()=>{Comm.room=null})}
})();
