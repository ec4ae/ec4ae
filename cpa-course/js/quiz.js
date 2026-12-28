/* Multiple-choice engine, simulations and the timed exam. */
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const numeric=t=>/^[($-]*[\d,.]+[%)]?( units| days| sets?)?$/.test(t)?parseFloat(t.replace(/[^\d.]/g,''))*(/^[(-]/.test(t)?-1:1):NaN;
function order(opts){const v=opts.map(o=>numeric(o.t));return v.every(x=>!isNaN(x))?[...opts].sort((a,b)=>numeric(a.t)-numeric(b.t)):shuffle(opts)}
const makeQ=q=>({id:q.id,mod:q.mod,q:q.q,why:q.why,opts:order(q.opts)});
function makeDrill(d){
 let x;do x=d.make();while(!x);
 const seen=new Set([x.f(x.a)]),opts=[{t:x.f(x.a),ok:true}];
 for(const w of [...shuffle(x.wrongs||x.wrong),...[1.1,.9,1.25,.75,1.5,.5].map(k=>x.a*k),x.a+1,x.a+2,x.a+1000,x.a+2500,x.a+4000]){const t=x.f(w);if(opts.length<4&&!seen.has(t)){seen.add(t);opts.push({t,ok:false})}}
 return{id:'d:'+d.mod,mod:d.mod,q:x.q,why:x.why,opts:order(opts),drill:d.title};
}
const pick=(list,n)=>shuffle(list).slice(0,n);
const optHTML=(q,sel,show,cut=[])=>`<div class="opts" role="radiogroup" aria-label="Answer choices">${q.opts.map((o,i)=>`<div class="opt${sel===i?' sel':''}${show?(o.ok?' ok':sel===i?' no':''):''}${cut.includes(i)?' cut':''}"><button class="pick" role="radio" aria-checked="${sel===i}" data-i="${i}" ${show?'disabled':''}><span class="let">${'ABCD'[i]}</span><span>${inline(o.t)}${show&&o.ok?' <em>Correct</em>':show&&sel===i?' <em>Your answer</em>':''}</span></button>${show?'':`<button class="strike" data-x="${i}" aria-label="Cross out choice ${'ABCD'[i]}" title="Cross out">&times;</button>`}</div>`).join('')}</div>`;

/* Practice quiz with an answer after each question */
function Quiz(el,items,o={}){
 let i=0,sel=null,show=false,cut=[],res=[],cheer='';
 const draw=()=>{
  if(i>=items.length)return done();
  const q=items[i],m=COURSE.mod(q.mod);
  el.innerHTML=`<div class="qhead"><span>Question ${i+1} of ${items.length}</span><span class="grow"></span>${q.drill?`<span>Drill: ${esc(q.drill)}</span>`:`<button class="btn small ghost" id="qflag" aria-pressed="${flagged(q.id)}">${flagged(q.id)?'Flagged':'Flag'}</button>`}<button class="btn small ghost" id="qend">End set</button></div><div class="bar"><i style="width:${100*i/items.length}%"></i></div><p class="stem">${inline(q.q)}</p>${optHTML(q,sel,show,cut)}${show?`<div class="why ${q.opts[sel].ok?'good':'bad'}" role="status">${Art.goat(q.opts[sel].ok?'happy':'sad')}<div><b>${cheer}</b><p>${inline(q.why)}</p><p class="links"><a href="#m-${m.id}">Review: ${esc(m.title)}</a><button class="link" id="qask">Ask the tutor</button>${q.drill?'':'<button class="link" id="qtalk">Discuss with the group</button>'}</p></div></div>`:''}<div class="row"><button class="btn" id="qgo" ${sel===null?'disabled':''}>${show?(i+1<items.length?'Next question':'See results'):'Check answer'}</button><span class="hint">Keys: 1 to 4 to choose, Enter to go on</span></div>`;
  el.querySelectorAll('.pick').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;draw()});
  el.querySelectorAll('.strike').forEach(b=>b.onclick=()=>{const x=+b.dataset.x;cut=cut.includes(x)?cut.filter(y=>y!==x):[...cut,x];draw()});
  const on=(id,f)=>{const b=el.querySelector('#'+id);if(b)b.onclick=f};
  on('qgo',go);on('qend',()=>{items=items.slice(0,res.length);i=items.length;done()});
  on('qflag',()=>{put('flags',q.id,[flagged(q.id)?0:1]);draw()});
  on('qask',()=>Tutor.open(`I just answered this CPA exam question.\nQuestion: ${q.q}\nChoices: ${q.opts.map(x=>x.t).join(' | ')}\nCorrect: ${q.opts.find(x=>x.ok).t}\nMy answer: ${q.opts[sel].t}\nBook explanation: ${q.why}`,'Explain this one a different way, step by step.'));
  on('qtalk',()=>{local.set('tt-draft',{kind:'question',ref:q.id,title:q.q.slice(0,110),sec:m.sec,body:''});location.hash='community'});
 };
 const go=()=>{if(sel===null)return;if(!show){show=true;const ok=items[i].opts[sel].ok;res.push(ok);record(items[i].id,ok);Joy.answer(ok);cheer=Joy.say(ok);draw();if(ok&&Joy.run%5===0)Joy.confetti(40);el.querySelector('#qgo').focus({preventScroll:true})}else{i++;sel=null;show=false;cut=[];draw();el.scrollIntoView({block:'start'})}};
 const done=()=>{
  document.removeEventListener('keydown',key);const r=res.filter(Boolean).length,n=res.length,bad=items.filter((q,k)=>res[k]===false);if(n)Joy.finish(r/n);
  el.innerHTML=n?`<div class="result">${Art.ring(100*r/n,Math.round(100*r/n)+'%','xl')}<div><h2>${r} of ${n} correct</h2><p>${r/n>=.8?'Strong set. Keep this topic warm with a few mixed questions each week.':r/n>=.6?'Close. Read the explanations for the ones you missed, then try them again tomorrow.':'This topic needs another pass. Go back to the lesson before you try more questions.'}</p></div>${Art.goat(r/n>=.6?'happy':'')}</div>${bad.length?`<h3>Missed</h3><ul class="plain">${bad.map(q=>`<li>${inline(q.q)}<br><b>${inline(q.opts.find(x=>x.ok).t)}</b> <a href="#m-${q.mod}">Lesson</a></li>`).join('')}</ul>`:''}<div class="row"><button class="btn" id="again">${o.again?'New set':'Done'}</button>${bad.length?'<button class="btn ghost" id="redo">Retry the missed ones</button>':''}</div>`:'<p>No questions answered in this set.</p><div class="row"><button class="btn" id="again">Back</button></div>';
  el.querySelector('#again').onclick=()=>o.again?o.again():route();
  const rd=el.querySelector('#redo');if(rd)rd.onclick=()=>Quiz(el,bad.map(q=>({...q,opts:order(q.opts)})),o);
 };
 const key=e=>{if(!el.isConnected)return document.removeEventListener('keydown',key);if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.metaKey||e.ctrlKey||e.altKey||document.querySelector('aside.tool:not([hidden])'))return;const n='1234'.indexOf(e.key);if(n>=0&&!show&&items[i]?.opts[n]){sel=n;draw()}else if(e.key==='Enter'&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='A')go()};
 document.addEventListener('keydown',key);
 if(!items.length){el.innerHTML='<p class="empty">No questions match these choices. Widen the filter and try again.</p>';return}
 draw();
}

/* Simulations. ans is keyed by part number */
const num=v=>{const s=String(v??'').trim();if(!s)return NaN;const neg=/^\(.*\)$/.test(s)||/^-/.test(s);const x=parseFloat(s.replace(/[^\d.]/g,''));return neg?-x:x};
const cite=s=>String(s||'').toUpperCase().replace(/SECTION|SEC\.?|§|FASB|CODIFICATION/g,'').replace(/[^A-Z0-9]/g,'');
function gradePart(p,a){
 if(p.t==='n')return Math.abs(num(a)-p.a)<=p.tol?1:0;
 if(p.t==='s')return a!==''&&a!=null&&+a===p.a?1:0;
 if(p.t==='r')return cite(a)===cite(p.a)?1:0;
 const rows=(a||[]).filter(r=>r&&(r[0]||r[1]||r[2])),used=new Set();let hit=0;
 for(const[ac,sd,x]of p.lines){const k=rows.findIndex((r,i)=>!used.has(i)&&r[0]===ac&&Math.abs(num(sd==='d'?r[1]:r[2])-x)<=3&&!(num(sd==='d'?r[2]:r[1])>0));if(k>=0){used.add(k);hit++}}
 return Math.max(0,hit-(rows.length-used.size))/p.lines.length;
}
const simScore=(t,ans)=>t.parts.reduce((s,p,i)=>s+gradePart(p,ans[i]),0)/t.parts.length;
const money=x=>x.toLocaleString('en-US',{maximumFractionDigits:2});
const partAnswer=p=>p.t==='n'?money(p.a):p.t==='s'?p.o[p.a]:p.t==='r'?p.a:p.lines.map(([a,s,x])=>`${s==='d'?'Dr':'Cr'} ${a} ${money(x)}`).join('; ');
function Sim(el,t,ans,o={}){
 let tab=0;
 const part=(p,i)=>{
  const g=o.show?gradePart(p,ans[i]):null,id=`${t.id}-p${i}`,dis=o.show?'disabled':'';let f;
  if(p.t==='n')f=`<input id="${id}" data-p="${i}" inputmode="text" autocomplete="off" value="${esc(ans[i]??'')}" ${dis} placeholder="Amount">`;
  else if(p.t==='r')f=`<input id="${id}" data-p="${i}" autocomplete="off" value="${esc(ans[i]??'')}" ${dis} placeholder="${esc(p.hint)}">`;
  else if(p.t==='s')f=`<select id="${id}" data-p="${i}" ${dis}><option value="">Choose</option>${p.o.map((x,k)=>`<option value="${k}" ${String(ans[i])===String(k)?'selected':''}>${esc(x)}</option>`).join('')}</select>`;
  else f=`<div class="je"><span>Account</span><span>Debit</span><span>Credit</span>${Array.from({length:p.lines.length+1},(_,r)=>{const v=ans[i]?.[r]||['','',''];return`<select aria-label="Account, line ${r+1}" data-p="${i}" data-r="${r}" data-c="0" ${dis}><option value=""></option>${p.accts.map(a=>`<option ${v[0]===a?'selected':''}>${esc(a)}</option>`).join('')}</select><input aria-label="Debit, line ${r+1}" data-p="${i}" data-r="${r}" data-c="1" value="${esc(v[1])}" ${dis}><input aria-label="Credit, line ${r+1}" data-p="${i}" data-r="${r}" data-c="2" value="${esc(v[2])}" ${dis}>`}).join('')}</div>`;
  return`<div class="part${o.show?(g===1?' good':' bad'):''}"><label ${p.t==='j'?'':`for="${id}"`}>${inline(p.q)}</label>${f}${o.show?`<p class="ans"><b>${g===1?'Correct.':g>0?'Partly right.':'Not right.'}</b> ${g===1?'':`Answer: ${esc(partAnswer(p))}. `}${inline(p.why)}</p>`:''}</div>`;
 };
 el.innerHTML=`<div class="sim"><section class="exh"><div class="tabs scroll" role="tablist">${t.ex.map((e,i)=>`<button role="tab" data-t="${i}">${esc(e[0])}</button>`).join('')}</div><div class="exb"></div></section><section class="work"><p>${inline(t.task)}</p>${t.parts.map(part).join('')}<div class="simfoot"></div></section></div>`;
 const show=()=>{el.querySelectorAll('.exh [data-t]').forEach(b=>b.setAttribute('aria-selected',+b.dataset.t===tab));el.querySelector('.exb').innerHTML=exhibit(t.ex[tab][1])};
 el.querySelectorAll('.exh [data-t]').forEach(b=>b.onclick=()=>{tab=+b.dataset.t;show()});show();
 el.querySelectorAll('[data-p]').forEach(f=>f.oninput=()=>{const p=+f.dataset.p;if(f.dataset.r){ans[p]=ans[p]||[];ans[p][f.dataset.r]=ans[p][f.dataset.r]||['','',''];for(let k=0;k<f.dataset.r;k++)ans[p][k]=ans[p][k]||['','',''];ans[p][f.dataset.r][f.dataset.c]=f.value}else ans[p]=f.value;o.save?.(ans)});
 return el.querySelector('.simfoot');
}
function SimPage(el,t){
 const k='tt-sim-'+t.id,ans=local.get(k)||{};
 const head=x=>`<p class="crumb"><a href="#sims">Simulations</a> / ${t.sec}</p><h1>${esc(t.title)}</h1><p class="meta">${esc(t.kind)}. Aim for 15 to 20 minutes. ${S.sim[t.id]?`Best score ${Math.round(100*S.sim[t.id][0])}%.`:''} ${x||''}</p>`;
 const draw=show=>{
  el.innerHTML=head()+'<div id="simbox"></div>';
  const foot=Sim(el.querySelector('#simbox'),t,ans,{show,save:a=>local.set(k,a)});
  if(show){const s=simScore(t,ans);foot.innerHTML=`<p class="big"><mark>${Math.round(100*s)}%</mark></p><div class="row"><button class="btn" id="sre">Start over</button><a class="btn ghost" href="#m-${t.mod}">Review the lesson</a><button class="btn ghost" id="sask">Ask the tutor</button></div>`;
   foot.querySelector('#sre').onclick=()=>{local.del(k);SimPage(el,t);scrollTo(0,0)};
   foot.querySelector('#sask').onclick=()=>Tutor.open(`CPA simulation: ${t.title}\n${t.task}\nExhibits: ${t.ex.map(e=>e.join(': ')).join('\n')}\nParts: ${t.parts.map((p,i)=>`${p.q} Correct: ${partAnswer(p)}. I gave: ${JSON.stringify(ans[i]??'blank')}`).join('\n')}`,'Walk me through the parts I missed.')}
  else{foot.innerHTML='<div class="row"><button class="btn" id="sgo">Submit simulation</button></div>';foot.querySelector('#sgo').onclick=()=>{const s=simScore(t,ans);put('sim',t.id,[Math.max(s,S.sim[t.id]?.[0]||0)]);bump(s>=.75);Joy.finish(s);draw(true);scrollTo(0,0)}}
 };draw(false);
}

/* Timed exam. State is plain JSON in this browser, so a reload does not lose it */
const EX='tt-exam';
function newExam(sec,size){
 const c=COURSE.sections[sec],mods=COURSE.of(sec),n=size==='half'?Math.round(c.mcq/2):16,ts=size==='half'?3:1,qs=[];
 const areas=COURSE.areas[sec],tw=areas.reduce((a,x)=>a+x.mid,0);
 for(const a of areas)qs.push(...pick(mods.filter(m=>m.area===a.n).flatMap(m=>m.qs),Math.round(n*a.mid/tw)));
 const rest=shuffle(mods.flatMap(m=>m.qs).filter(q=>!qs.includes(q)));while(qs.length<n&&rest.length)qs.push(rest.pop());
 const items=shuffle(qs).slice(0,n).map(makeQ),dr=shuffle(COURSE.drills.filter(d=>d.mod.startsWith(sec.toLowerCase())));
 for(let i=0;items.length<n&&dr.length;i++)items.push(makeDrill(dr[i%dr.length]));
 const sims=pick(COURSE.tbs.filter(t=>t.sec===sec),ts).map(t=>t.id),h=Math.ceil(n/2);
 const lets=size==='half'?[{q:items.slice(0,h)},{q:items.slice(h)},{s:sims.slice(0,1)},{s:sims.slice(1)}]:[{q:items},{s:sims}];
 return{sec,size,lets,at:0,pos:0,ans:{},flag:{},sim:{},end:now()+(size==='half'?120:50)*6e4,start:now(),stage:'work'};
}
function Exam(el){
 let x=local.get(EX);if(!x)return ExamStart(el);
 const save=()=>local.set(EX,x);let tick;
 const left=()=>Math.max(0,(x.stage==='break'?x.paused:x.end)-(x.stage==='break'?0:now()));
 const clock=()=>{const s=Math.ceil(left()/1000);return`${Math.floor(s/3600)}:${pad(Math.floor(s/60)%60)}:${pad(s%60)}`};
 const start=()=>{clearInterval(tick);tick=setInterval(()=>{const c=el.querySelector('#clock');if(!el.isConnected||!c)return clearInterval(tick);c.textContent=clock();if(x.stage!=='break'&&!left()){clearInterval(tick);finish()}},1000)};
 const head=()=>`<div class="exbar"><b>${x.sec} practice exam</b><span>Testlet ${x.at+1} of ${x.lets.length}</span><span class="grow"></span><span id="clock" role="timer">${clock()}</span></div>`;
 const next=()=>{if(x.at+1>=x.lets.length)return finish();x.stage='between';save();draw()};
 const confirmEnd=msg=>{const d=el.querySelector('#sure');d.innerHTML=`<p>${msg}</p><div class="row"><button class="btn" id="yes">Submit testlet</button><button class="btn ghost" id="no">Keep working</button></div>`;d.hidden=false;d.querySelector('#yes').onclick=next;d.querySelector('#no').onclick=()=>d.hidden=true;d.querySelector('#yes').focus()};
 const draw=()=>{
  const L=x.lets[x.at];
  if(x.stage==='between'){
   const brk=x.size==='half'&&x.at===2&&!x.took;
   el.innerHTML=head()+`<div class="panel"><h2>Testlet ${x.at+1} submitted</h2><p>You cannot go back to it, just like the real exam. ${brk?'The clock stops here for up to 15 minutes if you take the break. This is the only pause that does so.':'The clock is still running.'}</p><div class="row"><button class="btn" id="go">Start testlet ${x.at+2}</button>${brk?'<button class="btn ghost" id="brk">Take the break</button>':''}</div></div>`;
   el.querySelector('#go').onclick=()=>{x.at++;x.pos=0;x.stage='work';save();draw()};
   const b=el.querySelector('#brk');if(b)b.onclick=()=>{x.took=1;x.paused=left();x.brk=now()+9e5;x.stage='break';save();draw()};
   return start();
  }
  if(x.stage==='break'){el.innerHTML=head()+`<div class="panel"><h2>Break</h2><p>Your exam clock is stopped. Come back by ${new Date(x.brk).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})}. Time past that is taken off your exam.</p><button class="btn" id="go">Back to the exam</button></div>`;
   el.querySelector('#go').onclick=()=>{x.end=now()+x.paused-Math.max(0,now()-x.brk);x.at++;x.pos=0;x.stage='work';save();draw()};return start()}
  if(L.q){
   const q=L.q[x.pos],k=`${x.at}.${x.pos}`,sel=x.ans[k]??null;
   el.innerHTML=head()+`<div class="nav-q">${L.q.map((_,i)=>`<button data-n="${i}" class="${i===x.pos?'cur':''}${x.ans[`${x.at}.${i}`]!=null?' did':''}${x.flag[`${x.at}.${i}`]?' flg':''}" aria-label="Question ${i+1}${x.flag[`${x.at}.${i}`]?', flagged':''}">${i+1}</button>`).join('')}</div><p class="stem">${inline(q.q)}</p>${optHTML(q,sel,false,[]).replace(/<button class="strike".*?<\/button>/g,'')}<div class="row"><button class="btn ghost" id="prev" ${x.pos?'':'disabled'}>Previous</button><button class="btn" id="nxt" ${x.pos+1<L.q.length?'':'disabled'}>Next</button><button class="btn ghost" id="flg" aria-pressed="${!!x.flag[k]}">${x.flag[k]?'Remove flag':'Flag'}</button><span class="grow"></span><button class="btn ghost" id="sub">Submit testlet</button></div><div id="sure" class="panel" hidden></div>`;
   const on=(i,f)=>el.querySelector(i).onclick=f;
   el.querySelectorAll('.pick').forEach(b=>b.onclick=()=>{x.ans[k]=+b.dataset.i;save();draw()});
   el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{x.pos=+b.dataset.n;save();draw()});
   on('#prev',()=>{x.pos--;save();draw()});on('#nxt',()=>{x.pos++;save();draw()});on('#flg',()=>{x.flag[k]=!x.flag[k];save();draw()});
   on('#sub',()=>{const e=L.q.filter((_,i)=>x.ans[`${x.at}.${i}`]==null).length;confirmEnd(e?`${e} question${e>1?'s are':' is'} blank. There is no penalty for guessing, so answer everything.`:'All questions are answered. You cannot return to this testlet.')});
  }else{
   const id=L.s[x.pos],t=COURSE.tbs.find(t=>t.id===id);x.sim[id]=x.sim[id]||{};
   el.innerHTML=head()+(L.s.length>1?`<div class="nav-q">${L.s.map((_,i)=>`<button data-n="${i}" class="wide${i===x.pos?' cur':''}">Simulation ${i+1}</button>`).join('')}</div>`:'')+`<h2>${esc(t.title)}</h2><div id="sb"></div><div class="row"><button class="btn" id="sub">Submit testlet</button></div><div id="sure" class="panel" hidden></div>`;
   Sim(el.querySelector('#sb'),t,x.sim[id],{save});
   el.querySelectorAll('.nav-q [data-n]').forEach(b=>b.onclick=()=>{x.pos=+b.dataset.n;save();draw()});
   el.querySelector('#sub').onclick=()=>confirmEnd('You cannot return to this testlet after you submit it.');
  }
  start();
 };
 const finish=()=>{
  clearInterval(tick);let r=0,n=0;const area={},miss=[];
  x.lets.forEach((L,a)=>L.q?.forEach((q,i)=>{const s=x.ans[`${a}.${i}`],ok=s!=null&&q.opts[s].ok;n++;r+=ok?1:0;if(s!=null)record(q.id,ok);const m=COURSE.mod(q.mod),k=m.area;area[k]=area[k]||[0,0];area[k][0]+=ok?1:0;area[k][1]++;if(!ok)miss.push({q,s})}));
  const sims=x.lets.flatMap(L=>L.s||[]).map(id=>{const t=COURSE.tbs.find(t=>t.id===id),s=simScore(t,x.sim[id]||{});if(s>(S.sim[id]?.[0]||0))put('sim',id,[s]);return{t,s,a:x.sim[id]||{}}}),sa=sims.reduce((a,b)=>a+b.s,0)/sims.length,w=COURSE.sections[x.sec].w/100,score=Math.round(100*(w*r/n+(1-w)*sa));
  put('exams',String(x.start),[{sec:x.sec,size:x.size,score,mcq:Math.round(100*r/n),tbs:Math.round(100*sa)}]);local.del(EX);Joy.finish(score>=75?1:0);
  el.innerHTML=`<h1>${x.sec} practice exam result</h1><p class="big"><mark>${score}%</mark></p><p>Weighted percentage correct: multiple choice ${Math.round(100*r/n)}% (${r} of ${n}), simulations ${Math.round(100*sa)}%. The real exam reports a scaled score from 0 to 99, with 75 to pass. A percentage here is not the same thing, so use it to compare your own attempts.</p><h2>By content area</h2><div class="bars">${COURSE.areas[x.sec].filter(a=>area[a.n]).map(a=>barRow(a.t,100*area[a.n][0]/area[a.n][1],`${area[a.n][0]} of ${area[a.n][1]}`)).join('')}</div><h2>Simulations</h2>${sims.map((s,i)=>`<details><summary>${esc(s.t.title)}: ${Math.round(100*s.s)}%</summary><div id="rs${i}"></div></details>`).join('')}<h2>Questions to review</h2>${miss.map(({q,s})=>`<details><summary>${inline(q.q)}</summary>${s==null?'<p>You left this blank.</p>':''}${optHTML(q,s,true)}<p>${inline(q.why)} <a href="#m-${q.mod}">Lesson</a></p></details>`).join('')||'<p>None missed.</p>'}<div class="row"><a class="btn" href="#practice">Practice weak areas</a><button class="btn ghost" id="new">New exam</button></div>`;
  sims.forEach((s,i)=>Sim(el.querySelector('#rs'+i),s.t,s.a,{show:true}));
  el.querySelector('#new').onclick=()=>ExamStart(el);scrollTo(0,0);
 };
 if(x.stage!=='break'&&!left())return finish();
 draw();
}
function ExamStart(el){
 const past=Object.values(S.exams).sort((a,b)=>b.at(-1)-a.at(-1)),cur=getset('plan',{}).sec||'FAR';
 el.innerHTML=`<h1>Practice exams</h1><p class="lead">Timed, with testlets you cannot reopen, a question navigator and one break that stops the clock. No answers until the end.</p><form class="panel form" id="xf"><label>Section<select id="xsec">${COURSE.order.map(s=>`<option ${s===cur?'selected':''}>${s}</option>`).join('')}</select></label><label>Length<select id="xsize"><option value="half">Half exam, 2 hours</option><option value="mini">Mini exam, 50 minutes</option></select></label><button class="btn">Start the clock</button><p class="hint" id="xd"></p></form><h2>Your results</h2>${past.length?`<div class="scroll"><table><thead><tr><th>Date</th><th>Section</th><th>Length</th><th class="num">MCQ</th><th class="num">TBS</th><th class="num">Weighted</th></tr></thead><tbody>${past.map(e=>`<tr><td>${new Date(e.at(-1)).toLocaleDateString()}</td><td>${esc(e[0].sec)}</td><td>${e[0].size==='half'?'Half':'Mini'}</td><td class="num">${+e[0].mcq}%</td><td class="num">${+e[0].tbs}%</td><td class="num"><b>${+e[0].score}%</b></td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">No practice exams yet. Take a mini exam early to find weak areas, and half exams in your last two weeks.</p>'}`;
 const d=()=>{const c=COURSE.sections[el.querySelector('#xsec').value],h=el.querySelector('#xsize').value==='half';el.querySelector('#xd').textContent=h?`${Math.round(c.mcq/2)} questions and 3 simulations. The real exam has ${c.mcq} and ${c.tbs} in 4 hours.`:'16 questions and 1 simulation.'};
 el.querySelector('#xsec').onchange=d;el.querySelector('#xsize').onchange=d;d();
 el.querySelector('#xf').onsubmit=e=>{e.preventDefault();local.set(EX,newExam(el.querySelector('#xsec').value,el.querySelector('#xsize').value));Exam(el);scrollTo(0,0)};
}
