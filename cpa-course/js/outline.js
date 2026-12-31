/* Study outline: the whole exam in short topics, each tied to its lessons, videos, questions, simulations and cards. Text is in content/outline. */
const outLink=(sec,t)=>`#o-${sec.toLowerCase()}-${t.k}`;
const outOf=id=>(COURSE.outlines[COURSE.mod(id).sec]||[]).filter(t=>t.mods.includes(id));
/* What else in the course covers a topic */
function outTies(t){
 const s=topicStat(t),ms=t.mods.map(m=>COURSE.mod(m)),sm=COURSE.tbs.filter(x=>t.mods.includes(x.mod)),two=ms.length>1,cy=COURSE.cycles.filter(c=>c.id===COURSE.cycleOf[t.id]),sec=COURSE.mod(t.mods[0]).sec,R=COURSE.reading[sec],pg=R?.p[t.k],rd=pg&&R;
 const li=(ic,h,b,x)=>`<li><a href="${h}">${Art.icon(ic)}<span><b>${b}</b><small>${x}</small></span></a></li>`;
 return`<ul class="ties">${ms.map(m=>li('watch',stepLink(m,'watch'),'Watch the video',`${esc(m.title)}, ${vidLen(m.id)} min`)+li('read',stepLink(m,'read'),'Read the full lesson',esc(m.title))).join('')}<li><button data-t="${t.id}">${Art.icon('practice')}<span><b>Practice ${Math.min(10,s.n)} questions</b><small>${s.seen?`${s.ok} of ${s.n} right so far`:`${s.n} on this topic`}</small></span></button></li>${sm.length?li('sims',stepLink(COURSE.mod(sm[0].mod),'sim'),'Try a simulation',`${sm.length} ${two?'in these lessons':'in this lesson'}`):''}${cy.length?li('sims','#sim-'+cy[0].id,cy[0].calc?'Work it out, step by step':'Record it, entry by entry',`${esc(cy[0].title.split(':')[0])}, ${cycN(cy[0])} ${cy[0].calc?'steps':'entries'}`):''}${li('cards',stepLink(ms[0],'card'),'Learn the flashcards',esc(ms[0].title))}${rd?`<li><a href="${rd.url+pg}" target="_blank" rel="noopener">${Art.icon('read')}<span><b>More reading: page ${pg}</b><small>${esc(rd.name)}. Opens another website.</small></span></a></li>`:''}</ul>${rd?`<p class="hint">The textbook belongs to its own authors, and we have no link with them. ${sec==='REG'||sec==='TCP'?'Where its figures differ from ours, the ones here follow the tax code and the IRS figures for 2026.':sec==='AUD'?'Where it differs from ours, the text here follows the standards now in force, such as quality management and SAS 149 on group audits.':sec==='ISC'?'Where it differs from ours, the text here follows the versions now in use, such as NIST CSF 2.0 and PCI DSS 4.0.1.':'Where it differs from ours, the text here follows the standards now in force, such as GASB 103 on government reports.'}</p>`:''}`;
}
function Outline(sec,k){
 const has=COURSE.order.filter(s=>COURSE.outlines[s]);if(!has.includes(sec))sec=has[0];
 const L=COURSE.outlines[sec],i=L.findIndex(t=>t.k===k),t=L[i],low=sec.toLowerCase(),st=x=>topicStat(x);
 const wire=()=>main.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>startSet({sec,topic:b.dataset.t,n:10,filter:'all'}));
 if(!t){
  const d=L.filter(x=>st(x).done).length;let n=0;
  main.innerHTML=`<h1>${sec} study outline</h1><p class="lead">All of ${sec} in ${L.length} short topics. Every rule has a small example under it, and every topic leads to its video, lesson, questions and simulations.</p>
  <div class="resume2"><span>${Art.ring(100*d/L.length,d+'')}</span><p><small>Your progress</small><b>${d} of ${L.length} topics solid</b><small>A topic counts after 5 or more answers with at least 80% right the last time you saw them.</small></p></div>
  ${COURSE.areas[sec].map(a=>`<h2><small>Area ${ROMAN[a.n]}, ${a.w.replace('-',' to ')}% of the score</small>${esc(a.t)}</h2><ol class="olist">${L.filter(x=>x.area===a.n).map(x=>{const s=st(x);return`<li><a href="${outLink(sec,x)}"><span class="onum${s.done?' on':''}">${++n&&s.done?Art.icon('tick'):n}</span><span><b>${esc(x.t)}</b><small>${esc(x.what)}</small></span></a></li>`}).join('')}</ol>`).join('')}
  <p class="hint">Use it three ways: read a topic before its lesson to see the shape, after it to check yourself, and all of them again in your last two weeks.${has.length<COURSE.order.length?` The outline covers ${has.join(', ')} so far. For the other exams, use the <a href="#blueprint">exam guide</a>.`:''}</p>`;return;
 }
 const hs=t.body.filter(l=>l.startsWith('## ')).map(l=>l.slice(3)),p=L[i-1],x=L[i+1];
 main.innerHTML=`<p class="crumb"><a href="#o-${low}">${sec} study outline</a> / Topic ${i+1} of ${L.length}</p><h1>${esc(t.t)}</h1><p class="lead">${esc(t.what)}</p>
 <nav class="toc gtoc" aria-label="In this topic"><b>In this topic</b><div>${hs.map((h,n)=>`<button data-j="oh${n}">${inline(h)}</button>`).join('')}</div></nav>
 <article class="lesson outl">${lesson(t.body)}</article>
 <section><h2>Now lock it in</h2>${outTies(t)}</section>
 <nav class="pager">${p?`<a class="btn ghost" href="${outLink(sec,p)}">Previous: ${esc(p.t)}</a>`:''}<span class="grow"></span>${x?`<a class="btn" href="${outLink(sec,x)}">Next: ${esc(x.t)}</a>`:`<a class="btn" href="#exam">Take a practice exam</a>`}</nav>`;
 main.querySelectorAll('.outl h3').forEach((h,n)=>h.id='oh'+n);jumps(main);wire();
}
