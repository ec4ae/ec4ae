/* Public hosting: accounts, private progress and a moderated community on Supabase.
   It offers the same small db and user objects the rest of the app expects, so study screens do not know the difference. */
const Public=(()=>{
 const on=!globalThis.claude&&!!(CONFIG.url&&CONFIG.key);let sb,me=null,sess=null,feed={},timer,recover=false,note='';
 const UID='tt-uid';
 const call=async(f,a)=>{const{data,error}=await sb.rpc('tt_'+f,a);if(error)throw{code:error.code,text:error.code==='P0001'?error.message:'That did not save. Check your connection and try again.'};return data};
 const ready=on?new Promise((ok,no)=>{const s=document.createElement('script');s.src='vendor/supabase.js';s.onload=ok;s.onerror=no;document.head.append(s)}).then(async()=>{
  const h=new URLSearchParams(location.hash.slice(1));if(h.get('error_description')){note='That email link has expired or was already used. Ask for a new one.';location.hash='account'}
  recover=h.get('type')==='recovery';
  sb=supabase.createClient(CONFIG.url,CONFIG.key,{auth:{flowType:'implicit'}});sess=(await sb.auth.getSession()).data.session;
  if(/access_token/.test(location.hash)||recover)location.hash=recover?'account':'home';
  if(sess){
   /* A different person on this browser must not inherit the last person's progress */
   const last=local.get(UID);if(last&&last!==sess.user.id){wipe();local.set(UID,sess.user.id);location.reload();await new Promise(()=>{})}
   local.set(UID,sess.user.id);me=await call('me')}
 }).catch(()=>{note='Accounts are not reachable right now. You can keep studying, and progress stays in this browser.'}):null;
 function wipe(){for(const k of Object.keys(localStorage))if(k.startsWith('tt-')||k===KEY)localStorage.removeItem(k)}

 /* Progress: one row per part. Each save first merges what another device stored. */
 const subs={},last={};
 const snap=(p,d)=>({exists:!!d,data:()=>d,metadata:{fromCache:false}});
 const pull=async()=>{const d=await call('load')||{};for(const p in subs)subs[p](snap(p,d[p]))};
 const db={doc:path=>{const p=path.split('/').pop();return{
  onSnapshot(f,err){subs[p]=f;clearTimeout(last.t);last.t=setTimeout(()=>pull().catch(err),0)},
  async set(){try{const d=(await call('load'))?.[p];if(d&&merge(d)){local.set(KEY,S)}await call('save',{part:p,data:slice(p)})}catch(e){throw{code:'unavailable'}}}}}};
 if(on)document.addEventListener('visibilitychange',()=>{if(!me)return;if(document.visibilityState==='visible'){pull().catch(()=>{});Comm.load?.()}else flush()});
 const flush=()=>Promise.all(Object.keys(cloud.timer).filter(p=>cloud.timer[p]).map(p=>{clearTimeout(cloud.timer[p]);cloud.timer[p]=0;return db.doc(p).set().catch(()=>{})}));

 /* Community */
 if(on){
  const act=(f,a)=>{const p=Comm.busy.then(()=>call(f,a));Comm.busy=p.catch(()=>{});return p.then(async r=>{await Comm.load();return r},e=>{Comm.say(e.text);throw e})};
  Object.assign(Comm,{
   async load(){try{const f=await call('feed',{d:dkey(),wk:weekKey()});feed=f;const d={};for(const k of['posts','replies','groups','meets'])for(const x of f[k])((d[x.uid]=d[x.uid]||{})[k]=d[x.uid][k]||[]).push(x);
     this.docs=d;this.names=f.names;this.fresh=true;this.state='on';this.peers=f.focus.map(p=>({by:p.by,isMe:p.by===cloud.id,presence:p}));for(const p of f.focus)this.names[p.by]=p.name;
     const s=JSON.stringify(f);if(s!==this.sig){this.sig=s;this.paint()}}catch{if(this.state!=='on'){this.state='slow';this.paint()}}},
   start(){this.owner=!!me.mod;this.ready=true;this.state='load';this.room={};this.load();clearInterval(timer);timer=setInterval(()=>{if(document.visibilityState==='visible'&&location.hash==='#community')this.load()},30000)},
   named(){return!!me?.name},who(){},can(){return!!me?.name&&!me.banned&&this.state==='on'},
   count(k,id){return k==='likes'?feed.likes?.[id]||0:0},has(k,id){return!!feed[k==='likes'?'liked':k]?.includes(id)},
   people(k,id){return feed.people?.[id]||{n:0,names:[]}},tally(){const v=[0,0,0,0];for(const x of feed.votes||[])v[x.i]=x.n;return v},rows(){return feed.board||[]},
   add(k,o){return act('add',{kind:k,item:o})},newGroup(o){return act('add',{kind:'groups',item:o})},toggle(k,id){return act('toggle',{kind:k,id})},remove(k,x){return act('remove',{kind:k,id:x.id})},
   vote(d,i){return act('vote',{d,i})},share(b){return act('share',{b})},
   presence(p){act('focus',{sec:p.sec||null,mins:p.until?(p.until-now())/6e4:null}).catch(()=>{})},
   gate(L){if(cloud.id&&me?.name)return false;L.innerHTML=note&&!me?`<p class="empty">${note}</p>`:`<div class="panel"><h2>${me?'Choose a display name':'Join the community'}</h2><p>${me?'People see this name beside your posts. It does not have to be your real name.':'Create a free account to post, join groups and see sessions. It also saves your progress on every device.'}</p><a class="btn" href="#account">${me?'Choose a name':'Create a free account'}</a></div>`;return true},
   safety(L){
    L.querySelectorAll('[data-rep]').forEach(b=>b.onclick=()=>{const s=document.createElement('select');s.setAttribute('aria-label','Reason for the report');s.innerHTML='<option value="">Why are you reporting this?</option><option>Spam or advertising</option><option>Rude or harassing</option><option>Shares real exam content</option><option>Personal information</option><option>Wrong or misleading</option><option>Something else</option>';s.onchange=()=>{if(s.value)act('report',{kind:b.dataset.rep,id:b.dataset.id,reason:s.value}).then(()=>Comm.say('Thank you. A moderator will look at it.',1),()=>{})};b.replaceWith(s);s.focus()});
    L.querySelectorAll('[data-block]').forEach(b=>b.onclick=()=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Hide everything from this person?';return}act('block',{other:b.dataset.block,stop:true}).then(async()=>{me=await call('me');Comm.say('Blocked. You can undo this on your account page.',1)},()=>{})})}
  });
 }

 /* Account, rules and moderation pages */
 const page=h=>{main.innerHTML=h;return i=>main.querySelector(i)};
 const err=e=>{const m=e?.text||e?.message||'';return/already registered/i.test(m)?'That email already has an account. Sign in instead.':/invalid login/i.test(m)?'That email and password do not match.':/not confirmed/i.test(m)?'Open the link in your confirmation email first.':/rate limit|too many|seconds/i.test(m)?'Too many tries. Wait a few minutes and try again.':/fetch|network/i.test(m)?'No connection. Try again in a moment.':m||'Something went wrong. Try again.'};
 const form=($,id,fn)=>{const f=$(id);if(f)f.onsubmit=async e=>{e.preventDefault();const b=f.querySelector('.btn'),o=f.querySelector('.say');b.disabled=true;o.textContent='';o.classList.remove('fine');try{const m=await fn(f);if(m){o.classList.add('fine');o.textContent=m}}catch(x){o.textContent=err(x)}b.disabled=false}};
 const must=r=>{if(r.error)throw r.error;return r.data};
 const here=()=>location.origin+location.pathname;
 function account(){
  if(!sb){page(`<h1>Account</h1><p class="empty">${note||'Connecting...'}</p>`);return}
  if(recover&&sess){const $=page('<h1>Choose a new password</h1><form class="panel form" id="np"><label>New password<input id="npw" type="password" minlength="8" maxlength="72" autocomplete="new-password" required></label><button class="btn">Save password</button><p class="say wide" role="status"></p></form>');form($,'#np',async()=>{must(await sb.auth.updateUser({password:$('#npw').value}));recover=false;account()});return}
  if(!sess){
   const $=page(`<h1>Your account</h1><p class="lead">Free. It saves your progress on every device and lets you join the community. Lessons and practice work without one.</p>${note?`<p class="note">${note}</p>`:''}<div class="two"><form class="panel form" id="up"><h2 class="wide">Create an account</h2><label class="wide">Email<input id="ue" type="email" autocomplete="email" required></label><label class="wide">Password, 8 characters or more<input id="upw" type="password" minlength="8" maxlength="72" autocomplete="new-password" required></label><label class="check wide"><input type="checkbox" id="uok" required><span>I am 16 or older and agree to the <a href="#rules">rules and privacy notice</a></span></label><button class="btn">Create account</button><p class="say wide" role="status"></p></form>
   <form class="panel form" id="in"><h2 class="wide">Sign in</h2><label class="wide">Email<input id="ie" type="email" autocomplete="email" required></label><label class="wide">Password<input id="ipw" type="password" autocomplete="current-password" required></label><button class="btn">Sign in</button><button class="link" type="button" id="fg">Forgot password</button><p class="say wide" role="status"></p></form></div>`);
   form($,'#up',async()=>{const d=must(await sb.auth.signUp({email:$('#ue').value.trim(),password:$('#upw').value,options:{emailRedirectTo:here()}}));if(d.session){location.hash='account';location.reload();return}return'Check your email and open the link to finish. If you already have an account, sign in instead.'});
   form($,'#in',async()=>{must(await sb.auth.signInWithPassword({email:$('#ie').value.trim(),password:$('#ipw').value}));location.reload()});
   $('#fg').onclick=async()=>{const o=$('#in .say'),v=$('#ie').value.trim();o.classList.remove('fine');if(!v){o.textContent='Type your email above first.';return}const r=await sb.auth.resetPasswordForEmail(v,{redirectTo:here()});if(r.error)o.textContent=err(r.error);else{o.classList.add('fine');o.textContent='If that address has an account, a reset link is on its way.'}};return}
  const $=page(`<h1>Your account</h1><p class="meta">Signed in as ${esc(sess.user.email)}</p><form class="panel form" id="nm"><label>Display name<input id="dn" maxlength="24" minlength="2" required autocomplete="nickname" value="${esc(me?.name||'')}"></label><button class="btn">${me?.name?'Change name':'Save name'}</button><p class="hint wide">Shown beside your posts. It does not have to be your real name.</p><p class="say wide" role="status"></p></form><div class="row"><a class="btn ghost" href="#community">Go to the community</a><button class="btn ghost" id="out">Sign out</button>${me?.mod?'<a class="btn ghost" href="#moderate">Review reports</a>':''}</div>${me?.blocked?.length?`<h2>Blocked people</h2><ul class="plain">${me.blocked.map(b=>`<li>${esc(b.name)} <button class="link" data-un="${esc(b.uid)}">Unblock</button></li>`).join('')}</ul>`:''}<h2>Delete account</h2><p>This removes your account, progress and posts for good.</p><form id="dl" class="panel form"><label>Type DELETE to confirm<input id="dc" autocomplete="off" pattern="DELETE" required></label><button class="btn">Delete my account</button><p class="say wide" role="status"></p></form><p><a href="#rules">Rules and privacy</a></p>`);
  form($,'#nm',async()=>{const first=!me?.name;await call('name',{name:$('#dn').value});me=await call('me');if(first){Comm.start();location.hash='community'}else{Comm.load();return'Saved'}});
  $('#out').onclick=async()=>{await flush();await sb.auth.signOut({scope:'local'});wipe();location.hash='home';location.reload()};
  main.querySelectorAll('[data-un]').forEach(b=>b.onclick=async()=>{await call('block',{other:b.dataset.un,stop:false}).catch(()=>{});me=await call('me');account()});
  form($,'#dl',async()=>{await call('delete_me');await sb.auth.signOut({scope:'local'}).catch(()=>{});wipe();location.hash='home';location.reload()});
 }
 function rules(){page(`<h1>Rules and privacy</h1><h2>Community rules</h2><ul><li>Never share questions or details from a real CPA exam. Candidates sign a confidentiality agreement, and breaking it can void scores.</li><li>Be kind. No harassment, hate or threats.</li><li>No advertising, and no copied material from paid review courses.</li><li>Keep phone numbers, addresses and other personal details out of posts.</li><li>Take care with study session links. Every signed-in member can see them.</li></ul><p>Use Report on anything that breaks these rules. Three reports hide an item until a moderator decides. Moderators can remove posts and stop an account from posting.</p>
  <h2>Live classes</h2><ul><li>Teachers are members, not staff. A moderator looks at each request to teach, but we do not promise how good a class is or that you will pass.</li><li>Leave at least 24 hours before the start for a full refund. If the teacher cancels, everyone gets a full refund.</li><li>Report a problem within 48 hours after a class. The teacher is not paid until a moderator decides.</li><li>Teachers use their own material, teach the class themselves, and never share real exam questions. They may describe their own classes on the Live classes page. The rule on advertising covers everything else.</li><li>Teachers work for themselves. They are responsible for tax on what they earn.</li></ul>
  <h2>What is stored</h2><ul><li><b>Your email and password</b>, to sign you in. The password is stored only in scrambled form. Other members never see your email.</li><li><b>Your study progress, notes and own flashcards.</b> No other member can see them. The people who run the site can reach the database, so do not write secrets in notes.</li><li><b>What you share:</b> display name, posts, groups, sessions, focus timer and, if you turn it on, your weekly numbers. Signed-in members can see these. Group posts are for group members and moderators.</li><li><b>Live classes:</b> which classes you book or teach, what was paid, your rating and any problem you report. A teacher sees the display names of their students. Stripe takes the payments and holds card, bank and identity details. We never see your card or bank number. Payment records stay after you delete your account, without your name.</li></ul><p>There are no ads and no tracking scripts. Data is held by Supabase, the site is served by GitHub Pages, and fonts load from Google. Each of them sees the technical details any web server does, such as your IP address.</p><p>You can delete your account and everything in it on the <a href="#account">account page</a>. Questions or problems: <a href="https://github.com/ec4ae/ec4ae/issues" target="_blank" rel="noopener">contact the site owner on GitHub</a>. That page is public, so leave out private details.</p>
  <h2>About the course</h2><p>Independent study material, not affiliated with or endorsed by the AICPA, NASBA, Becker or any other review company. AI helped write it, no CPA has reviewed it yet, and it can contain mistakes. It is not tax or accounting advice. Passing is not guaranteed.</p>`)}
 async function moderate(){
  if(!me?.mod){page('<h1>Reports</h1><p class="empty">This page is for moderators.</p>');return}
  const q=await call('queue').catch(()=>null);if(location.hash!=='#moderate')return;
  page(`<h1>Reports</h1>${q===null?'<p class="empty">Could not load reports. Try again in a moment.</p>':q.length?q.map((x,i)=>`<article class="post"><p><span class="tag">${x.n} ${x.n===1?'report':'reports'}</span>${x.hidden?'<span class="tag">Hidden</span>':''} ${esc(x.why)}</p><p class="by">${esc(x.name||'Deleted member')}</p><p class="pre">${esc(x.text)}</p><div class="row"><button class="btn small" data-a="remove" data-i="${i}">Remove it</button><button class="btn small ghost" data-a="keep" data-i="${i}">Keep it</button>${x.uid?`<button class="btn small ghost" data-a="ban" data-i="${i}">Remove and stop this person posting</button>`:''}</div></article>`).join(''):'<p class="empty">No open reports.</p>'}<div id="lq"></div>`);Live.queue(main.querySelector('#lq'));
  main.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{const x=q[b.dataset.i],a=b.dataset.a;b.disabled=true;try{if(a==='ban')await call('ban',{who:x.uid,stop:true});await call(a==='keep'?'keep':'remove',{kind:x.kind,id:x.id})}catch{}moderate()});
 }
 /* Read-aloud with the voices built into the browser */
 const tts=()=>{const s=globalThis.speechSynthesis;if(!s)return null;let end;return{speak:l=>new Promise(ok=>{end=ok;s.cancel();const parts=l.flatMap(x=>x.text.match(/[^.!?]{1,200}[.!?]*\s*/g)||[]);parts.forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';if(i===parts.length-1)u.onend=ok;u.onerror=e=>{if(e.error!=='interrupted'&&e.error!=='canceled')ok()};s.speak(u)});if(!parts.length)ok()}),stop(){s.cancel();end?.()}}};
 if(on){
  NAVX.push(['account','Account']);document.documentElement.classList.add('public');
  const t=document.querySelector('[data-tool=tutor]');if(t)t.hidden=true;
 }
 const live={me:()=>me,rpc:(f,a)=>call(f,a),async pay(b){
  const s=(await sb.auth.getSession()).data.session;let r,j;try{r=await fetch(CONFIG.url+'/functions/v1/classes',{method:'POST',headers:{apikey:CONFIG.key,authorization:'Bearer '+(s?.access_token||''),'content-type':'application/json'},body:JSON.stringify(b)});j=await r.json()}catch{throw{text:'No connection. Try again in a moment.'}}
  if(!r.ok)throw{text:j?.message};return j}};
 return{on,live,pages:on?{account,rules,moderate}:{},
  async use(n){if(n==='tts')return tts();if(n==='sample'||n==='room')return null;await ready;if(['#account','#moderate','#community','#classes','#classes-paid','#teach'].includes(location.hash))setTimeout(route);if(n==='db')return me?db:null;
   if(n==='user')return me?{id:async()=>me.uid,isOwner:async()=>!!me.mod,can:async()=>me.banned?false:null,profiles:async()=>({})}:null;return null}};
})();
globalThis.Public=Public;
