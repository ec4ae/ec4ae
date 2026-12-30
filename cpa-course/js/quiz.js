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
  el.innerHTML=`<div class="qhead"><span>Question ${i+1} of ${items.length}</span><span class="grow"></span>${q.drill?`<span>Drill: ${esc(q.drill)}</span>`:`<button class="btn small ghost" id="qflag" aria-pressed="${flagged(q.id)}">${flagged(q.id)?'Flagged':'Flag'}</button>`}<button class="btn small ghost" id="qend">End set</button></div><div class="bar"><i style="width:${100*i/items.length}%"></i></div><p class="stem">${inline(q.q)}</p>${optHTML(q,sel,show,cut)}${show?`<div class="why ${q.opts[sel].ok?'good':'bad'}" role="status">${Art.goat(q.opts[sel].ok?'happy':'sad')}<div><b>${cheer}</b><p>${inline(q.why)}</p>${q.opts.some(x=>x.n)?`<h3>Why the others are wrong</h3><ul class="wrongs">${q.opts.map((x,k)=>x.ok||!x.n?'':`<li><b>${'ABCD'[k]}.</b> ${inline(x.n)}</li>`).join('')}</ul>`:''}<p class="links"><a href="#m-${m.id}">Review: ${esc(m.title)}</a><button class="link" id="qask">Ask the tutor</button>${q.drill?'':'<button class="link" id="qtalk">Discuss with the group</button>'}</p></div></div>`:''}<div class="row"><button class="btn" id="qgo" ${sel===null?'disabled':''}>${show?(i+1<items.length?'Next question':'See results'):'Check answer'}</button><span class="hint">Keys: 1 to 4 to choose, Enter to go on</span></div>`;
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
function simPart(t,p,i,ans,show){
 const g=show?gradePart(p,ans[i]):null,id=`${t.id}-p${i}`,dis=show?'disabled':'';let f;
 if(p.t==='n')f=`<input id="${id}" data-p="${i}" inputmode="text" autocomplete="off" value="${esc(ans[i]??'')}" ${dis} placeholder="Amount">`;
 else if(p.t==='r')f=`<input id="${id}" data-p="${i}" autocomplete="off" value="${esc(ans[i]??'')}" ${dis} placeholder="${esc(p.hint)}">`;
 else if(p.t==='s')f=`<select id="${id}" data-p="${i}" ${dis}><option value="">Choose</option>${p.o.map((x,k)=>`<option value="${k}" ${String(ans[i])===String(k)?'selected':''}>${esc(x)}</option>`).join('')}</select>`;
 else f=`<div class="je"><span>Account</span><span>Debit</span><span>Credit</span>${Array.from({length:p.lines.length+1},(_,r)=>{const v=ans[i]?.[r]||['','',''];return`<select aria-label="Account, line ${r+1}" data-p="${i}" data-r="${r}" data-c="0" ${dis}><option value=""></option>${p.accts.map(a=>`<option ${v[0]===a?'selected':''}>${esc(a)}</option>`).join('')}</select><input aria-label="Debit, line ${r+1}" data-p="${i}" data-r="${r}" data-c="1" value="${esc(v[1])}" ${dis}><input aria-label="Credit, line ${r+1}" data-p="${i}" data-r="${r}" data-c="2" value="${esc(v[2])}" ${dis}>`}).join('')}</div>`;
 return`<div class="part${show?(g===1?' good':' bad'):''}"><label ${p.t==='j'?'':`for="${id}"`}>${inline(p.q)}</label>${f}${show?`<p class="ans"><b>${g===1?'Correct.':g>0?'Partly right.':'Not right.'}</b> ${g===1?'':`Answer: ${esc(partAnswer(p))}. `}${inline(p.why)}</p>`:''}</div>`;
}
function wireParts(el,ans,save){
 el.querySelectorAll('[data-p]').forEach(f=>f.oninput=()=>{const p=+f.dataset.p;if(f.dataset.r){ans[p]=ans[p]||[];ans[p][f.dataset.r]=ans[p][f.dataset.r]||['','',''];for(let k=0;k<f.dataset.r;k++)ans[p][k]=ans[p][k]||['','',''];ans[p][f.dataset.r][f.dataset.c]=f.value}else ans[p]=f.value;save?.(ans)});
}
const partDone=(p,a)=>p.t==='j'?(a||[]).some(r=>r&&(r[0]||r[1]||r[2])):a!=null&&String(a).trim()!=='';
/* A marked simulation, with exhibits beside the answers */
function SimReview(el,t,ans){
 let tab=0;
 el.innerHTML=`<div class="sim"><section class="exh"><div class="tabs scroll" role="tablist">${t.ex.map((e,i)=>`<button role="tab" data-t="${i}">${esc(e[0])}</button>`).join('')}</div><div class="exb"></div></section><section class="work"><p>${inline(t.task)}</p>${t.parts.map((p,i)=>simPart(t,p,i,ans,true)).join('')}</section></div>`;
 const show=()=>{el.querySelectorAll('.exh [data-t]').forEach(b=>b.setAttribute('aria-selected',+b.dataset.t===tab));el.querySelector('.exb').innerHTML=exhibit(t.ex[tab][1])};
 el.querySelectorAll('.exh [data-t]').forEach(b=>b.onclick=()=>{tab=+b.dataset.t;show()});show();
}
