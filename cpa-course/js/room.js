/* The practice test room: a plain full-screen layout with the tools a computer-based CPA exam gives you.
   Used for single simulations and for timed exams. It is our own design, not a copy of the AICPA software. */
const Room={el:null,off:null,
 open(){this.close();const e=this.el=document.createElement('div');e.id='room';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','Practice test room');document.body.append(e);document.body.classList.add('inroom');return e},
 close(){if(!this.el)return;this.off?.();this.off=null;this.el.remove();this.el=null;document.body.classList.remove('inroom');document.querySelectorAll('aside.tool').forEach(a=>a.hidden=true);if(CSS.highlights)CSS.highlights.delete('mark')}
};
const hms=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return`${Math.floor(s/3600)}:${pad(Math.floor(s/60)%60)}:${pad(s%60)}`};
const HELP=`<h2>Help</h2><dl><dt>Number bar</dt><dd>Jump to any item in this testlet. A filled number is answered. A flag marks one to come back to.</dd><dt>Cross out</dt><dd>The X beside a choice greys it out. It does not change your answer.</dd><dt>Highlight</dt><dd>Select words in a question or exhibit, then press Highlight. Clear removes the marks on the current item.</dd><dt>Exhibits</dt><dd>Open as many as you like. Drag a window by its title bar and resize it from its corner. On a phone, one opens at a time.</dd><dt>Literature</dt><dd>Search a short index of standards and code sections for research parts. The real exam has the full text.</dd><dt>Submit testlet</dt><dd>Final. As in the real exam, you cannot go back to a testlet you submitted.</dd><dt>Keys</dt><dd>1 to 4 choose an answer. Left and right arrows move between items.</dd></dl>`;
/* One testlet on screen. c: {name,label,items,st,save,clock,clockName,submit,submitText,leave,leaveText} */
function Testlet(c){
 const el=Room.open(),st=c.st,wide=()=>matchMedia('(min-width:901px)').matches,wins=new Map();let z=1,hide=false;
 st.ans=st.ans||{};st.flag=st.flag||{};st.sim=st.sim||{};st.hl=st.hl||{};st.cut=st.cut||{};
 const key=i=>c.items[i].key,done=i=>{const x=c.items[i];return x.q?st.ans[x.key]!=null:x.s.parts.every((p,k)=>partDone(p,st.sim[x.key]?.[k]))};
 el.innerHTML=`<header class="rh"><b>${c.name}</b><span>${c.label}</span><span class="grow"></span><button id="rclock" title="Show or hide the time"><small>${c.clockName}</small> <b role="timer"></b></button></header>
 <div class="rt" role="toolbar" aria-label="Tools"><button data-tl="calc">Calculator</button><button data-tl="sheet">Spreadsheet</button><button id="rlit">Literature</button>${CSS.highlights&&globalThis.Highlight?'<button id="rhl">Highlight</button><button id="rclr">Clear</button>':''}<button id="rhelp">Help</button><span class="grow"></span><button id="rleave">${c.leaveText}</button><button id="rsub" class="go">${c.submitText}</button></div>
 <div class="rbody"><div class="rmain" tabindex="-1"></div><div class="rwins"></div></div>
 <footer class="rf"><button id="rprev">Previous</button><div class="rnums">${c.items.map((_,i)=>`<button data-n="${i}">${i+1}</button>`).join('')}</div><button id="rflag"></button><button id="rnext">Next</button></footer><div class="rask" hidden></div>`;
 const q=s=>el.querySelector(s),mainEl=q('.rmain'),layer=q('.rwins'),ask=q('.rask');
 const on=(s,f)=>{const b=q(s);if(b)b.onclick=f};
 /* highlights are kept as character positions, so they survive a redraw */
 const paintHL=()=>{if(!CSS.highlights||!globalThis.Highlight)return;const rs=[];el.querySelectorAll('[data-hl]').forEach(b=>{for(const[a,z]of st.hl[b.dataset.hl]||[]){const r=document.createRange(),w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT);let n,at=0,ok=0;while(n=w.nextNode()){const L=n.length;if(!ok&&a<at+L){r.setStart(n,a-at);ok=1}if(ok&&z<=at+L){r.setEnd(n,z-at);ok=2;break}at+=L}if(ok===2)rs.push(r)}});CSS.highlights.set('mark',new Highlight(...rs))};
 const addHL=()=>{const s=getSelection();if(!s.rangeCount||s.isCollapsed)return tell('Select some words first, then press Highlight.');const r=s.getRangeAt(0),b=(r.commonAncestorContainer.nodeType===1?r.commonAncestorContainer:r.commonAncestorContainer.parentElement).closest('[data-hl]');if(!b||!el.contains(b))return tell('Select words inside one question or exhibit.');const p=document.createRange();p.setStart(b,0);p.setEnd(r.startContainer,r.startOffset);const a=p.toString().length;(st.hl[b.dataset.hl]=st.hl[b.dataset.hl]||[]).push([a,a+r.toString().length]);s.removeAllRanges();c.save();paintHL()};
 const modal=(h,btns)=>{ask.innerHTML=`<div>${h}<p class="rbtn">${btns.map((b,i)=>`<button data-b="${i}"${i?'':' class="go"'}>${b[0]}</button>`).join('')}</p></div>`;ask.hidden=false;ask.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{ask.hidden=true;btns[b.dataset.b][1]?.()});ask.querySelector('[data-b]').focus()};
 const tell=t=>modal(`<p>${t}</p>`,[['OK']]);
 /* windows */
 const win=(id,title,html,after)=>{
  let w=wins.get(id);if(w){w.style.zIndex=++z;return w}
  if(!wide()){wins.forEach(x=>x.remove());wins.clear()}
  w=document.createElement('section');w.className='win';w.setAttribute('aria-label',title);w.innerHTML=`<header><b>${esc(title)}</b><button aria-label="Close ${esc(title)}">&times;</button></header><div class="winb">${html}</div>`;
  const n=wins.size,W=layer.clientWidth,H=layer.clientHeight;w.style.cssText=wide()?`left:${W*.5+(n%4)*W*.012}px;top:${10+(n%5)*42}px;width:${W*.455}px;height:${H*(n?.55:.92)}px;z-index:${++z}`:`z-index:${++z}`;
  layer.append(w);wins.set(id,w);w.onpointerdown=()=>w.style.zIndex=++z;
  const hd=w.querySelector('header');hd.onpointerdown=e=>{if(e.target.tagName==='BUTTON'||!wide())return;const x=e.clientX-w.offsetLeft,y=e.clientY-w.offsetTop;hd.setPointerCapture(e.pointerId);hd.onpointermove=m=>{w.style.left=Math.max(0,Math.min(layer.clientWidth-80,m.clientX-x))+'px';w.style.top=Math.max(0,Math.min(layer.clientHeight-40,m.clientY-y))+'px'};hd.onpointerup=hd.onpointercancel=()=>hd.onpointermove=null};
  hd.querySelector('button').onclick=()=>{w.remove();wins.delete(id);tabs()};after?.(w);tabs();return w};
 const tabs=()=>el.querySelectorAll('[data-e]').forEach(b=>b.setAttribute('aria-pressed',wins.has('e'+b.dataset.e)));
 const clearWins=()=>{wins.forEach(w=>w.remove());wins.clear()};
 const lit=()=>win('lit','Literature search',`<label>Search by topic, number or word<input id="lq" type="search" autocomplete="off" placeholder="Try: ${esc(LITEX[c.sec]||'lease')}"></label><div id="lr"></div>`,w=>{
  const i=w.querySelector('#lq'),o=w.querySelector('#lr'),L=LIT.filter(x=>x[0].includes(c.sec));
  const run=()=>{const ws=i.value.toLowerCase().split(/\s+/).filter(Boolean);const r=ws.length?L.map(x=>{const t=(x[1]+' '+x[2]+' '+x[3]).toLowerCase(),n=ws.filter(y=>t.includes(y)).length;return[n+(ws.every(y=>x[2].toLowerCase().includes(y))?1:0),x]}).filter(y=>y[0]).sort((a,b)=>b[0]-a[0]).slice(0,25).map(y=>y[1]):L;o.innerHTML=r.length?r.map(x=>`<details><summary><b>${esc(x[1])}</b> ${esc(x[2])}</summary><p>${esc(x[3])}</p></details>`).join(''):'<p>No match. Try a broader word.</p>'};i.oninput=run;run();if(wide())i.focus()});
 const draw=()=>{
  const x=c.items[st.pos],k=x.key;clearWins();
  if(x.q){
   const sel=st.ans[k],cut=st.cut[k]||[];
   mainEl.className='rmain one';mainEl.innerHTML=`<p class="rno">Question ${st.pos+1} of ${c.items.length}</p><div data-hl="${esc(k)}"><p class="rstem">${inline(x.q.q)}</p></div><div role="radiogroup" aria-label="Answer choices">${x.q.opts.map((o,i)=>`<div class="ro${cut.includes(i)?' cut':''}"><button class="pick" role="radio" aria-checked="${sel===i}" data-i="${i}"><i></i><span>${inline(o.t)}</span></button><button class="rx" data-x="${i}" aria-label="Cross out choice ${i+1}" title="Cross out">&times;</button></div>`).join('')}</div>`;
   mainEl.querySelectorAll('.pick').forEach(b=>b.onclick=()=>{st.ans[k]=+b.dataset.i;c.save();draw()});
   mainEl.querySelectorAll('.rx').forEach(b=>b.onclick=()=>{const i=+b.dataset.x;st.cut[k]=cut.includes(i)?cut.filter(y=>y!==i):[...cut,i];c.save();draw()});
  }else{
   const t=x.s,a=st.sim[k]=st.sim[k]||{};
   mainEl.className='rmain two';mainEl.innerHTML=`<div class="rwork"><p class="rno">Simulation ${st.pos+1} of ${c.items.length}: ${esc(t.kind)}</p><h1>${esc(t.title)}</h1><div data-hl="${esc(k)}"><p>${inline(t.task)}</p></div><div class="rex"><span>Exhibits</span>${t.ex.map((e,i)=>`<button data-e="${i}" aria-pressed="false">${esc(e[0])}</button>`).join('')}</div>${t.parts.map((p,i)=>simPart(t,p,i,a,false)).join('')}</div>`;
   wireParts(mainEl,a,()=>{c.save();nums()});
   const openEx=i=>win('e'+i,t.ex[i][0],`<div data-hl="${esc(k)}-e${i}">${exhibit(t.ex[i][1])}</div>`,paintHL);
   mainEl.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const w=wins.get('e'+b.dataset.e);if(w){w.remove();wins.delete('e'+b.dataset.e);tabs()}else{openEx(+b.dataset.e);paintHL()}});
   if(wide())openEx(0);
  }
  mainEl.scrollTop=0;nums();paintHL();
 };
 const nums=()=>{el.querySelectorAll('[data-n]').forEach(b=>{const i=+b.dataset.n,f=!!st.flag[key(i)],d=done(i);b.className=(i===st.pos?'cur ':'')+(d?'did ':'')+(f?'flg':'');b.setAttribute('aria-label',`Item ${i+1}, ${d?'answered':'not finished'}${f?', flagged':''}`);if(i===st.pos)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});const cur=el.querySelector(`[data-n="${st.pos}"]`),n=q('.rnums');n.scrollLeft=cur.offsetLeft-n.offsetLeft-n.clientWidth/2;q('#rprev').disabled=!st.pos;q('#rnext').disabled=st.pos+1>=c.items.length;const f=!!st.flag[key(st.pos)];q('#rflag').textContent=f?'Unflag':'Flag';q('#rflag').setAttribute('aria-pressed',f)};
 const go=i=>{if(i<0||i>=c.items.length)return;st.pos=i;c.save();draw()};
 on('#rprev',()=>go(st.pos-1));on('#rnext',()=>go(st.pos+1));on('#rflag',()=>{const k=key(st.pos);st.flag[k]=!st.flag[k];c.save();nums()});
 el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>go(+b.dataset.n));el.querySelectorAll('[data-tl]').forEach(b=>b.onclick=()=>Tools.open(b.dataset.tl));
 on('#rlit',lit);on('#rhl',addHL);on('#rclr',()=>{const k=key(st.pos);for(const h of Object.keys(st.hl))if(h===k||h.startsWith(k+'-e'))delete st.hl[h];c.save();paintHL()});q('#rhl')?.addEventListener('pointerdown',e=>e.preventDefault());
 on('#rhelp',()=>modal(HELP,[['Close']]));on('#rleave',()=>c.leave(modal));on('#rclock',()=>{hide=!hide;tick()});
 on('#rsub',()=>{const e=c.items.filter((_,i)=>!done(i)).length,f=c.items.filter((_,i)=>st.flag[key(i)]).length;modal(`<h2>${c.submitText}?</h2><p>${e?`${e} ${e===1?'item is':'items are'} not finished. There is no penalty for guessing, so answer everything.`:'Every item is answered.'}${f?` ${f} ${f===1?'is':'are'} still flagged.`:''}</p><p>${c.final}</p>`,[[c.submitText,()=>c.submit()],['Keep working']])});
 const kd=e=>{if(e.key==='Escape'&&!ask.hidden){ask.hidden=true;return}if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.metaKey||e.ctrlKey||e.altKey||!ask.hidden||document.querySelector('aside.tool:not([hidden])'))return;const n='1234'.indexOf(e.key),x=c.items[st.pos];if(n>=0&&x.q?.opts[n]){st.ans[x.key]=n;c.save();draw()}else if(e.key==='ArrowLeft')go(st.pos-1);else if(e.key==='ArrowRight')go(st.pos+1)};
 const tick=()=>{const v=c.clock();q('#rclock b').textContent=hide?'hidden':hms(v);q('.rh').classList.toggle('low',!!c.countdown&&v<3e5);if(c.countdown&&v<=0){Room.close();c.timeup()}};
 const iv=setInterval(tick,1000);document.addEventListener('keydown',kd);Room.off=()=>{clearInterval(iv);document.removeEventListener('keydown',kd)};
 draw();tick();mainEl.focus();
}
/* A plain message screen inside the room, for the welcome, between testlets and the break */
function RoomNote(h,btns,clock){
 const el=Room.open();el.innerHTML=`<header class="rh"><b>${h.name}</b><span>${h.label||''}</span><span class="grow"></span>${clock?`<span id="rclock"><small>${clock[0]}</small> <b role="timer"></b></span>`:''}</header><div class="rnote"><div>${h.html}<p class="rbtn">${btns.map((b,i)=>`<button data-b="${i}"${i?'':' class="go"'}${b[2]?' disabled':''}>${b[0]}</button>`).join('')}</p></div></div>`;
 el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>btns[b.dataset.b][1]());
 if(clock){const t=()=>{const v=clock[1]();el.querySelector('#rclock b').textContent=hms(v);if(v<=0&&clock[2]){Room.close();clock[2]()}},iv=setInterval(t,1000);Room.off=()=>clearInterval(iv);t()}
 el.querySelector('.go')?.focus();return el;
}
/* One simulation */
function SimPage(el,base){
 const k='tt-sim-'+base.id,vk=k+'-v';if(base.gen&&!local.get(vk))local.set(vk,1+Math.floor(Math.random()*1e6));
 const t=base.gen?COURSE.sim(base.id+'~'+local.get(vk)):base,ans=local.get(k)||{},dk=k+'-done',C=COURSE.sections[t.sec];
 const head=`<p class="crumb"><a href="#sims">Simulations</a> / ${t.sec}</p><h1>${esc(t.title)}</h1><p class="meta">${esc(t.kind)}. ${base.gen?'New facts and numbers each time. ':''}${S.sim[base.id]?`Best score ${Math.round(100*S.sim[base.id][0])}%.`:''}</p>`;
 const result=()=>{
  const s=simScore(t,ans),i=COURSE.tbs.filter(x=>x.sec===t.sec),nx=i[(i.indexOf(base)+1)%i.length];el.innerHTML=head+`<div class="result">${Art.ring(100*s,Math.round(100*s)+'%','xl')}<div><h2>${s===1?'Perfect':s>=.75?'Exam ready on this one':s>=.5?'Getting there':'Worth another pass'}</h2><p>Each part below shows the answer and the reason.</p></div></div><div class="row"><button class="btn" id="sre">${base.gen?'Try a new version':'Try it again'}</button><a class="btn ghost" href="#m-${t.mod}">Review the lesson</a><a class="btn ghost" href="#sim-${nx.id}">Next simulation</a><button class="btn ghost" id="sask">Ask the tutor</button></div><div id="simbox"></div>`;
  SimReview(el.querySelector('#simbox'),t,ans);
  el.querySelector('#sre').onclick=()=>{local.del(k);local.del(dk);local.del(k+'-room');if(base.gen)local.del(vk);SimPage(el,base);scrollTo(0,0)};
  el.querySelector('#sask').onclick=()=>Tutor.open(`CPA simulation: ${t.title}\n${t.task}\nExhibits: ${t.ex.map(e=>e.join(': ')).join('\n')}\nParts: ${t.parts.map((p,i)=>`${p.q} Correct: ${partAnswer(p)}. I gave: ${JSON.stringify(ans[i]??'blank')}`).join('\n')}`,'Walk me through the parts I missed.')};
 if(local.get(dk))return result();
 el.innerHTML=head+`<div class="panel"><p>This simulation opens on a full screen laid out like the test center.</p><button class="btn" id="sopen">Open the simulation</button></div>`;
 const st={pos:0,sim:{[t.id]:ans},...local.get(k+'-room')};st.sim={[t.id]:ans};const t0=now()-(st.used||0);
 const save=()=>{local.set(k,ans);local.set(k+'-room',{hl:st.hl,flag:st.flag,used:now()-t0})};
 const open=()=>Testlet({name:`${t.sec} simulation`,sec:t.sec,label:'Aim for about 18 minutes',items:[{s:t,key:t.id}],st,save,clock:()=>now()-t0,clockName:'Time used',submitText:'Submit answers',leaveText:'Save and leave',final:'You will see the answers and the reasons right away.',
  leave:()=>{save();Room.close();location.hash='sims'},
  submit:()=>{const s=simScore(t,ans);local.set(k,ans);local.set(dk,1);local.del(k+'-room');put('sim',base.id,[Math.max(s,S.sim[base.id]?.[0]||0)]);bump(s>=.75);Room.close();Joy.finish(s);result();scrollTo(0,0)}});
 el.querySelector('#sopen').onclick=open;open();
}

/* Timed exam. State is plain JSON in this browser, so a reload does not lose it */
/* testlets 1 and 2 are questions, 3 to 5 are simulations, with the counts of the AICPA blueprints */
const EX='tt-exam',SHAPE={FAR:[2,3,2],AUD:[2,3,2],REG:[2,3,3],BAR:[2,3,2],ISC:[1,3,2],TCP:[2,3,2]},SIZES={full:['Full exam',240],half:['Half exam',120],mini:['Mini exam',50]};
function newExam(sec,size){
 const c=COURSE.sections[sec],mods=COURSE.of(sec),n=size==='full'?c.mcq:size==='half'?Math.round(c.mcq/2):16,sh=size==='full'?SHAPE[sec]:size==='half'?[1,1,1]:[1],qs=[];
 const areas=COURSE.areas[sec],tw=areas.reduce((a,x)=>a+x.mid,0);
 /* things you have not seen in an exam come first, then things you have not seen at all */
 const last=local.get('tt-exseen')||[],old=id=>(last.includes(id)?2:0)+(S.q[id]||S.sim[id]?1:0),fresh=(l,k)=>shuffle(l).sort((a,b)=>old(a.id)-old(b.id)).slice(0,k);
 for(const a of areas)qs.push(...fresh(mods.filter(m=>m.area===a.n).flatMap(m=>m.qs),Math.round(n*a.mid/tw)));
 qs.push(...fresh(mods.flatMap(m=>m.qs).filter(q=>!qs.includes(q)),Math.max(0,n-qs.length)));
 const items=shuffle(qs).slice(0,n).map(makeQ),dr=shuffle(COURSE.drills.filter(d=>d.mod.startsWith(sec.toLowerCase())));
 for(let i=0;items.length<n&&dr.length;i++)items.push(makeDrill(dr[i%dr.length]));
 const need=sh.reduce((a,b)=>a+b),pool=fresh(COURSE.tbs.filter(t=>t.sec===sec),99),got=[];
 for(const one of[true,false])for(const t of pool)if(got.length<need&&!got.includes(t)&&!(one&&got.some(g=>g.mod===t.mod)))got.push(t);
 local.set('tt-exseen',[...last,...qs.map(q=>q.id),...got.map(t=>t.id)].slice(-900));
 const sims=shuffle(got).map(t=>t.gen?t.id+'~'+(1+Math.floor(Math.random()*1e6)):t.id),h=Math.ceil(n/2),lets=size==='mini'?[{q:items}]:[{q:items.slice(0,h)},{q:items.slice(h)}];
 for(const k of sh)lets.push({s:sims.splice(0,k)});
 return{sec,size,lets,at:0,pos:0,ans:{},flag:{},sim:{},paused:SIZES[size][1]*6e4,start:now(),stage:'intro'};
}
function Exam(el){
 const x=local.get(EX);if(!x)return ExamStart(el);
 const save=()=>local.set(EX,x),name=`${x.sec} ${(SIZES[x.size]||SIZES.half)[0].toLowerCase()}`,lab=()=>`Testlet ${x.at+1} of ${x.lets.length}`;
 const left=()=>Math.max(0,['break','paused','intro'].includes(x.stage)?x.paused:x.end-now());
 const back=()=>{Room.close();ExamStart(el)};
 const leave=modal=>modal('<h2>Leave the room?</h2><p>Your answers are saved and the clock stops until you come back. The real exam has no pause like this, so finish in one sitting when you can.</p>',[['Pause and leave',()=>{x.paused=left();x.was=x.stage;x.stage='paused';save();back()}],['Keep working']]);
 const open=()=>{
  if(!left())return finish();
  if(x.stage==='paused'){x.end=now()+x.paused;x.stage=x.was==='between'?'between':'work';save()}
  const L=x.lets[x.at];
  if(x.stage==='intro'){
   const q=x.lets.reduce((a,l)=>a+(l.q?.length||0),0),s=x.lets.reduce((a,l)=>a+(l.s?.length||0),0),m=SIZES[x.size][1];
   const e=RoomNote({name,html:`<h1>Before you begin</h1>${testlets([[x.sec,x.lets.map(l=>(l.q||l.s).length)]])}<ul><li>${q} multiple-choice questions and ${s} ${s===1?'simulation':'simulations'} in ${x.lets.length} testlets.</li><li>${m>=60?m/60+' hours':m+' minutes'} in total. The clock starts when you press Begin.</li><li>You can move around inside a testlet. Once you submit it, you cannot go back.</li>${x.size==='mini'?'':'<li>After testlet 3 you may take a 15-minute break that stops the clock.</li>'}<li>No answers are shown until the end.</li></ul><p class="rtip"><b>Pace:</b> about 75 seconds a question leaves about ${simMin(m,q,s)} minutes for each simulation.</p><label class="check"><input type="checkbox" id="rok">I am ready, and I understand that a submitted testlet is final</label>`},[['Begin exam',()=>{x.start=now();x.end=now()+x.paused;x.stage='work';save();open()},true],['Cancel',()=>{local.del(EX);back()}]]);
   const b=e.querySelector('.go');e.querySelector('#rok').onchange=v=>b.disabled=!v.target.checked;return;
  }
  if(x.stage==='between'){
   const brk=x.size!=='mini'&&x.at===2&&!x.took;
   RoomNote({name,label:lab()+' submitted',html:`<h1>Testlet ${x.at+1} is submitted</h1><p>Next: testlet ${x.at+2}, with ${x.lets[x.at+1].q?x.lets[x.at+1].q.length+' questions':x.lets[x.at+1].s.length+(x.lets[x.at+1].s.length===1?' simulation':' simulations')}.</p><p>${brk?'You may take one 15-minute break now, and the clock stops while you do.':'The clock is still running.'}</p>`},[[`Start testlet ${x.at+2}`,()=>{x.at++;x.pos=0;x.stage='work';save();open()}],...(brk?[['Take the 15-minute break',()=>{x.took=1;x.paused=left();x.brk=now()+9e5;x.stage='break';save();open()}]]:[])],['Time left',left,finish]);return;
  }
  if(x.stage==='break'){
   RoomNote({name,label:'Break',html:`<h1>Break</h1><p>Your exam clock is stopped with ${hms(x.paused)} left. Stand up, drink some water, and look at something far away.</p><p>If you come back late, the extra minutes come off your exam.</p>`},[['Back to the exam',()=>{x.end=now()+x.paused-Math.max(0,now()-x.brk);x.at++;x.pos=0;x.stage='work';save();open()}]],['Break left',()=>Math.max(0,x.brk-now())]);return;
  }
  Testlet({name,sec:x.sec,label:lab(),items:L.q?L.q.map((q,i)=>({q,key:`${x.at}.${i}`})):L.s.map(id=>({s:COURSE.sim(id),key:id})),st:x,save,clock:left,countdown:true,clockName:'Time left',timeup:finish,submitText:'Submit testlet',leaveText:'Pause',leave,final:'You cannot return to this testlet after you submit it.',
   submit:()=>{if(x.at+1>=x.lets.length)return finish();x.stage='between';save();open()}});
 };
 const finish=()=>{
  Room.close();let r=0,n=0;const area={},miss=[],used=Math.max(0,SIZES[x.size]?SIZES[x.size][1]*6e4-left():0);
  x.lets.forEach((L,a)=>L.q?.forEach((q,i)=>{const s=x.ans[`${a}.${i}`],ok=s!=null&&q.opts[s].ok;n++;r+=ok?1:0;if(s!=null)record(q.id,ok);const m=COURSE.mod(q.mod),k=m.area;area[k]=area[k]||[0,0];area[k][0]+=ok?1:0;area[k][1]++;if(!ok)miss.push({q,s})}));
  const sims=x.lets.flatMap(L=>L.s||[]).map(id=>{const t=COURSE.sim(id),s=simScore(t,x.sim[id]||{});const b=id.split('~')[0];if(s>(S.sim[b]?.[0]||0))put('sim',b,[s]);return{t,s,a:x.sim[id]||{}}}),sa=sims.reduce((a,b)=>a+b.s,0)/sims.length,w=COURSE.sections[x.sec].w/100,score=Math.round(100*(w*r/n+(1-w)*sa));
  put('exams',String(x.start),[{sec:x.sec,size:x.size,score,mcq:Math.round(100*r/n),tbs:Math.round(100*sa)}]);local.del(EX);Joy.finish(score>=75?1:0);
  const weak=COURSE.areas[x.sec].filter(a=>area[a.n]).sort((a,b)=>area[a.n][0]/area[a.n][1]-area[b.n][0]/area[b.n][1])[0];
  el.innerHTML=`<h1>${x.sec} practice exam result</h1><div class="result">${Art.ring(score,score+'%','xl')}<div><h2>${score>=80?'Strong. Keep it warm until test day.':score>=70?'Close. Fix the weakest area next.':'Now you know exactly what to study.'}</h2><p>Questions ${Math.round(100*r/n)}% (${r} of ${n}), simulations ${Math.round(100*sa)}%, in ${hms(used)}. Start with <b>${esc(weak.t)}</b>.</p></div></div><p class="hint">This is a weighted percentage correct. The real exam reports a scaled score from 0 to 99, with 75 to pass, which is not the same thing. Use it to compare your own attempts.</p><h2>By content area</h2><div class="bars">${COURSE.areas[x.sec].filter(a=>area[a.n]).sort((a,b)=>a.n-b.n).map(a=>barRow(a.t,100*area[a.n][0]/area[a.n][1],`${area[a.n][0]} of ${area[a.n][1]}`)).join('')}</div><h2>Simulations</h2>${sims.map((s,i)=>`<details><summary>${esc(s.t.title)}: ${Math.round(100*s.s)}%</summary><div id="rs${i}"></div></details>`).join('')}<h2>Questions to review</h2>${miss.map(({q,s})=>`<details><summary>${inline(q.q)}</summary>${s==null?'<p>You left this blank.</p>':''}${optHTML(q,s,true)}<p>${inline(q.why)} <a href="#m-${q.mod}">Lesson</a></p></details>`).join('')||'<p>None missed.</p>'}<div class="row"><a class="btn" href="#practice">Practice weak areas</a><button class="btn ghost" id="new">New exam</button></div>`;
  sims.forEach((s,i)=>SimReview(el.querySelector('#rs'+i),s.t,s.a));
  el.querySelector('#new').onclick=()=>ExamStart(el);scrollTo(0,0);
 };
 open();
}
/* counts per testlet, as on the real exam */
const real=s=>{const h=COURSE.sections[s].mcq/2;return[h,h,...SHAPE[s]]};
const testlets=(rows,cur)=>{const k=rows[0][1].length;return`<div class="scroll"><table class="tlets"><thead><tr><th>Section</th>${rows[0][1].map((_,i)=>`<th class="num"><span>Testlet </span>${i+1}<small>${i<(k>2?2:1)?'MCQ':'TBS'}</small></th>`).join('')}</tr></thead><tbody>${rows.map(([s,c])=>`<tr${s===cur?' class="cur"':''}><td><b>${s}</b></td>${c.map(x=>`<td class="num">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`};
function ExamStart(el){
 const past=Object.values(S.exams).sort((a,b)=>b.at(-1)-a.at(-1)),cur=curSec();let x=local.get(EX);if(x&&!['work','between','break','paused'].includes(x.stage)){local.del(EX);x=null}
 if(x&&['work','between','break'].includes(x.stage)){el.innerHTML='<h1>Practice exams</h1>';return Exam(el)}
 el.innerHTML=`<h1>Practice exams</h1><p class="lead">A full-screen test room with the real exam's rhythm: five testlets, one clock, and no answers until the end.</p>${x&&x.stage==='paused'?`<div class="resume2"><span>${Art.icon('exam')}</span><p><small>Paused at testlet ${x.at+1} of ${x.lets.length}</small><b>${x.sec} ${(SIZES[x.size]||SIZES.half)[0].toLowerCase()}, ${hms(x.paused)} left</b></p><button class="btn" id="xres">Resume</button><button class="btn ghost" id="xdel">Discard</button></div>`:''}
 <form id="xf"><label class="xsec">Section<select id="xsec">${COURSE.order.map(s=>`<option value="${s}" ${s===cur?'selected':''}>${s}: ${COURSE.sections[s].name}</option>`).join('')}</select></label><div class="sizes" id="xs"></div></form><h2>What the real exam looks like</h2><p>Each section takes 4 hours. A full exam here uses exactly these testlets, in this order, with the 15-minute break after testlet 3. MCQ means multiple-choice questions, and TBS means task-based simulations.</p><div id="xt"></div><h2>Your results</h2>${past.length?`<div class="scroll"><table><thead><tr><th>Date</th><th>Section</th><th>Length</th><th class="num">MCQ</th><th class="num">TBS</th><th class="num">Weighted</th></tr></thead><tbody>${past.map(e=>`<tr><td>${new Date(e.at(-1)).toLocaleDateString()}</td><td>${esc(e[0].sec)}</td><td>${({full:'Full',half:'Half'})[e[0].size]||'Mini'}</td><td class="num">${+e[0].mcq}%</td><td class="num">${+e[0].tbs}%</td><td class="num"><b>${+e[0].score}%</b></td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">No practice exams yet. Take a mini exam early to find weak areas, half exams near the end, and one full exam about ten days before test day.</p>'}<p class="hint">The room is our own design. Before test day, also try the free AICPA sample tests, because they use the real software. Questions come from the same bank as the homework. Each new exam picks what you have not seen first, and some simulations come back with new facts and numbers.</p>`;
 const $=i=>el.querySelector(i),d=()=>{const s=$('#xsec').value,c=COURSE.sections[s];$('#xt').innerHTML=testlets(COURSE.order.map(x=>[x,real(x)]),s);const have=COURSE.of(s).reduce((a,m)=>a+m.qs.length,0);
  $('#xs').innerHTML=[['full',`${c.mcq} questions and ${c.tbs} simulations, the same counts and time as the real ${s} exam${have<c.mcq?`. ${c.mcq-have} of the questions are number drills`:''}`,'5 testlets, 4 hours'],['half',`${Math.round(c.mcq/2)} questions and 3 simulations`,'5 testlets, 2 hours'],['mini','16 questions and 1 simulation','2 testlets, 50 minutes']].map(([k,t,u])=>`<button type="button" class="tile ${({full:'BAR',half:'AUD',mini:'REG'})[k]}" data-size="${k}"><b>${SIZES[k][0]}</b><span>${u}</span><small>${t}</small></button>`).join('');
  el.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{local.set(EX,newExam(s,b.dataset.size));Exam(el)})};
 $('#xsec').onchange=()=>{setCur($('#xsec').value);d()};d();$('#xf').onsubmit=e=>e.preventDefault();
 if($('#xres')){$('#xres').onclick=()=>Exam(el);$('#xdel').onclick=()=>{local.del(EX);ExamStart(el)}}
}
