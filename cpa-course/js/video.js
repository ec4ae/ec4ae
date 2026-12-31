/* Lesson videos: scenes drawn on the page in step with a narration file (video/<module>.mp3).
   Start times come from video/times.js. With no sound file the same scenes play silently with captions. */
const VI={doc:'M6 3h8l4 4v14H6zM9 12h6M9 16h6',x:'M6 6l12 12M18 6L6 18',check:'M5 13l5 5L20 7',factory:'M3 21V10l6 4v-4l6 4V5h4v16zM8 17h.1M12 17h.1M16 17h.1',tag:'M4 4h8l8 8-8 8-8-8zM8 8h.1',clock:'M12 3a9 9 0 1 0 .1 0M12 7v5l3 3',bank:'M3 9l9-6 9 6zM5 12v6M10 12v6M14 12v6M19 12v6M3 21h18',person:'M12 4a4 4 0 1 0 .1 0M4 21c0-5 3-8 8-8s8 3 8 8',people:'M9 5a3 3 0 1 0 .1 0M3 20c0-5 2-7 6-7s6 2 6 7M16 6a2.500 2.500 0 1 1 1 5M18 13c2 1 3 3 3 6',hammer:'M4 20l9-9M10 6l8 8 3-3-8-8z',eye:'M2 12c4-7 16-7 20 0-4 7-16 7-20 0zM12 9a3 3 0 1 0 .1 0',globe:'M12 3a9 9 0 1 0 .1 0M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18',swap:'M4 8h15l-4-4M20 16H5l4 4',truck:'M2 6h12v10H2zM14 10h4l4 3v3h-8M6 16a2 2 0 1 0 .1 0M18 16a2 2 0 1 0 .1 0',house:'M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6',box:'M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9',star:'M12 3l3 6 6 1-4.500 4 1 6.500L12 17l-5.500 3.500 1-6.500L3 10l6-1z',building:'M5 21V3h14v18zM9 7h.1M15 7h.1M9 11h.1M15 11h.1M10 21v-5h4v5',chart:'M4 4v16h16M8 16v-4M12 16V8M16 16v-6',up:'M12 20V4M5 11l7-7 7 7',down:'M12 4v16M5 13l7 7 7-7',scale:'M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z',warn:'M12 3L2 20h20zM12 10v4M12 17h.1',phone:'M7 2h10v20H7zM11 19h2',link:'M10 14a4 4 0 0 1 0-6l3-3a4 4 0 0 1 6 6l-2 2M14 10a4 4 0 0 1 0 6l-3 3a4 4 0 0 1-6-6l2-2',plus:'M12 5v14M5 12h14',cash:'M2 6h20v12H2zM12 9a3 3 0 1 0 .1 0M5 9v.1M19 15v.1',lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',pen:'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4',shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',search:'M10 4a6 6 0 1 0 .1 0M15 15l6 6',flag:'M5 21V4h13l-3 4 3 4H5',key:'M8 12a4 4 0 1 0 .1 0M11 14l9-9M17 8l3 3',crown:'M3 19h18M4 16L2 7l6 5 4-8 4 8 6-5-2 9z',robot:'M5 9h14v10H5zM12 9V5M12 4h.1M9 13v1M15 13v1M10 17h4',calendar:'M4 6h16v14H4zM4 11h16M8 3v5M16 3v5',heart:'M12 20C4 14 2 10 4 6.500S10 4 12 8c2-4 6-5 8-1.500S20 14 12 20z',gift:'M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C9 9 6 7 8 4.500S12 6 12 9c0-3 2-7 4-4.500S15 9 12 9',car:'M3 16v-4l2-5h12l4 5v4zM7 16a2 2 0 1 0 .1 0M17 16a2 2 0 1 0 .1 0M4 12h16',server:'M4 4h16v7H4zM4 13h16v7H4zM8 7.500h.1M8 16.500h.1',bug:'M12 7a5 5 0 0 0-5 5v3a5 5 0 0 0 10 0v-3a5 5 0 0 0-5-5zM9 7L7 4M15 7l2-3M7 12H3M21 12h-4M7 17l-3 2M17 17l3 2M12 7v13',play:'M8 5l11 7-11 7z',pause:'M8 5v14M16 5v14',full:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',cc:'M3 5h18v14H3zM11 10a2 2 0 1 0 0 4M17 10a2 2 0 1 0 0 4',back:'M11 6l-7 6 7 6zM20 6l-7 6 7 6z'};
const vic=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${VI[k]}"/></svg>`;
const mmss=s=>{s=Math.max(0,Math.floor(s));return`${Math.floor(s/60)}:${pad(s%60)}`};
const vidLen=id=>VTIMES[id]?mmss(VTIMES[id].d):'';
/* Modules with an "Exam focus" part cover the topics that come up most */
const hot=id=>!!COURSE.videos[id]?.scenes.some(s=>s.type==='part'&&s.head==='Exam focus');
const keyList=(v,f)=>v.scenes.filter(f).flatMap(s=>s.items.filter(x=>x.c[0])).map(x=>`<li><b>${inline(x.c[0])}</b>${x.c[1]?`<span>${inline(x.c[1])}</span>`:''}</li>`).join('');
const vidTitle=(v,s)=>s.type==='title'?'What this topic is':s.type==='start'?'Part one: the big idea':s.head;

/* One scene as HTML. Every item keeps its place from the start and fades in when it is spoken about. */
function sceneHTML(v,s){
 const m=COURSE.mod(v.id),I=(it,i,h,tag='li',cls='')=>`<${tag} class="vi ${cls}" data-i="${i}">${h}</${tag}>`,h=`<h3>${inline(s.head)}</h3>`,it=s.items,c=(x,n)=>inline(x.c[n]||'');
 const blob=(x,n)=>x.ic?`<i class="vb">${vic(x.ic)}</i>`:x.c.length>1&&/^[A-Z](, [A-Z])?$/.test(x.c[0])?`<i class="vb">${x.c[0]}</i>`:n?`<i class="vb">${n}</i>`:'<i class="vdot"></i>';
 const text=x=>{const l=!x.ic&&x.c.length>1&&/^[A-Z](, [A-Z])?$/.test(x.c[0]);return l?`<span><b>${c(x,1)}</b></span>`:`<span><b>${c(x,0)}</b>${x.c[1]?`<small>${c(x,1)}</small>`:''}</span>`};
 if(s.type==='title')return`<p class="vsec">${m.sec}</p><h2>${esc(m.title)}</h2>`;
 if(s.type==='start')return`<p class="vtag">Part one</p>${h}`;
 if(s.type==='part')return`<p class="vtag">Part ${['two','three','four','five'][v.scenes.filter(x=>x.type==='part').indexOf(s)]}</p>${h}<ol class="vl">${it.map((x,i)=>I(x,i,blob(x,i+1)+text(x))).join('')}</ol>`;
 if(['list','recap','why','test'].includes(s.type))return h+`<ul class="vl${s.type!=='recap'&&it.length<4&&it.every(x=>x.ic)?' cards':it.length>4?' two':''}">${it.map((x,i)=>I(x,i,(s.type==='recap'?`<i class="vb">${vic('check')}</i>`:blob(x))+text(x))).join('')}</ul>`;
 if(s.type==='steps'||s.type==='plan')return h+`<ol class="vl${it.length>4?' two':''}">${it.map((x,i)=>I(x,i,blob(x,i+1)+text(x))).join('')}</ol>`;
 if(s.type==='flow')return h+`<ol class="vflow${it.length>4?" long":""}">${it.map((x,i)=>I(x,i,`<b>${c(x,0)}</b>`)).join('')}</ol>`;
 if(s.type==='vs'||s.type==='table')return h+`<table class="v${s.type}${it.length>4?' tight':''}">${it.map((x,i)=>I(x,i,x.c.map((_,n)=>`<${i?'td':'th'}>${c(x,n)}</${i?'td':'th'}>`).join(''),'tr',i?'':'hd')).join('')}</table>`;
 if(s.type==='math')return h+`<ul class="vmath">${it.map((x,i)=>I(x,i,`<span>${c(x,0)}</span><b>${c(x,1)}</b>`,'li',x.k==='='?'tot':'')).join('')}</ul>`;
 if(s.type==='je')return h+`<ul class="vmath">${it.map((x,i)=>I(x,i,`<span>${c(x,0).replace(/^(Dr|Cr) /,'')}</span><b>${c(x,1)}</b>`,'li',x.c[0].startsWith('Cr')?'cr':'dr')).join('')}</ul>`;
 if(s.type==='trap')return`<p class="vtag">${vic('warn')}Exam trap</p>${h}<ul class="vplain">${it.map((x,i)=>I(x,i,`<b>${c(x,0)}</b>${x.c[1]?`<small>${c(x,1)}</small>`:''}`)).join('')}</ul>`;
 return`<p class="vtag">Pause and think</p><ul class="vplain">${it.map((x,i)=>I(x,i,`<b>${c(x,0)}</b>`,'li',x.k==='+'?'ans':'')).join('')}</ul><span class="vcount" hidden></span>`;
}
const Video={cur:null,stop(){this.cur?.stop();this.cur=null}};
function Player(el,id,o={}){
 Video.stop();
 const v=COURSE.videos[id],T=VTIMES[id],m=COURSE.mod(id),D=T.d,rates=[.75,1,1.25,1.5,2];
 let t=local.get('tt-vid')?.[id]||0,on=false,rate=local.get('tt-rate')||1,cc=local.get('tt-cc')??true,sc=-1,raf=0,silent=false,last=0,audio=null,marked=!!S.vid[id]?.[0],kept=0;if(t>D-4)t=0;
 /* Captions: sentences cut to short lines, each shown for its share of the spoken line */
 const caps=v.seg.map(s=>{if(!s.say)return[];const out=[];for(const x of s.say.match(/[^.?!:]+[.?!:]*(\s|$)|.+$/g)){const p=out.at(-1);if(p&&(p+x).length<76)out[out.length-1]+=x;else out.push(x)}return out});
 const chap=v.scenes.map(s=>T.t[s.at]);chap[0]=0;
 el.innerHTML=`<div class="vid ${m.sec}" tabindex="-1"><div class="stage"><div class="scene"></div><div class="host">${Art.goat()}</div><button class="vplay" aria-label="Play video">${vic('play')}</button><div class="vend" hidden></div></div><p class="cap" aria-hidden="true"></p><div class="vbar"><button id="vp" aria-label="Play">${vic('play')}</button><button id="vb" aria-label="Back 10 seconds" title="Back 10 seconds">${vic('back')}</button><div class="vseek"><input type="range" min="0" max="${D}" step="0.1" value="${t}" aria-label="Position in video">${chap.slice(1).map(c=>`<i style="left:${100*c/D}%"></i>`).join('')}</div><span class="vt"></span><button id="vr" aria-label="Playback speed"></button><button id="vc" aria-label="Captions" aria-pressed="${cc}">${vic('cc')}</button><button id="vf" aria-label="Full screen">${vic('full')}</button></div></div>`;
 const q=s=>el.querySelector(s),box=q('.vid'),scene=q('.scene'),cap=q('.cap'),seek=q('.vseek input'),btn=q('#vp'),big=q('.vplay'),end=q('.vend'),vt=q('.vt');
 const segAt=x=>{let k=0;while(k+1<T.t.length&&T.t[k+1]<=x)k++;return k};
 const paint=()=>{
  const k=segAt(t),from=T.t[k],len=(T.t[k+1]??D)-from;let n=v.scenes.length-1;while(n&&v.scenes[n].at>k)n--;
  const s=v.scenes[n];if(n!==sc){sc=n;scene.className='scene s-'+s.type;q('.stage').dataset.type=s.type;scene.innerHTML=sceneHTML(v,s);q('.host .goat').setAttribute('class','goat'+(s.type==='trap'?' sad':s.type==='recap'?' happy':''));el.querySelectorAll('[data-ch]').forEach(b=>b.toggleAttribute('data-on',+b.dataset.ch===n));document.querySelectorAll('[data-ch]').forEach(b=>+b.dataset.ch===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}
  let now=-1;s.items.forEach((x,i)=>{const vis=x.at<k||x.at===k&&t>=from+(x.n/x.of)*len*.8;scene.querySelector(`[data-i="${i}"]`).classList.toggle('on',vis);if(vis)now=i});
  scene.querySelectorAll('.vi').forEach(e=>e.classList.toggle('now',+e.dataset.i===now));
  const cnt=scene.querySelector('.vcount');if(cnt){const w=v.seg[k].pause;cnt.hidden=!w;if(w)cnt.textContent=Math.max(1,Math.ceil(from+w-t))}
  const c=caps[k];let line='';if(c.length){const tot=c.reduce((a,x)=>a+x.length,0);let p=Math.min(.999,(t-from)/Math.max(.1,len-.4))*tot;for(const x of c){line=x;if(p<x.length)break;p-=x.length}}
  if(cap.textContent!==line)cap.textContent=line;cap.hidden=!cc;
  if(document.activeElement!==seek||on)seek.value=t;seek.style.setProperty('--p',100*t/D+'%');seek.setAttribute('aria-valuetext',`${mmss(t)} of ${mmss(D)}`);vt.textContent=`${mmss(t)} / ${mmss(D)}`;
 };
 const ui=()=>{btn.innerHTML=vic(on?'pause':'play');btn.setAttribute('aria-label',on?'Pause':'Play');big.hidden=on||!end.hidden;box.classList.toggle('playing',on);q('#vr').textContent=rate+'x'};
 const keep=()=>{const a=local.get('tt-vid')||{};a[id]=Math.round(t);local.set('tt-vid',a)};
 const loop=()=>{if(!on)return;if(!el.isConnected)return self.stop();const n=performance.now();if(silent)t+=(n-last)/1000*rate;else t=audio.currentTime;last=n;if(!marked&&t>D*.9){marked=true;put('vid',id,[1]);o.done?.()}if(n-kept>4000){kept=n;keep()}if(t>=D-.05||(!silent&&audio.ended)){t=D;paint();return finish()}paint();raf=requestAnimationFrame(loop)};
 const mute=()=>{if(silent)return;silent=true;last=performance.now();q('.vt').title='Sound is not available, so this plays with captions';cc=true;q('#vc').setAttribute('aria-pressed',true)};
 const play=()=>{end.hidden=true;box.scrollIntoView({block:'nearest'});if(t>=D-.1)t=0;if(!audio&&!silent){audio=new Audio(`video/${id}.mp3`);audio.preload='auto';audio.onerror=mute}
  on=true;last=performance.now();ui();if(!silent){audio.playbackRate=rate;if(Math.abs(audio.currentTime-t)>.3)audio.currentTime=t;audio.play().catch(e=>{if(e.name==='NotAllowedError'){pause()}else if(e.name!=='AbortError')mute()})}cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};
 const pause=()=>{on=false;audio?.pause();cancelAnimationFrame(raf);keep();ui()};
 const go=x=>{t=Math.max(0,Math.min(D-.2,x));end.hidden=true;if(audio&&!silent)audio.currentTime=t;paint();keep();ui()};
 const finish=()=>{pause();t=D;const a=local.get('tt-vid')||{};delete a[id];local.set('tt-vid',a);end.innerHTML=`<b>${o.end||'Got it? Now make it stick.'}</b><div class="row mid">${o.next?`<button class="btn" id="vn">${o.next[0]}</button>`:''}<button class="btn ghost" id="va">Watch again</button></div>`;end.hidden=false;ui();if(o.next)q('#vn').onclick=()=>{leave();o.next[1]()};q('#va').onclick=()=>{go(0);play()}};
 const leave=()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});box.classList.remove('full')};
 const self={stop(){on=false;cancelAnimationFrame(raf);if(audio){audio.pause();audio.removeAttribute('src');audio.load();audio=null}document.removeEventListener('keydown',key);if(t<D)keep();leave()},go,play,get t(){return t},get on(){return on},get silent(){return silent}};
 const key=e=>{if(!el.isConnected)return self.stop();if(e.metaKey||e.ctrlKey||e.altKey||/TEXTAREA|SELECT/.test(e.target.tagName)||e.target.tagName==='INPUT'&&e.target!==seek||document.querySelector('aside.tool:not([hidden])'))return;const k=e.key;
  if(k===' '&&(e.target.tagName!=='BUTTON'||box.contains(e.target))||k==='k'){e.preventDefault();on?pause():play()}else if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();go(t+(k==='ArrowLeft'?-5:5))}else if(k==='f')full();else if(k==='c')q('#vc').click();else if(k==='Escape')leave()};
 const full=()=>{if(document.fullscreenElement||box.classList.contains('full'))return leave();if(box.requestFullscreen)box.requestFullscreen().catch(()=>box.classList.add('full'));else box.classList.add('full')};
 btn.onclick=big.onclick=()=>on?pause():play();q('.stage').onclick=e=>{if(!e.target.closest('button'))on?pause():play()};
 q('#vb').onclick=()=>go(t-10);seek.oninput=()=>go(+seek.value);q('#vf').onclick=full;
 q('#vr').onclick=()=>{rate=rates[(rates.indexOf(rate)+1)%rates.length];local.set('tt-rate',rate);if(audio)audio.playbackRate=rate;ui()};
 q('#vc').onclick=()=>{cc=!cc;local.set('tt-cc',cc);q('#vc').setAttribute('aria-pressed',cc);paint()};
 document.addEventListener('keydown',key);Video.cur=self;paint();ui();return self;
}
/* Player with its chapter list and the words underneath */
function VideoBox(el,id,o){
 const v=COURSE.videos[id],T=VTIMES[id];
 el.innerHTML=`<div class="vwrap"><div id="vbox"></div><nav class="chaps" aria-label="Video chapters"><b>In this video</b>${v.scenes.map((s,i)=>`<button data-ch="${i}"><span>${inline(s.type==='quiz'?'Pause and think':vidTitle(v,s))}</span><small>${mmss(i?T.t[s.at]:0)}</small></button>`).join('')}</nav><section class="keys2"><h2>Key things to remember${hot(id)?' <span class="tag">Heavily tested</span>':''}</h2><ul>${keyList(v,s=>s.type==='recap'||s.type==='list'&&s.head==='Know these cold')}</ul>${v.scenes.some(s=>s.type==='trap')?`<h3>Traps to avoid</h3><ul class="tr">${keyList(v,s=>s.type==='trap')}</ul>`:''}</section></div><details class="words"><summary>Read the words instead</summary>${v.scenes.map((s,i)=>`<h3>${inline(vidTitle(v,s))}</h3><p>${v.seg.slice(s.at,v.scenes[i+1]?.at).filter(x=>x.say).map(x=>inline(x.say)).join(' ')}</p>`).join('')}</details>`;
 const p=Player(el.querySelector('#vbox'),id,o);
 el.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{const i=+b.dataset.ch;p.go(i?T.t[v.scenes[i].at]:0);p.play();el.querySelector('.vid').scrollIntoView({block:'nearest'})});
 return p;
}
