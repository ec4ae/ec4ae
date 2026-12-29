/* Live class payments, end to end, with a stand-in for Stripe. Needs a throwaway Postgres database that has schema.sql and classes.sql:
   DB=postgres://postgres@localhost:5544/t9 node test/classes.test.mjs   (uses the "pg" package) */
import assert from 'node:assert';import crypto from 'node:crypto';import{createRequire}from'node:module';import{pathToFileURL}from'node:url';
import{make}from'../supabase/functions/classes/core.js';
const require=createRequire(process.env.PG_FROM?pathToFileURL(process.env.PG_FROM+'/x.js'):import.meta.url),{Pool}=require('pg'),db=new Pool({connectionString:process.env.DB});
const q=(s,a)=>db.query(s,a).then(r=>r.rows),HOOK='whsec_test';
async function call(role,uid,fn,args={}){const c=await db.connect();try{await c.query('begin');await c.query(`select set_config('request.jwt.claim.sub',$1,true)`,[uid||'']);await c.query('set local role '+role);const k=Object.keys(args),r=await c.query(`select public.${fn}(${k.map((x,i)=>`"${x}"=>$${i+1}`)}) r`,k.map(x=>args[x]));await c.query('commit');return r.rows[0].r===''?null:r.rows[0].r}catch(e){await c.query('rollback');throw Object.assign(e,e.code==='P0001'?{say:e.message}:{})}finally{c.release()}}
const as=(u,fn,a)=>call('authenticated',u,fn,a),fails=async(p,re)=>{try{await p}catch(e){assert.match(e.message,re);return}assert.fail('should have failed: '+re)};
// The stand-in keeps accounts, sessions, payments, refunds and transfers, and honours idempotency keys
const st={n:0,acct:{},cs:{},pi:{},refunds:[],transfers:[],keys:{},down:false,failRefund:false};
const http=async(url,o)=>{
 const p=new URL(url).pathname.slice(4).split('/'),b=Object.fromEntries(new URLSearchParams(o.body||'')),R=(x,s=200)=>new Response(JSON.stringify(x),{status:s}),id=x=>x+'_'+(++st.n),key=o.headers['idempotency-key'];
 if(st.down)return R({error:{message:'down'}},500);if(key&&st.keys[key])return R(st.keys[key]);const keep=x=>{if(key)st.keys[key]=x;return R(x)};
 if(p[0]==='accounts'){if(p[1])return R(st.acct[p[1]]);assert.equal(b['controller[losses][payments]'],'application');const a={id:id('acct'),capabilities:{transfers:'inactive'}};st.acct[a.id]=a;return keep(a)}
 if(p[0]==='account_links')return R({url:'https://connect.stripe.com/x'});
 if(p[0]==='checkout'){if(p[3]==='expire'){if(st.cs[p[2]].status!=='open')return R({error:{code:'x'}},400);st.cs[p[2]].status='expired';return R({})}if(p[2])return R(st.cs[p[2]]);const s={id:id('cs'),status:'open',amount_total:+b['line_items[0][price_data][unit_amount]'],metadata:{seat:b['metadata[seat]']},url:'https://checkout.stripe.com/'+st.n,expires_at:+b.expires_at};assert(s.expires_at-Date.now()/1e3>=1800);st.cs[s.id]=s;return keep(s)}
 if(p[0]==='refunds'){const x=st.pi[b.payment_intent];if(st.failRefund)return R({error:{message:'no'}},500);if(x.refunded)return R({error:{code:'charge_already_refunded'}},400);x.refunded=true;st.refunds.push(x.id);return keep({id:id('re')})}
 if(p[0]==='payment_intents'){const x=st.pi[p[1]];return R({id:x.id,latest_charge:{id:'ch_'+x.id,refunded:!!x.refunded,amount_refunded:x.refunded?x.amount:0,disputed:!!x.disputed}})}
 if(p[0]==='transfers'){const t={id:id('tr'),...b};st.transfers.push(t);return keep(t)}
 throw new Error('unexpected '+url);
};
let who=null;const H=make({site:'https://site.example/cpa/',stripeKey:'sk_test',hook:HOOK,http,rpc:(n,a)=>call('service_role','',n,a),userOf:async t=>t||null});
const act=async(u,b)=>{const r=await H(new Request('https://f/',{method:'POST',headers:u?{authorization:'Bearer '+u}:{},body:JSON.stringify(b)})),j=await r.json();if(!r.ok)throw new Error(j.message);return j};
const sign=(raw,t=Math.floor(Date.now()/1e3),k=HOOK)=>`t=${t},v1=${crypto.createHmac('sha256',k).update(t+'.'+raw).digest('hex')}`;
const hook=async(type,object,sig)=>{const raw=JSON.stringify({type,data:{object}});return(await H(new Request('https://f/',{method:'POST',headers:{'stripe-signature':sig?sig(raw):sign(raw)},body:raw}))).status};
const pay=async url=>{const s=Object.values(st.cs).find(x=>x.url===url);s.status='complete';s.payment_status='paid';s.payment_intent='pi_'+(++st.n);st.pi[s.payment_intent]={id:s.payment_intent,amount:s.amount_total};return s};
console.error=()=>{};

const[T,A,B,C,M]=(await q("insert into auth.users(id,email) select gen_random_uuid(),'c'||n||'-'||gen_random_uuid()||'@x.co' from generate_series(1,5) n returning id")).map(x=>x.id),tag=T.slice(0,4);
for(const[u,n]of[[T,'Tea'],[A,'Ana'],[B,'Bob'],[C,'Cat'],[M,'Mod']])await as(u,'tt_name',{n:n+' '+tag}).catch(async()=>q('insert into tt.profiles(uid,name) values($1,$2) on conflict do nothing',[u,n+' '+tag]));
await q("update tt.profiles set role='mod' where uid=$1",[M]);
const hrs=h=>Date.now()+h*36e5,cls=(o={})=>({title:'Bonds in one evening',about:'We work ten bond questions together, step by step, with time for yours.',sec:'FAR',when:hrs(72),mins:90,cents:2000,seats:2,link:'https://meet.example/secret',...o});

// Becoming a teacher
await fails(as(T,'tt_class_add',{item:cls()}),/approve/);await fails(act(T,{do:'setup'}),/approve/);
await as(T,'tt_teach_ask',{bio:'I passed all four sections and I have tutored for six years.',proof:'License 12345 in Ohio'});
await fails(as(T,'tt_teacher_set',{who:T,good:true}),/Moderators/);await fails(as(A,'tt_class_queue'),/Moderators/);
assert((await as(M,'tt_class_queue')).teachers.some(x=>x.uid===T));await as(M,'tt_teacher_set',{who:T,good:true});
await fails(as(T,'tt_class_add',{item:cls()}),/payouts/);
assert.match((await act(T,{do:'setup'})).url,/connect/);await act(T,{do:'setup'});assert.equal(Object.keys(st.acct).length,1);
assert.equal((await act(T,{do:'check'})).ready,false);Object.values(st.acct)[0].capabilities.transfers='active';assert.equal((await act(T,{do:'check'})).ready,true);
await fails(as(T,'tt_class_add',{item:cls({cents:500})}),/costs/);await fails(as(T,'tt_class_add',{item:cls({link:'javascript:x'})}),/https/);await fails(as(T,'tt_class_add',{item:cls({when:hrs(-1)})}),/time/);
const id=await as(T,'tt_class_add',{item:cls()}),see=async(u,i=id)=>(await as(u,'tt_classes')).find(x=>x.id===i);
// The browser can never reach money or tables
await fails(as(A,'srv_hold',{who:A,cls:id}),/permission denied/);await fails(as(A,'srv_paid',{seat:id,sess:'x',pay:'x',amount:1}),/permission denied/);await fails(call('anon','','tt_classes'),/permission denied/);
{const c=await db.connect();for(const t of['teachers','classes','seats','config']){await c.query('begin;set local role authenticated');await assert.rejects(c.query('select * from tt.'+t),/permission denied/);await c.query('rollback')}c.release()}
assert.equal((await see(A)).link,'');assert.equal((await see(T)).link,'https://meet.example/secret');
// Paying
await fails(act(null,{do:'buy',id}),/Sign in/);await fails(act(T,{do:'buy',id}),/You teach/);await fails(act(A,{do:'constructor'}),/Unknown/);
const a1=await act(A,{do:'buy',id});assert.equal((await act(A,{do:'buy',id})).url,a1.url);assert.equal((await see(A)).seat,false);assert.equal((await see(A)).left,2);assert.equal((await see(B)).left,1);
const sa=await pay(a1.url);
assert.equal(await hook('checkout.session.completed',sa,raw=>sign(raw,undefined,'wrong')),400);assert.equal(await hook('checkout.session.completed',sa,raw=>sign(raw,Math.floor(Date.now()/1e3)-900)),400);assert.equal((await see(A)).seat,false);
assert.equal(await hook('checkout.session.completed',sa),200);assert.equal(await hook('checkout.session.completed',sa),200);assert.equal(st.refunds.length,0);
assert.equal((await see(A)).link,'https://meet.example/secret');await fails(act(A,{do:'buy',id}),/already/);
// Full class, a lapsed hold, and a late payment for a seat someone else took
const b1=await act(B,{do:'buy',id});await fails(act(C,{do:'buy',id}),/full/);
await q("update tt.seats set until=now()-interval '1 minute' where class=$1 and uid=$2",[id,B]);const c1=await act(C,{do:'buy',id}),sc=await pay(c1.url);await hook('checkout.session.completed',sc);
const sb=await pay(b1.url);assert.equal(await hook('checkout.session.completed',sb),200);assert.deepEqual(st.refunds,[sb.payment_intent]);assert.equal((await see(B)).seat,false);assert.equal(await hook('checkout.session.completed',sb),200);assert.equal(st.refunds.length,1);
// Leaving early gives the money back and frees the seat; late leaving does not
await act(C,{do:'leave',id});assert.equal(st.refunds.length,2);assert.equal((await see(C)).left,1);
await q("update tt.classes set starts=now()+interval '5 hours' where id=$1",[id]);await fails(act(A,{do:'leave',id}),/24 hours/);
await fails(as(A,'tt_delete_me'),/paid seat/);await fails(as(T,'tt_delete_me'),/paid students/);
// Earnings go out 48 hours after the class, once, less the site's share
await fails(as(A,'tt_class_rate',{id,stars:5,words:''}),/after it ends/);assert.equal((await act(T,{do:'payout'})).sent,0);
await q("update tt.classes set starts=now()-interval '20 hours' where id=$1",[id]);assert.equal((await act(T,{do:'payout'})).sent,0);
await as(A,'tt_class_rate',{id,stars:5,words:'Clear'});await as(A,'tt_class_problem',{id,what:'The sound was gone'});
await q("update tt.classes set starts=now()-interval '60 hours' where id=$1",[id]);assert.equal((await act(T,{do:'payout'})).sent,0);
const pb=(await as(M,'tt_class_queue')).problems.find(x=>x.name==='Ana '+tag);await fails(act(A,{do:'settle',seat:pb.seat}),/Moderators/);await as(M,'tt_problem_clear',{seat:pb.seat});
await hook('charge.dispute.created',{payment_intent:sa.payment_intent});assert.equal((await act(T,{do:'payout'})).sent,0);await hook('charge.dispute.closed',{payment_intent:sa.payment_intent,status:'won'});
const both=await Promise.all([act(T,{do:'payout'}),act(T,{do:'payout'})]);assert(both.some(x=>x.sent===1700));assert.equal(st.transfers.length,1);assert.equal(st.transfers[0].amount,'1700');assert.equal(st.transfers[0].source_transaction,'ch_'+sa.payment_intent);assert.equal((await act(T,{do:'payout'})).sent,0);
// A cancelled class returns every payment, even when Stripe fails the first time
const id2=await as(T,'tt_class_add',{item:cls({seats:3})});for(const u of[A,B])await hook('checkout.session.completed',await pay((await act(u,{do:'buy',id:id2})).url));const c2=await act(C,{do:'buy',id:id2});
await fails(act(A,{do:'cancel',id:id2}),/not yours/);st.failRefund=true;await fails(act(T,{do:'cancel',id:id2}),/2 refunds/);st.failRefund=false;await act(T,{do:'cancel',id:id2});assert.equal(st.refunds.length,4);
assert.equal(Object.values(st.cs).find(x=>x.url===c2.url).status,'expired');assert.equal(await see(A,id2),undefined);
// Refund ordered by a moderator, and a payment that lands after cancelling
const id3=await as(T,'tt_class_add',{item:cls()}),s3=await pay((await act(B,{do:'buy',id:id3})).url);await q('update tt.classes set off=true where id=$1',[id3]);await hook('checkout.session.completed',s3);assert.equal(st.refunds.length,5);
const id4=await as(T,'tt_class_add',{item:cls()});await hook('checkout.session.completed',await pay((await act(B,{do:'buy',id:id4})).url));await q("update tt.classes set starts=now()-interval '3 hours' where id=$1",[id4]);await as(B,'tt_class_problem',{id:id4,what:'Teacher never came'});
await act(M,{do:'settle',seat:(await as(M,'tt_class_queue')).problems[0].seat});assert.equal(st.refunds.length,6);
// Free class, crowd for the last seat, Stripe down
const id5=await as(T,'tt_class_add',{item:cls({cents:0,seats:1})}),race=await Promise.allSettled([A,B,C].map(u=>act(u,{do:'buy',id:id5})));assert.equal(race.filter(x=>x.status==='fulfilled').length,1);
const id6=await as(T,'tt_class_add',{item:cls()});st.down=true;await fails(act(A,{do:'buy',id:id6}),/did not answer/);st.down=false;assert((await act(A,{do:'buy',id:id6})).url);
// Blocked and banned people
await as(C,'tt_toggle',{kind:'blocks',id:T}).catch(()=>q('insert into tt.blocks(uid,other) values($1,$2)',[C,T]));assert.equal(await see(C,id6),undefined);await fails(act(C,{do:'buy',id:id6}),/not open/);
await q('update tt.profiles set banned=true where uid=$1',[T]);await fails(act(B,{do:'buy',id:id6}),/not open/);await fails(act(T,{do:'payout'}),/approve/);
console.log('ok: live class booking, payment, refunds, payouts and access rules');await db.end();
