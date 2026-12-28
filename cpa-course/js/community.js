/* Community. Each person owns one shared document, feed/<their id>, that only they (and the course owner, to moderate) can change.
   Everything on these screens is read from those documents, so nobody can edit someone else's words. */
const Comm={state:'wait',docs:{},names:{},fresh:false,room:null,peers:[],owner:false,tab:'talk',thread:null,busy:Promise.resolve(),
 mine(){return JSON.parse(JSON.stringify(this.docs[cloud.id]||{}))},
 all(k){return Object.entries(this.docs).flatMap(([uid,d])=>(Array.isArray(d[k])?d[k]:[]).filter(x=>x&&typeof x==='object'&&typeof x.id==='string').map(x=>({...x,uid})))},
 count(k,id){return Object.values(this.docs).filter(d=>Array.isArray(d[k])&&d[k].includes(id)).length},
 has(k,id){return(this.docs[cloud.id]?.[k]||[]).includes(id)},
 name(u){return u===cloud.id?'You':this.names[u]||'A classmate'},
 can(){return this.state==='on'&&this.fresh&&!this.readonly},
 start(){
  this.state='load';const t=setTimeout(()=>{if(this.state==='load'){this.state='slow';this.paint()}},10000);
  cloud.db.collection('feed').onSnapshot(s=>{
   const d={};for(const x of s.docs)d[x.id]=x.data();this.docs=d;if(!s.metadata.fromCache){this.fresh=true;clearTimeout(t)}
   this.state='on';this.who(Object.keys(d));this.paint();
  },()=>{clearTimeout(t);this.state='off';this.paint()});
 },
 async who(ids){const n=ids.filter(i=>i&&!(i in this.names));if(!n.length||!cloud.user)return;for(const i of n)this.names[i]='';const p=await cloud.user.profiles(n);for(const i of n)this.names[i]=p?.[i]?.name||'';this.paint()},
 /* One write at a time, always built from the newest copy */
 edit(fn,uid=cloud.id){
  const run=async()=>{
   if(!this.fresh||!uid)throw{code:'wait'};
   const d=uid===cloud.id?this.mine():JSON.parse(JSON.stringify(this.docs[uid]||{}));fn(d);
   for(const[k,n]of[['posts',100],['replies',250],['groups',20],['meets',40],['likes',400],['joined',50],['going',60]])if(d[k]?.length>n)d[k]=d[k].slice(-n);
   while(JSON.stringify(d).length>2e5&&(d.replies?.length||d.posts?.length))(d.replies?.length?d.replies:d.posts).shift();
   await cloud.db.doc('feed/'+uid).set(d);this.docs={...this.docs,[uid]:d};this.paint();
  };
  const p=this.busy.then(run);this.busy=p.catch(()=>{});
  return p.catch(e=>{if(e?.code==='invalid_argument')this.readonly=true;this.say(e?.code==='quota_exceeded'?'The community storage is full. Ask the course owner to remove old posts.':this.readonly?'You can read here but not post. Ask the owner to share the course with you as an Editor, or as a Contributor in their organization.':'That did not save. Check your connection and try again.');throw e});
 },
 add(k,o){return this.edit(d=>{(d[k]=d[k]||[]).push({id:Math.random().toString(36).slice(2,10)+now().toString(36),at:now(),...o})})},
 toggle(k,id){return this.edit(d=>{const a=d[k]=d[k]||[];const i=a.indexOf(id);i<0?a.push(id):a.splice(i,1)})},
 people(k,id){const u=Object.keys(this.docs).filter(u=>(this.docs[u][k]||[]).includes(id));return{n:u.length,names:u.slice(0,8).map(u=>this.name(u))}},
 tally(d){const v=[0,0,0,0];for(const x of Object.values(this.docs))if(x.daily?.d===d&&x.daily.i in v)v[x.daily.i]++;return v},
 rows(){return Object.entries(this.docs).filter(([,d])=>d.board&&d.board.wk===weekKey()).map(([u,d])=>({u,name:this.name(u),...d.board}))},
 newGroup(o){const id='g'+now().toString(36)+Math.random().toString(36).slice(2,6);return this.edit(d=>{(d.groups=d.groups||[]).push({id,at:now(),...o});(d.joined=d.joined||[]).push(id)})},
 vote(d,i){return this.edit(x=>{x.daily={d,i}})},
 share(b){return this.edit(d=>{if(b)d.board=b;else delete d.board})},
 remove(k,x){return this.edit(d=>{d[k]=(d[k]||[]).filter(y=>y.id!==x.id)},x.uid)},
 say(m,ok){const e=document.getElementById('csay');if(e){e.textContent=m;e.classList.toggle('fine',!!ok);clearTimeout(this.st);this.st=setTimeout(()=>e.textContent='',9000)}},
 board(ms=8000){if(ms&&this.bt||!this.can()||!getset('board',0))return;clearTimeout(this.bt);this.bt=setTimeout(()=>{this.bt=0;if(!getset('board',0))return;const w=weekStat(),b={wk:weekKey(),a:w.a,c:w.c,st:streak()};if(JSON.stringify(b)!==JSON.stringify(this.docs[cloud.id]?.board))this.share(b).catch(()=>{})},ms)},
 presence(p){this.room?.presence(p).catch(()=>{})},
 paint(){if(document.getElementById('clist'))this.list()}
};
const face=(u,n)=>`<span class="face" style="--sec:var(--${COURSE.order[parseInt(hash(String(u)),36)%6]})" aria-hidden="true">${esc((n||'?')[0].toUpperCase())}</span>`;
const ago=t=>{const m=Math.max(0,(now()-t)/6e4);return m<1?'just now':m<60?`${Math.floor(m)} min ago`:m<1440?`${Math.floor(m/60)} h ago`:new Date(t).toLocaleDateString([], {month:'short',day:'numeric'})};
const secOpts=(v,any)=>`${any?`<option value="">${any}</option>`:''}${COURSE.order.map(s=>`<option ${s===v?'selected':''}>${s}</option>`).join('')}`;
const qById=id=>{for(const m of COURSE.mods){const q=m.qs.find(q=>q.id===id);if(q)return q}};
function dailyQ(){const all=COURSE.mods.flatMap(m=>m.qs),d=dkey(),q=all[parseInt(hash('daily'+d),36)%all.length];return{d,q,opts:q.opts.map((o,i)=>({...o,i})).sort((a,b)=>hash(a.t+d)<hash(b.t+d)?-1:1)}}
const NAVX=[]; /* extra menu items for the public version */
const TABS=[['talk','Discussion'],['today','Question of the day'],['groups','Study groups'],['meets','Sessions'],['room','Study room'],['board','Leaderboard']];
function CommunityPage(el){
 const draft=local.get('tt-draft');if(draft)Comm.tab='talk',Comm.thread=null;
 el.innerHTML=`<h1>Study together</h1><p class="lead">Ask, answer, form a group and keep each other going.</p><div class="tabs scroll" role="tablist" id="ctabs">${TABS.map(([k,t])=>`<button role="tab" data-t="${k}">${t}</button>`).join('')}</div><p id="csay" role="status" class="say"></p><div id="cform"></div><div id="clist"></div>`;
 if(Comm.fresh)Comm.load?.();
 el.querySelectorAll('#ctabs button').forEach(b=>b.onclick=()=>{Comm.tab=b.dataset.t;Comm.thread=null;document.getElementById('csay').textContent='';Comm.form();Comm.list()});
 Comm.form();Comm.list();
}
/* The form is drawn once per screen, never from a data update, so typing is not interrupted */
Comm.form=function(){
 const L0=document.getElementById('clist'),F0=document.getElementById('cform');if(L0&&F0)this.thread&&this.tab==='talk'?L0.after(F0):L0.before(F0);
 document.querySelectorAll('#ctabs button').forEach(b=>{const on=b.dataset.t===this.tab;b.setAttribute('aria-selected',on);if(on)b.parentElement.scrollLeft=b.offsetLeft-b.parentElement.offsetLeft-30});
 const f=document.getElementById('cform'),dr=local.get('tt-draft')||{};if(!f)return;f.innerHTML='';
 if(this.gate?!cloud.id||!this.ready:cloud.id===null&&this.state!=='wait')return;
 const send=(sel,fn)=>{const q=f.querySelector(sel);q.onsubmit=async e=>{e.preventDefault();const b=q.querySelector('button.btn');b.disabled=true;try{await fn(q);q.reset();local.del('tt-draft');f.querySelector('details')?.removeAttribute('open')}catch(x){if(x?.code==='wait')this.say('Still connecting. Try again in a moment.')}b.disabled=false}};
 const v=(q,n)=>q.elements[n].value.trim();
 if(this.tab==='talk'&&this.thread){
  f.innerHTML='<form class="panel form" id="rf"><label class="wide">Your reply<textarea id="rbody" name="body" rows="3" maxlength="1500" required></textarea></label><button class="btn">Reply</button></form>';
  send('#rf',q=>this.add('replies',{to:this.thread,body:v(q,'body')}));
 }else if(this.tab==='talk'){
  f.innerHTML=`<details class="panel" ${dr.title||dr.body?'open':''}><summary>Start a discussion</summary><form class="form" id="pf"><label>Type<select id="pkind" name="kind"><option value="question">Question</option><option value="tip" ${dr.kind==='tip'?'selected':''}>Study tip</option><option value="win" ${dr.kind==='win'?'selected':''}>Win</option></select></label><label>Section<select id="psec" name="sec">${secOpts(dr.sec,'Any')}</select></label><label>Post to<select id="pgroup" name="group"><option value="">Everyone</option>${this.all('groups').filter(g=>this.has('joined',g.id)).map(g=>`<option value="${esc(g.id)}">${esc(g.name)}</option>`).join('')}</select></label><label class="wide">Title<input id="ptitle" name="title" maxlength="140" required value="${esc(dr.title||'')}"></label><label class="wide">Details<textarea id="pbody" name="body" rows="4" maxlength="1500">${esc(dr.body||'')}</textarea></label>${dr.ref?'<p class="hint wide">The practice question will be attached.</p>':''}<button class="btn">Post</button></form></details>`;
  const q=f.querySelector('#pf');q.oninput=()=>local.set('tt-draft',{...dr,kind:v(q,'kind'),sec:v(q,'sec'),title:v(q,'title'),body:v(q,'body')});
  send('#pf',q=>this.add('posts',{kind:v(q,'kind'),sec:v(q,'sec'),group:v(q,'group'),title:v(q,'title'),body:v(q,'body'),ref:dr.ref||''}).then(()=>{delete dr.ref}));
 }else if(this.tab==='groups'){
  f.innerHTML=`<details class="panel"><summary>Create a study group</summary><form class="form" id="gf"><label>Name<input id="gname" name="name" maxlength="60" required></label><label>Section<select id="gsec" name="sec">${secOpts(getset('plan',{}).sec)}</select></label><label>Exam month<input id="gmon" name="mon" type="month"></label><label class="wide">Goal and pace<input id="ggoal" name="goal" maxlength="200" placeholder="Two modules a week, check in every Sunday"></label><button class="btn">Create group</button></form></details>`;
  send('#gf',q=>this.newGroup({name:v(q,'name'),sec:v(q,'sec'),mon:v(q,'mon'),goal:v(q,'goal')}));
 }else if(this.tab==='meets'){
  f.innerHTML=`<details class="panel"><summary>Plan a session</summary><form class="form" id="mf"><label>Topic<input id="mtitle" name="title" maxlength="100" required></label><label>Section<select id="msec" name="sec">${secOpts(getset('plan',{}).sec)}</select></label><label>Date and time<input id="mwhen" name="when" type="datetime-local" required></label><label>Minutes<input id="mmins" name="mins" type="number" min="15" max="480" value="60"></label><label class="wide">Meeting link (https)<input id="mlink" name="link" type="url" pattern="https://.*" maxlength="300"></label><button class="btn">Add session</button></form></details>`;
  send('#mf',q=>this.add('meets',{title:v(q,'title'),sec:v(q,'sec'),when:new Date(v(q,'when')).getTime(),mins:+v(q,'mins')||60,link:v(q,'link')}));
 }else if(this.tab==='board'){
  f.innerHTML=`<label class="check"><input type="checkbox" id="bopt" ${getset('board',0)?'checked':''}> Show my weekly numbers to the group</label>`;
  f.querySelector('#bopt').onchange=e=>{setset('board',e.target.checked?1:0);if(e.target.checked){this.board(0);this.say('Your weekly numbers are now shown to the group.',1)}else this.share(null).catch(()=>{})};
 }else if(this.tab==='room'){
  f.innerHTML=`<div class="panel form"><label>Working on<select id="rsec">${secOpts(getset('plan',{}).sec)}</select></label><label>Focus time<select id="rmin"><option value="25">25 minutes</option><option value="50">50 minutes</option><option value="90">90 minutes</option></select></label><button class="btn" id="rgo">Start focusing</button><button class="btn ghost" id="rstop">Stop</button></div>`;
  f.querySelector('#rgo').onclick=()=>{this.focus={sec:f.querySelector('#rsec').value,until:now()+f.querySelector('#rmin').value*6e4};this.presence(this.focus);this.list()};
  f.querySelector('#rstop').onclick=()=>{this.focus=null;this.presence({until:null});this.list()};
 }
};
Comm.list=function(){
 const L=document.getElementById('clist');if(!L)return;clearInterval(this.rt);
 const on=(sel,fn)=>L.querySelectorAll(sel).forEach(b=>b.onclick=()=>fn(b.dataset.id,b));
 const soft=p=>p.catch(()=>{});
 if(this.tab==='today')return this.today(L);
 if(this.gate&&this.state!=='on'&&this.gate(L))return;if(this.state==='wait'||this.state==='load'){L.innerHTML='<p class="empty">Connecting to the group...</p>';return}
 if(this.state!=='on'){L.innerHTML=`<div class="panel"><h2>${this.state==='slow'?'The group is slow to answer':'The group lives on claude.ai'}</h2><p>${this.state==='slow'?'You can keep studying. This page fills in as soon as the connection returns.':'Open the course from its claude.ai link while signed in to see posts, groups and sessions. Lessons, practice and flashcards work without it.'}</p></div>`;return}
 const del=(k,x)=>x.uid===cloud.id||this.owner?`<button class="link" data-del="${k}" data-id="${esc(x.id)}">Delete</button>`:this.safety?`<button class="link" data-rep="${k}" data-id="${esc(x.id)}">Report</button>${x.uid&&x.uid!=='null'?`<button class="link" data-block="${esc(x.uid)}">Block</button>`:''}`:'';
 const wireDel=()=>{this.safety?.(L);L.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Really delete?';return}const x=this.all(b.dataset.del).find(x=>x.id===b.dataset.id);if(x)soft(this.remove(b.dataset.del,x));if(b.dataset.del==='posts')this.thread=null})};
 if(this.tab==='talk'){
  const gs=this.all('groups'),posts=this.all('posts').filter(p=>!p.group||this.has('joined',p.group)).sort((a,b)=>b.at-a.at),reps=this.all('replies');
  const tag=p=>[p.kind==='win'?'Win':p.kind==='tip'?'Tip':'Question',p.sec,gs.find(g=>g.id===p.group)?.name].filter(Boolean).map(t=>`<span class="tag">${esc(t)}</span>`).join('');
  if(this.thread){
   const p=posts.find(x=>x.id===this.thread);if(!p){this.thread=null;this.form();return this.list()}
   const q=p.ref&&qById(p.ref),rs=reps.filter(r=>r.to===p.id).sort((a,b)=>this.count('likes',b.id)-this.count('likes',a.id)||a.at-b.at);
   const like=x=>`<button class="link" data-like data-id="${esc(x.id)}" aria-pressed="${this.has('likes',x.id)}">${this.has('likes',x.id)?'Helpful, marked':'Helpful'} (${this.count('likes',x.id)})</button>`;
   L.innerHTML=`<p><button class="link" data-back>All discussions</button></p><article class="post"><p>${tag(p)}</p><h2>${esc(p.title)}</h2><p class="by">${face(p.uid,this.name(p.uid))}${esc(this.name(p.uid))}, ${ago(+p.at)}</p><p class="pre">${esc(p.body)}</p>${q?`<div class="panel"><p>${inline(q.q)}</p><details><summary>Show choices and answer</summary><ul>${q.opts.map(o=>`<li>${o.ok?`<b>${inline(o.t)}</b> (correct)`:inline(o.t)}</li>`).join('')}</ul><p>${inline(q.why)}</p></details></div>`:''}<p>${like(p)} ${del('posts',p)}</p></article><h3>${rs.length} ${rs.length===1?'reply':'replies'}</h3>${rs.map(r=>`<article class="post reply"><p class="by">${face(r.uid,this.name(r.uid))}${esc(this.name(r.uid))}, ${ago(+r.at)}</p><p class="pre">${esc(r.body)}</p><p>${like(r)} ${del('replies',r)}</p></article>`).join('')||'<p class="empty">No replies yet. Write the first one below.</p>'}`;
   L.querySelector('[data-back]').onclick=()=>{this.thread=null;this.form();this.list()};
   L.querySelectorAll('[data-like]').forEach(b=>b.onclick=()=>soft(this.toggle('likes',b.dataset.id)));
  }else{
   L.innerHTML=posts.map(p=>`<article class="post"><p>${tag(p)}</p><h3><button class="link title" data-open data-id="${esc(p.id)}">${esc(p.title)}</button></h3><p class="by">${face(p.uid,this.name(p.uid))}${esc(this.name(p.uid))}, ${ago(+p.at)}. ${reps.filter(r=>r.to===p.id).length} replies, ${this.count('likes',p.id)} found it helpful</p></article>`).join('')||'<div class="empty"><p>No discussions yet. Post the first question, or press "Discuss with the group" after any practice question.</p></div>';
   on('[data-open]',id=>{this.thread=id;this.form();this.list()});
  }
 }else if(this.tab==='groups'){
  L.innerHTML=this.all('groups').sort((a,b)=>b.at-a.at).map(g=>{const m=this.people('joined',g.id),me=this.has('joined',g.id);return`<article class="post"><h3>${esc(g.name)}</h3><p><span class="tag">${esc(g.sec)}</span>${/^\d{4}-\d\d$/.test(g.mon)?`<span class="tag">Exam ${pdate(g.mon+'-01').toLocaleDateString([], {month:'long',year:'numeric'})}</span>`:''}</p><p>${esc(g.goal)}</p><p class="by">${m.n} ${m.n===1?'member':'members'}: ${m.names.map(esc).join(', ')||'none yet'}${m.n>m.names.length?' and others':''}</p><div class="row"><button class="btn small ${me?'ghost':''}" data-join data-id="${esc(g.id)}">${me?'Leave group':'Join group'}</button>${del('groups',g)}</div></article>`}).join('')||'<div class="empty"><p>No groups yet. Create one for your section and exam month. Members can post to the group only.</p></div>';
  on('[data-join]',id=>soft(this.toggle('joined',id)));
 }else if(this.tab==='meets'){
  const ms=this.all('meets').filter(m=>+m.when+(+m.mins||60)*6e4>now()).sort((a,b)=>a.when-b.when);
  L.innerHTML=ms.map(m=>{const g=this.people('going',m.id),me=this.has('going',m.id);return`<article class="post"><h3>${esc(m.title)}</h3><p><span class="tag">${esc(m.sec)}</span> ${new Date(+m.when).toLocaleString([], {weekday:'long',month:'long',day:'numeric',hour:'numeric',minute:'2-digit'})}, ${+m.mins||60} minutes</p><p class="by">Host: ${esc(this.name(m.uid))}. Going: ${g.names.map(esc).join(', ')||'nobody yet'}${g.n>g.names.length?` and ${g.n-g.names.length} more`:''}</p><div class="row"><button class="btn small ${me?'ghost':''}" data-go data-id="${esc(m.id)}">${me?'Not going':'I will be there'}</button>${/^https:\/\//.test(m.link)?`<a class="btn small ghost" href="${esc(m.link)}" target="_blank" rel="noopener noreferrer">Meeting link</a>`:''}${del('meets',m)}</div></article>`}).join('')||'<div class="empty"><p>No sessions planned. Add one with a video call link and your group can say if they will come.</p></div>';
  on('[data-go]',id=>soft(this.toggle('going',id)));
 }else if(this.tab==='board'){
  const rows=this.rows().map(d=>({u:d.u,name:d.name,a:+d.a||0,c:+d.c||0,st:+d.st||0})).sort((a,b)=>b.a-a.a);
  L.innerHTML=rows.length?`<h2>This week</h2><div class="scroll"><table><thead><tr><th>Name</th><th class="num">Answered</th><th class="num">Correct</th><th class="num">Day streak</th></tr></thead><tbody>${rows.map(r=>`<tr${r.u===cloud.id?' class="me"':''}><td>${esc(r.name)}</td><td class="num">${r.a}</td><td class="num">${r.a?Math.round(100*r.c/r.a):0}%</td><td class="num">${r.st}</td></tr>`).join('')}</tbody></table></div><p class="hint">Weeks start on Monday. Only people who opted in are shown.</p>`:'<div class="empty"><p>Nobody has shared numbers this week. Tick the box above to go first.</p></div>';
 }else{
  if(!this.room){L.innerHTML='<p class="empty">The live room is not available in this view.</p>';return}
  const draw=()=>{if(!L.isConnected||this.tab!=='room')return clearInterval(this.rt);L.innerHTML=`<h2>Here now</h2>${this.peers.filter(p=>p.kind!=='agent').map(p=>{const x=p.presence||{},s=Math.max(0,Math.ceil((+x.until-now())/1000)||0);return`<article class="post peer">${face(p.by,p.isMe?'You':this.name(p.by))}<b>${esc(p.isMe?'You':this.name(p.by))}</b> ${COURSE.order.includes(x.sec)&&s?`<span class="tag">${x.sec}</span>`:''}<span class="grow"></span>${s&&s<10800?`<span class="num">${Math.floor(s/60)}:${pad(s%60)}</span>${p.isMe?'':`<button class="btn small ghost" data-join="${+x.until}" data-s="${COURSE.order.includes(x.sec)?x.sec:'FAR'}">Join this timer</button>`}`:'<span class="by">Browsing</span>'}</article>`}).join('')||'<p class="empty">Just you for now. Start a timer, and anyone who opens the course can join it.</p>'}`;L.querySelectorAll('[data-join]').forEach(b=>b.onclick=()=>{this.focus={sec:b.dataset.s,until:+b.dataset.join};this.presence(this.focus)})};
  draw();this.rt=setInterval(draw,1000);
 }
 wireDel();
};
Comm.today=function(L){
 const t=dailyQ(),mine=getset('daily',null),picked=mine&&mine.d===t.d?mine.i:null,m=COURSE.mod(t.q.mod);
 const votes=this.tally(t.d),nv=votes.reduce((a,b)=>a+b,0);
 L.innerHTML=`<p><span class="tag">${m.sec}</span> Everyone gets the same question today.${cloud.db?' Your answer is shared with the group.':''}</p><p class="stem">${inline(t.q.q)}</p>${optHTML({opts:t.opts},picked===null?null:t.opts.findIndex(o=>o.i===picked),picked!==null).replace(/<button class="strike".*?<\/button>/g,'')}${picked!==null?`<div class="why ${t.q.opts[picked].ok?'good':'bad'}">${Art.goat(t.q.opts[picked].ok?'happy':'sad')}<div><b>${t.q.opts[picked].ok?'Correct':'Not quite'}</b><p>${inline(t.q.why)} <a href="#m-${m.id}">Lesson</a></p></div></div>${nv?`<h3>How the group answered</h3><div class="bars">${t.opts.map(o=>{return barRow(o.t,100*votes[o.i]/nv,`${votes[o.i]}`)}).join('')}</div>`:''}`:''}`;
 L.querySelectorAll('.pick').forEach(b=>b.onclick=()=>{const i=t.opts[+b.dataset.i].i;setset('daily',{d:t.d,i});record(t.q.id,t.q.opts[i].ok);Joy.answer(t.q.opts[i].ok);this.list();if(this.can())this.vote(t.d,i).catch(()=>{})});
};
