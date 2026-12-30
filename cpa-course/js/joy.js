/* Feedback and rewards. Points and patches are worked out from saved study history, so nothing extra is stored. */
const Joy={
 calm:()=>matchMedia('(prefers-reduced-motion:reduce)').matches,run:0,
 points(){let n=0;for(const d of Object.values(S.days))n+=d[0]*5+d[1]*5;for(const m of Object.values(S.mod))n+=m[0]?40:0;for(const s of Object.values(S.sim))n+=Math.round(s[0]*80);return n},
 CAMPS:['Trailhead','Foothills','Pine ridge','Base camp','Rock garden','High camp','Snow line','Ice bridge','Final ridge','Summit'],
 level(p=this.points()){const need=n=>60*n*(n+1),n=(()=>{let k=0;while(p>=need(k+1))k++;return k})();return{n:n+1,name:this.CAMPS[Math.min(n,9)],pct:100*(p-need(n))/(need(n+1)-need(n)),left:need(n+1)-p,p}},
 today(){return S.days[dkey()]?.[0]||0},goal:()=>getset('goal',20),
 patches(){const a=Object.values(S.days).reduce((x,d)=>x+d[0],0),r=Object.values(S.mod).filter(m=>m[0]).length,k=Object.values(S.card).filter(c=>c[0]>=3).length,sm=Object.values(S.sim).filter(s=>s[0]>=.75).length,ex=Object.values(S.exams),st=streak();
  return[['First steps','Read a lesson',r>=1,'course','FAR'],['Front row','Watch 5 videos',Object.values(S.vid).filter(v=>v[0]).length>=5,'watch','REG'],['Warmed up','25 answers',a>=25,'practice','AUD'],['Hat trick','3-day streak',st>=3,'flame','BAR'],['Week on the wall','7-day streak',st>=7,'flame','TCP'],['Centurion','100 answers',a>=100,'bolt','REG'],['Pack mule','500 answers',a>=500,'bolt','ISC'],['Steel trap','25 cards learned',k>=25,'cards','AUD'],['Paper trail','3 simulations at 75%',sm>=3,'sims','FAR'],['Test pilot','Finish a practice exam',ex.length>=1,'exam','BAR'],['View from the top','75% on a half or full exam',ex.some(e=>e[0].size!=='mini'&&e[0].score>=75),'home','REG']]},
 mark(){local.set('tt-joy',{l:this.level().n,b:this.patches().filter(x=>x[2]).map(x=>x[0])})},
 check(){const o=local.get('tt-joy')||{l:1,b:[]},l=this.level(),b=this.patches().filter(x=>x[2]);
  for(const x of b)if(!o.b.includes(x[0]))this.toast(`${Art.patch(1,x[3],x[4])}<span><b>New patch: ${x[0]}</b>${x[1]}</span>`);
  if(l.n>o.l){this.toast(`${Art.goat('happy')}<span><b>You reached ${l.name}</b>Level ${l.n}</span>`);this.confetti()}
  this.mark()},
 q:[],
 toast(h){this.q.push(h);if(this.q.length===1)this.next()},
 next(){if(!this.q.length)return;let t=document.getElementById('toasts');if(!t){t=document.createElement('div');t.id='toasts';t.setAttribute('role','status');document.body.append(t)}t.innerHTML=`<div class="toast">${this.q[0]}</div>`;setTimeout(()=>{t.innerHTML='';this.q.shift();this.next()},2600)},
 confetti(n=70){if(this.calm()||!document.body.animate||document.querySelector('.confetti'))return;const c=['#ff8364','#4cc3f0','#46c98b','#ffc93c','#b19cff','#ff8cbc'],w=document.createElement('div');w.className='confetti';document.body.append(w);
  for(let i=0;i<n;i++){const s=document.createElement('i'),x=Math.random()*100;s.style.cssText=`left:${x}%;background:${c[i%6]};border-radius:${i%3?2:9}px`;w.append(s);s.animate([{transform:'translateY(-20px) rotate(0)'},{transform:`translate(${(Math.random()-.5)*220}px,${innerHeight+40}px) rotate(${Math.random()*1400-700}deg)`}],{duration:1500+Math.random()*1400,delay:Math.random()*350,easing:'cubic-bezier(.2,.5,.6,1)',fill:'both'})}
  setTimeout(()=>w.remove(),3400)},
 note(f){if(!getset('sound',0))return;try{const a=this.a=this.a||new AudioContext();a.resume();f.forEach((h,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.09;o.type='triangle';o.frequency.value=h;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.13,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+.28);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.3)})}catch{}},
 answer(ok){this.run=ok?this.run+1:0;this.note(ok?[523,659,784+Math.min(this.run,6)*40]:[262,220]);this.check()},
 finish(p){if(p>=.8){this.confetti(110);this.note([523,659,784,1047])}this.check()},
 say(ok){const g=['Nailed it','Solid footing','That is the one','Clean work','Up you go'],b=['Not quite','Close, look again','Tricky one','Good one to learn'];return ok?(this.run>=3?`${this.run} in a row!`:g[Math.floor(Math.random()*g.length)]):b[Math.floor(Math.random()*b.length)]}
};
/* Every screen that starts with a plain title gets a coloured banner */
const HUE={course:'AUD',practice:'FAR',sims:'ISC',cards:'TCP',exam:'BAR',planner:'REG',community:'TCP',reference:'AUD',find:'AUD',account:'BAR',rules:'AUD',moderate:'FAR'};
const hue=()=>{const h=location.hash.slice(1),m=h.match(/^(?:s|m|g|o|sim)-([a-z]{3})/);return m?m[1].toUpperCase():h==='course'||h==='blueprint'||h==='outline'||h==='sims'?curSec():HUE[h]||'AUD'};
const banner=()=>{const h=main.querySelector(':scope>h1');main.style.setProperty('--sec',`var(--${hue()})`);const sel=main.querySelector('.tabs [aria-selected=true],.stepbar [aria-current],.secbar [aria-current]');if(sel){const b=sel.closest('ol,nav,.tabs');b.scrollLeft=sel.offsetLeft-b.offsetLeft-30}if(!h)return;const t=document.createElement('header'),d=document.createElement('div');t.className='top';h.before(t);const c=main.querySelector(':scope>.crumb');if(c&&c.nextElementSibling===t)d.append(c);let n=t.nextElementSibling.nextElementSibling;d.append(h);if(n&&n.matches('.lead,.meta'))d.append(n);t.append(d);t.insertAdjacentHTML('beforeend',Art.goat())};
