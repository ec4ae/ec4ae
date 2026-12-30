/* Course registry and the small text format that lessons are written in (see README). */
globalThis.COURSE={mods:[],areas:{},tbs:[],drills:[],
 add(sec,txt){
  let m=null,q=null;const areas=this.areas[sec]||(this.areas[sec]=[]);
  for(const raw of txt.split('\n')){
   const l=raw.trimEnd();
   if(l.startsWith('@ ')){const[n,w,t]=l.slice(2).split('|');areas.push({n:+n,w,t,mid:w.split('-').reduce((a,b)=>+a + +b)/2});continue}
   if(l.startsWith('#M ')){const[id,a,t,min]=l.slice(3).split('|');m={id,sec,area:+a,title:t,min:+min,body:[],qs:[],cards:[]};const i=this.mods.findLastIndex(x=>x.sec===sec&&x.area<=+a);i<0?this.mods.push(m):this.mods.splice(i+1,0,m);q=null;continue}
   if(l.startsWith('#+ ')){m=this.mod(l.slice(3));q=null;continue}
   if(!m)continue;
   if(l.startsWith('? ')){q={id:m.id+'.'+hash(l),mod:m.id,q:l.slice(2),opts:[],why:''};m.qs.push(q);continue}
   if(l.startsWith('% ')){const[f,b]=l.slice(2).split(' :: ');m.cards.push({id:m.id+'.'+hash(f),mod:m.id,f,b});q=null;continue}
   if(q&&/^[+-] /.test(l)){const[t,n]=l.slice(2).split(' :: ');q.opts.push({t,ok:l[0]==='+',...(n&&{n})});continue}
   if(q&&l.startsWith('= ')){q.why=l.slice(2);continue}
   if(!q&&l)m.body.push(l);
  }
 },
 /* Video scripts (see video/README.md). Segments (seg) are the spoken lines; everything on screen is tied to one of them. */
 videos:{},
 video(txt){
  let v=null,sc=null,pend=[];
  for(const raw of txt.split('\n')){
   const l=raw.trimEnd(),k=l[0],x=l.slice(2);
   if(l.startsWith('#V ')){v=this.videos[l.slice(3)]={id:l.slice(3),scenes:[],seg:[]};sc={type:'title',head:'',items:[],at:0};v.scenes.push(sc);pend=[]}
   else if(!v||!l)continue;
   else if(k==='@'){const[t,h]=x.split(' | ');sc={type:t,head:h||'',items:[],at:v.seg.length};v.scenes.push(sc);pend=[]}
   else if(k==='-'||k==='='||k==='+'){const m=/^\[(\w+)\] /.exec(x),b=(m?x.slice(m[0].length):x).split('|').map(y=>y.trim()),it={k,ic:m?m[1]:'',c:b,at:v.seg.length};sc.items.push(it);pend.push(it)}
   else if(k==='~')v.seg.push({pause:8});
   else if(k==='>'){v.seg.push({say:x});pend.forEach((it,i)=>{it.n=i;it.of=pend.length});pend=[]}
  }
 },
 /* Longer second halves (video/deep). Their scenes go in before the recap of the video that is already there. */
 videoMore(txt){
  const old=this.videos;this.videos={};this.video(txt);const add=this.videos;this.videos=old;
  for(const id in add){
   const v=old[id],a=add[id],sc=a.scenes.slice(1),n=v.scenes.length-1,at=v.scenes[n].at,d=a.seg.length,mv=(x,k)=>{x.at+=k;x.items.forEach(i=>i.at+=k)};
   sc.forEach(x=>mv(x,at));mv(v.scenes[n],d);v.scenes.splice(n,0,...sc);v.seg.splice(at,0,...a.seg);
  }
 },
 /* The opening of a video (video/intro): the topic, then '@ plan', '@ why' and '@ test'. The old first lines become the start of the lesson. */
 videoIntro(txt){
  const heads={plan:"What we'll cover",why:'Why it matters',test:'How the exam tests it'},old=this.videos;this.videos={};this.video(txt);const add=this.videos;this.videos=old;
  for(const id in add){
   const v=old[id],a=add[id],d=a.seg.length,mv=x=>{x.at+=d;x.items.forEach(i=>i.at+=d)};
   v.seg[0].say=v.seg[0].say.replace("Hi, I'm Tick. ",'');
   const hook=v.seg.slice(0,v.scenes[1].at).map(s=>s.say).join(' ').match(/.+?[.?!]+(?=\s|$)/g).map(x=>x.trim());let big=hook.shift();
   while(hook.length&&!big.endsWith('?')&&(big+hook[0]).length<100)big+=' '+hook.shift();
   a.scenes.slice(1).forEach(s=>s.head=heads[s.type]);
   Object.assign(v.scenes[0],{type:'start',head:big});
   v.scenes.forEach(mv);v.scenes=[...a.scenes,...v.scenes];v.seg=[...a.seg,...v.seg];
  }
 },
 mod(id){return this.mods.find(m=>m.id===id)},
 /* 'far-g1~52' is version 52 of a changing simulation (content/gen.js) */
 sim(id){const[b,v]=id.split('~'),t=this.tbs.find(t=>t.id===b);return t&&v&&t.gen?{...t,...t.gen(+v),id}:t},
 rng(seed){let a=seed*2654435761>>>0;const r=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},i=(lo,hi,by=1)=>lo+by*Math.floor(r()*(Math.floor((hi-lo)/by)+1));return{i,pick:x=>x[i(0,x.length-1)],some(x,n){x=[...x];for(let k=x.length-1;k>0;k--){const j=i(0,k);[x[k],x[j]]=[x[j],x[k]]}return x.slice(0,n)}}},
 of(sec){return this.mods.filter(m=>m.sec===sec)}
};
function hash(s){let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])\*([^*\s][^*]*?)\*/g,'$1<i>$2</i>');
const isNum=s=>/^[(\-$€]*[\d,.]+[%)]*$/.test(s.replaceAll('**','').trim());
function table(rows){
 const c=rows.map(r=>r.replace(/^\||\|$/g,'').split('|').map(x=>x.trim())),h=c.shift();
 const num=h.map((_,i)=>{const v=c.map(r=>r[i]).filter(Boolean);return v.filter(isNum).length*2>v.length});
 return `<div class="scroll"><table><thead><tr>${h.map((x,i)=>`<th${num[i]?' class="num"':''}>${inline(x)}</th>`).join('')}</tr></thead><tbody>${c.map(r=>`<tr>${r.map((x,i)=>`<td${isNum(x)&&num[i]?' class="num"':''}>${inline(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
/* A journal entry: title // Dr Account 1,000 // Cr Account 1,000 // why. Credits are indented under the credit column. */
const entryLines=x=>{const[t,...r]=x.split(' // '),L=[],w=[];for(const l of r){const m=/^(Dr|Cr) (.+) ([\d,]+)$/.exec(l);m?L.push({dr:m[1]==='Dr',a:m[2],n:+m[3].replace(/,/g,'')}):w.push(l)}return{t,L,why:w.join(' ')}};
function entry(x){const e=entryLines(x),f=n=>n.toLocaleString('en-US');return`<div class="jent"><b>${inline(e.t)}</b><table><thead><tr><th>Account</th><th class="num">Debit</th><th class="num">Credit</th></tr></thead><tbody>${e.L.map(l=>`<tr><td${l.dr?'':' class="cr"'}>${inline(l.a)}</td><td class="num">${l.dr?f(l.n):''}</td><td class="num">${l.dr?'':f(l.n)}</td></tr>`).join('')}</tbody></table>${e.why?`<p>${inline(e.why)}</p>`:''}</div>`}
/* Lesson lines to HTML: # part, ## heading, * bullet, 1. step, | table, ! exam trap, ~ memory aid, $ worked example, J journal entry, JJ entries side by side, F formula, Q question to ask yourself, S source */
function lesson(lines){
 let out='',buf=[],kind='',part=0;
 /* bullets nest up to three deep: *, ** and *** */
 const nest=b=>{let h='',d=0;for(const[k,x]of b){const n=Math.min(k,d+1);if(n>d)h+='<ul>';else h+='</li>'+'</ul></li>'.repeat(d-n);h+=`<li>${inline(x)}`;d=n}return h+'</li></ul>'.repeat(d)};
 const flush=()=>{if(buf.length)out+=kind==='|'?table(buf):kind==='ul'?nest(buf):kind==='jj'?`<div class="pair">${buf.map(entry).join('')}</div>`:`<ol start="${buf[0].n}">${buf.map(x=>`<li>${inline(x.t)}${x.sub.length?`<ul>${x.sub.map(y=>`<li>${inline(y)}</li>`).join('')}</ul>`:''}</li>`).join('')}</ol>`;buf=[];kind=''};
 const push=(k,x)=>{if(kind!==k)flush();kind=k;buf.push(x)};
 for(const[i,l]of lines.entries()){
  if(l[0]==='|')push('|',l);
  else if(kind==='ol'&&l.startsWith('** '))buf.at(-1).sub.push(l.slice(3));
  else if(/^\*{1,3} /.test(l)){const d=l.indexOf(' ');push('ul',[d,l.slice(d+1)])}
  else if(l.startsWith('JJ '))push('jj',l.slice(3));
  else if(/^\d+\. /.test(l))push('ol',{n:parseInt(l),t:l.replace(/^\d+\. /,''),sub:[]});
  else{flush();
   if(l.startsWith('# '))out+=`<h2 tabindex="-1"><i>${++part}</i>${inline(l.slice(2))}</h2>`;
   else if(l.startsWith('## ')){if(l.slice(3)!==lines[i-1]?.slice(2))out+=`<h3 tabindex="-1">${inline(l.slice(3))}</h3>`}
   else if(l.startsWith('! '))out+=`<div class="note trap"><b>Exam trap</b><p>${inline(l.slice(2))}</p></div>`;
   else if(l.startsWith('~ '))out+=`<div class="note mem"><b>Memory aid</b><p>${inline(l.slice(2))}</p></div>`;
   else if(l.startsWith('$ '))out+=`<div class="note ex"><b>Worked example</b>${l.slice(2).split(' // ').map(x=>`<p>${inline(x)}</p>`).join('')}</div>`;
   else if(l.startsWith('J '))out+=entry(l.slice(2));
   else if(l.startsWith('F '))out+=`<p class="fml">${l.slice(2).split(' // ').map(x=>`<span>${inline(x)}</span>`).join('')}</p>`;
   else if(l.startsWith('Q '))out+=`<div class="note ask"><b>Ask yourself</b><p>${inline(l.slice(2))}</p></div>`;
   else if(l.startsWith('S '))out+=`<p class="src">Source: ${l.slice(2).split(' // ').map(x=>{const[t,u]=x.split(' | ');return u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`:esc(t)}).join(', ')}</p>`;
   else out+=`<p>${inline(l)}</p>`;}
 }
 flush();return out;
}
/* Small bar panels, one per name, all on one scale: title|labels|name:values;name:values */
function chart(b){
 const[h,x,g]=b.split('|'),lab=x.split(','),ser=g.split(';').map(s=>{const[n,v]=s.split(':');return{n,v:v.split(',').map(Number)}}),mx=Math.max(...ser.flatMap(s=>s.v)),p=10**Math.floor(Math.log10(mx)),top=[1,1.5,2,2.5,3,4,5,6,8,10].find(k=>k*p>=mx)*p,W=230,H=128,L=34,B=108,T=12,w=(W-L-6)/lab.length,y=v=>B-(B-T)*v/top;
 return`<figure class="chart"><figcaption>${esc(h)}</figcaption><div class="panels">${ser.map(s=>`<div><b>${esc(s.n)}</b><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`${s.n}: ${lab.map((l,i)=>l+' '+s.v[i]).join(', ')}`)}">${[0,.5,1].map(k=>`<line x1="${L}" x2="${W}" y1="${y(top*k)}" y2="${y(top*k)}"/><text x="${L-5}" y="${y(top*k)+4}" text-anchor="end">${+(top*k).toFixed(1)}</text>`).join('')}${s.v.map((v,i)=>{const X=L+6+i*w,b=Math.min(30,w-8),r=Math.min(4,B-y(v));return`<g><title>${esc(s.n)}, ${lab[i]}: ${v}</title><rect x="${X}" y="${T}" width="${w}" height="${B-T}" fill="transparent"/><path d="M${X+(w-b)/2} ${B}V${y(v)+r}q0-${r} ${r}-${r}h${b-2*r}q${r} 0 ${r} ${r}V${B}z"/><text x="${X+w/2}" y="${H-5}" text-anchor="middle">${lab[i]}</text></g>`}).join('')}</svg></div>`).join('')}</div><details><summary>Show the numbers</summary>${table([`|Name|${lab.join('|')}|`,...ser.map(s=>`|${s.n}|${s.v.join('|')}|`)])}</details></figure>`;
}
/* Exhibit text: paragraphs, tables and charts */
const exhibit=t=>t.split(/\n\n+/).map(b=>b.startsWith('@chart ')?chart(b.slice(7)):b[0]==='|'?table(b.split('\n')):`<p>${inline(b).replace(/\n/g,'<br>')}</p>`).join('');
const plain=lines=>lines.filter(l=>l[0]!=="|"&&!l.startsWith("S ")).map(l=>l.replace(/^(##? |\*{1,3} |! |~ |\$ |JJ? |F |Q |\d+\. )/,m=>({"J ":"Journal entry. ","JJ ":"Journal entry. ","! ":"Exam trap. ","~ ":"Memory aid. ","$ ":"Worked example. ","F ":"Formula. ","Q ":"Ask yourself: "}[m]||"")).replace(/\*\*?/g,"").replace(/ \/\/ /g,". "));
if(typeof module!=='undefined')module.exports={entryLines,esc,inline,lesson,exhibit,table,plain,hash};
