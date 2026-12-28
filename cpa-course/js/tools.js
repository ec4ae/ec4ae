/* Calculator, scratch spreadsheet, tutor and read-aloud. */
/* Small arithmetic parser: + - * / ^ ( ) %, cell references and SUM/AVERAGE. No eval. */
function calc(src,cell){
 const s=src.replace(/\s|\$|,(?=\d{3})/g,'').toUpperCase();let i=0;
 const bad=()=>{throw Error('?')};
 const range=()=>{const m=/^([A-F])(\d+):([A-F])(\d+)/.exec(s.slice(i));if(!m)return[add()];i+=m[0].length;const v=[];for(let c=m[1].charCodeAt(0);c<=m[3].charCodeAt(0);c++)for(let r=+m[2];r<=+m[4];r++)v.push(cell(String.fromCharCode(c)+r));return v};
 const atom=()=>{
  if(s[i]==='('){i++;const v=add();if(s[i++]!==')')bad();return v}
  if(s[i]==='-'){i++;return-atom()}
  let m=/^(SUM|AVERAGE|ROUND)\(/.exec(s.slice(i));
  if(m){i+=m[0].length;if(m[1]==='ROUND'){const v=add();let d=0;if(s[i]===','){i++;d=add()}if(s[i++]!==')')bad();const p=10**d;return Math.round(v*p)/p}
   const v=range();while(s[i]===','){i++;v.push(...range())}if(s[i++]!==')')bad();const t=v.reduce((a,b)=>a+b,0);return m[1]==='SUM'?t:t/v.length}
  if(m=/^[A-F]\d+/.exec(s.slice(i))){if(!cell)bad();i+=m[0].length;return cell(m[0])}
  if(m=/^\d*\.?\d+|^\d+\.?/.exec(s.slice(i))){i+=m[0].length;let v=parseFloat(m[0]);while(s[i]==='%'){i++;v/=100}return v}
  bad()};
 const pow=()=>{const a=atom();if(s[i]==='^'){i++;return Math.pow(a,pow())}return a};
 const mul=()=>{let a=pow();while(s[i]==='*'||s[i]==='/'){const o=s[i++],b=pow();a=o==='*'?a*b:a/b}return a};
 const add=()=>{let a=mul();while(s[i]==='+'||s[i]==='-'){const o=s[i++],b=mul();a=o==='+'?a+b:a-b}return a};
 const v=add();if(i<s.length||!isFinite(v))bad();return v;
}
const fmtN=v=>v.toLocaleString('en-US',{maximumFractionDigits:6});
const Tools={
 open(which){const b=document.getElementById(which),was=b.hidden;document.querySelectorAll('aside.tool').forEach(a=>a.hidden=true);b.hidden=!was;if(was)b.querySelector('input,textarea')?.focus()},
 init(){
  const c=document.getElementById('calc'),inp=c.querySelector('#cin'),out=c.querySelector('#cout');
  const run=()=>{try{out.textContent=inp.value?fmtN(calc(inp.value)):'0'}catch{out.textContent='...'}};
  c.querySelector('.keys').innerHTML=['7','8','9','/','4','5','6','*','1','2','3','-','0','.','(',')','C','%','+','='].map(k=>`<button type="button" data-k="${k}">${k==='*'?'&times;':k==='/'?'&divide;':k}</button>`).join('');
  c.querySelector('.keys').onclick=e=>{const k=e.target.dataset.k;if(!k)return;if(k==='C')inp.value='';else if(k==='=')return eq();else inp.value+=k;run()};
  const eq=()=>{try{inp.value=String(+calc(inp.value).toFixed(8))}catch{}run()};
  inp.oninput=run;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();eq()}};
  const sh=document.getElementById('sheet'),data=local.get('tt-sheet')||{},cols='ABCDEF';
  sh.querySelector('#grid').innerHTML=`<table><thead><tr><th></th>${[...cols].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${Array.from({length:14},(_,r)=>`<tr><th>${r+1}</th>${[...cols].map(x=>`<td><input id="g${x}${r+1}" data-g="${x}${r+1}" aria-label="Cell ${x}${r+1}" autocomplete="off"></td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const val=(k,seen=[])=>{if(seen.includes(k))throw Error('loop');const v=data[k]||'';if(!v)return 0;if(v[0]==='=')return calc(v.slice(1),q=>val(q,[...seen,k]));const n=num(v);return isNaN(n)?0:n};
  const paint=()=>sh.querySelectorAll('[data-g]').forEach(f=>{if(f===document.activeElement)return;const v=data[f.dataset.g]||'';try{f.value=v[0]==='='?fmtN(val(f.dataset.g)):v}catch{f.value='Error'}});
  sh.querySelectorAll('[data-g]').forEach(f=>{f.onfocus=()=>{f.value=data[f.dataset.g]||''};f.oninput=()=>{data[f.dataset.g]=f.value;local.set('tt-sheet',data)};f.onblur=()=>setTimeout(paint);f.onkeydown=e=>{if(e.key==='Enter'){const[,c,r]=/([A-F])(\d+)/.exec(f.dataset.g);sh.querySelector(`[data-g="${c}${+r+1}"]`)?.focus()}}});
  sh.querySelector('#sclear').onclick=()=>{for(const k in data)delete data[k];local.set('tt-sheet',data);paint()};paint();
  document.querySelectorAll('aside.tool .close').forEach(b=>b.onclick=()=>b.closest('aside').hidden=true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('aside.tool').forEach(a=>a.hidden=true)});
  Tutor.init();
 }};
const Tutor={fn:null,ctx:'',log:[],ctl:null,
 init(){const f=document.getElementById('tform');f.onsubmit=e=>{e.preventDefault();const i=f.querySelector('textarea'),v=i.value.trim();if(v&&!this.ctl){i.value='';this.ask(v)}};
  f.querySelector('textarea').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();f.requestSubmit()}};
  document.getElementById('tstop').onclick=()=>this.ctl?.abort();
  document.getElementById('tnew').onclick=()=>{this.ctl?.abort();this.log=[];this.ctx='';this.draw()};this.draw()},
 open(ctx,first){this.ctl?.abort();this.ctx=ctx;this.log=[];const t=document.getElementById('tutor');document.querySelectorAll('aside.tool').forEach(a=>a.hidden=a!==t);t.hidden=false;this.draw();if(first&&this.fn)this.ask(first)},
 draw(){const b=document.getElementById('tlog');b.textContent='';if(!this.fn){const p=document.createElement('p');p.className='empty';p.textContent='The tutor works when this course is open on claude.ai and you are signed in. It uses your own Claude usage.';b.append(p)}
  else if(!this.log.length){const p=document.createElement('p');p.className='empty';p.textContent='Ask about any topic, or press "Ask the tutor" under a question to bring it here. The tutor can be wrong, so check numbers against the lesson.';b.append(p)}
  for(const m of this.log){const d=document.createElement('div');d.className='msg '+m.role;d.textContent=m.content;b.append(d)}b.scrollTop=b.scrollHeight;document.getElementById('tform').hidden=!this.fn;document.getElementById('tstop').hidden=!this.ctl},
 async ask(v){
  this.log.push({role:'user',content:v},{role:'assistant',content:'Thinking...'});const me=this.log.at(-1),log=this.log,ctl=this.ctl=new AbortController();this.draw();
  const sys=`You are a patient CPA exam tutor. Follow US GAAP, AICPA and PCAOB standards, and federal tax law for tax year 2026, including the July 2025 tax act. Teach step by step, show the arithmetic, name the usual trap, and end with one short check question. Plain text only, no markdown symbols. Under 250 words. If you are not sure of a figure or rule, say so.${this.ctx?`\n\nWhat the student is looking at:\n${this.ctx}`:''}`;
  const msgs=log.slice(0,-1).slice(-9);while(msgs[0].role!=='user')msgs.shift();
  try{const r=await this.fn([{role:'user',content:sys+'\n\nStudent: '+msgs[0].content},...msgs.slice(1)],{signal:ctl.signal,cache:false,onText:({text})=>{me.content=text;const e=document.getElementById('tlog').lastElementChild;if(e&&this.log===log){e.textContent=text;e.parentElement.scrollTop=1e9}}});me.content=r.text}
  catch(e){me.content=ctl.signal.aborted?(me.content==='Thinking...'?'Stopped.':me.content):e?.code==='rate_limited'?'Too many questions at once. Wait a minute, then ask again.':'The tutor could not answer just now. Try again in a moment.';if(e?.code==='not_granted')this.fn=null}
  if(this.ctl===ctl)this.ctl=null;if(this.log===log)this.draw();
 }};
const Voice={t:null,on:false,
 async toggle(m,btn){
  if(this.on){this.t.stop();return}
  this.on=true;btn.textContent='Stop reading';
  const lines=[m.title+'.',...plain(m.body)].flatMap(l=>l.length>1800?l.match(/.{1,1800}(\s|$)/g):[l]).map(text=>({text,language:'en'}));
  try{await this.t.speak(lines)}catch(e){if(e?.code==='rate_limited')btn.insertAdjacentHTML('afterend',' <span class="hint">Too many requests. Try again in a minute.</span>')}
  this.on=false;if(btn.isConnected)btn.textContent='Listen to the lesson';
 }};
