/* Payments for live classes. The site takes the payment, holds it, and sends the teacher's share 48 hours after the class.
   make(...) takes everything it needs from outside, so test/classes.test.js can run it without Stripe or Supabase. */
export function make({site,stripeKey,hook,rpc,userOf,http=fetch,now=()=>Date.now()}){
 const origin=new URL(site).origin,cors={'access-control-allow-origin':origin,'access-control-allow-headers':'authorization, apikey, content-type, x-client-info','access-control-allow-methods':'POST, OPTIONS',vary:'Origin'};
 const J=(code,o)=>new Response(JSON.stringify(o),{status:code,headers:{'content-type':'application/json',...cors}});
 const say=text=>Object.assign(new Error(text),{say:text});
 const form=(o,pre='',out=new URLSearchParams())=>{for(const[k,v]of Object.entries(o)){const n=pre?`${pre}[${k}]`:k;v&&typeof v==='object'?form(v,n,out):v!==undefined&&out.append(n,String(v))}return out};
 async function stripe(method,path,body,key){
  const r=await http('https://api.stripe.com/v1/'+path,{method,headers:{authorization:'Bearer '+stripeKey,'stripe-version':'2026-12-16.endive',...(body?{'content-type':'application/x-www-form-urlencoded'}:{}),...(key?{'idempotency-key':key}:{})},body:body?form(body).toString():undefined}),j=await r.json();
  if(!r.ok){const e=new Error(`Stripe ${path}: ${j.error?.code||''} ${j.error?.message||r.status}`);e.code=j.error?.code;throw e}return j;
 }
 const refund=async pi=>{try{await stripe('POST','refunds',{payment_intent:pi},'back-'+pi)}catch(e){if(e.code!=='charge_already_refunded')throw e}await rpc('srv_back',{pay:pi})};
 const page=h=>site.split('#')[0]+'#'+h;
 const acts={
  /* Teacher: open Stripe's own form for identity, tax and bank details. None of it touches this site. */
  async setup(u){
   let{stripe:acct}=await rpc('srv_teacher',{who:u});
   if(!acct){acct=(await stripe('POST','accounts',{country:'US',controller:{stripe_dashboard:{type:'express'},fees:{payer:'application'},losses:{payments:'application'}},capabilities:{transfers:{requested:true}},business_profile:{product_description:'Live CPA exam review classes'},metadata:{uid:u}},'acct-'+u)).id;await rpc('srv_stripe',{who:u,acct,ok:false})}
   return{url:(await stripe('POST','account_links',{account:acct,type:'account_onboarding',refresh_url:page('teach'),return_url:page('teach')})).url};
  },
  async check(u){const{stripe:acct}=await rpc('srv_teacher',{who:u});if(!acct)return{ready:false};const a=await stripe('GET','accounts/'+acct),ready=a.capabilities?.transfers==='active';await rpc('srv_stripe',{who:u,acct,ok:ready});return{ready}},
  async buy(u,{id}){
   const h=await rpc('srv_hold',{who:u,cls:id});if(h.free)return{ok:true};
   if(h.session){const s=await stripe('GET','checkout/sessions/'+encodeURIComponent(h.session));if(s.status==='open')return{url:s.url};throw say('Your payment is being checked. Look again in a minute.')}
   if(h.until-now()/1000<1801)throw say('Your last try is still open. Wait half an hour, then book again.');
   const s=await stripe('POST','checkout/sessions',{mode:'payment',client_reference_id:h.seat,expires_at:h.until,success_url:page('classes'),cancel_url:page('classes'),metadata:{seat:h.seat},payment_method_types:{0:'card'},
    line_items:{0:{quantity:1,price_data:{currency:'usd',unit_amount:h.cents,product_data:{name:h.title,description:`Live class with ${h.teacher}`}}}},payment_intent_data:{transfer_group:h.class,metadata:{seat:h.seat}}},'seat-'+h.seat);
   await rpc('srv_session',{seat:h.seat,sess:s.id});return{url:s.url};
  },
  async leave(u,{id}){const pi=await rpc('srv_leave',{who:u,cls:id});if(pi)await refund(pi);return{ok:true}},
  async cancel(u,{id}){const{pays,sessions}=await rpc('srv_cancel',{who:u,cls:id});let left=0;
   for(const s of sessions)await stripe('POST',`checkout/sessions/${encodeURIComponent(s)}/expire`,{}).then(()=>rpc('srv_expired',{sess:s}),()=>{});
   for(const p of pays)await refund(p).catch(e=>{left++;console.error(e.message)});if(left)throw say(`The class is cancelled, but ${left} ${left===1?'refund':'refunds'} did not go through. Press cancel again in a few minutes.`);return{ok:true}},
  async settle(u,{seat}){await refund(await rpc('srv_settle',{who:u,seat}));return{ok:true}},
  async payout(u){
   const due=await rpc('srv_due',{who:u}),{stripe:acct}=await rpc('srv_teacher',{who:u});let sent=0,left=0;
   for(const d of due)try{const pi=await stripe('GET','payment_intents/'+encodeURIComponent(d.pi)+'?expand[]=latest_charge'),ch=pi.latest_charge;
    if(ch.refunded||ch.amount_refunded||ch.disputed){left++;continue}
    const t=await stripe('POST','transfers',{amount:d.cents,currency:'usd',destination:acct,source_transaction:ch.id,transfer_group:d.class,metadata:{seat:d.seat}},'pay-'+d.seat);await rpc('srv_moved',{seat:d.seat,tr:t.id});sent+=d.cents}catch(e){left++;console.error(e.message)}
   return{sent,left};
  }
 };
 /* Only messages signed by Stripe in the last five minutes count */
 async function signed(raw,head){
  const p=(head||'').split(',').map(x=>x.split('=')),t=p.find(x=>x[0]==='t')?.[1];if(!t||Math.abs(now()/1000-t)>300)return false;
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(hook),{name:'HMAC',hash:'SHA-256'},false,['verify']);
  for(const[n,v]of p)if(n==='v1'&&/^[0-9a-f]{64}$/.test(v)&&await crypto.subtle.verify('HMAC',k,Uint8Array.from(v.match(/../g),x=>parseInt(x,16)),new TextEncoder().encode(t+'.'+raw)))return true;
  return false;
 }
 async function event(e){
  const o=e.data.object;
  if((e.type==='checkout.session.completed'||e.type==='checkout.session.async_payment_succeeded')&&o.payment_status==='paid'&&o.metadata?.seat){if(await rpc('srv_paid',{seat:o.metadata.seat,sess:o.id,pay:o.payment_intent,amount:o.amount_total})==='refund')await refund(o.payment_intent)}
  else if(e.type==='checkout.session.expired')await rpc('srv_expired',{sess:o.id});
  else if(e.type==='charge.refunded'&&o.refunded)await rpc('srv_back',{pay:o.payment_intent});
  else if(e.type==='charge.dispute.created')await rpc('srv_dispute',{pay:o.payment_intent,open:true});
  else if(e.type==='charge.dispute.closed'&&o.status==='won')await rpc('srv_dispute',{pay:o.payment_intent,open:false});
 }
 return async req=>{
  if(req.method==='OPTIONS')return new Response(null,{headers:cors});if(req.method!=='POST')return J(405,{message:'Use POST'});
  const raw=await req.text();
  if(req.headers.has('stripe-signature')){if(!hook||!await signed(raw,req.headers.get('stripe-signature')))return J(400,{message:'Bad signature'});try{await event(JSON.parse(raw));return J(200,{ok:true})}catch(e){console.error(e.message);return J(500,{message:'Try again'})}}
  try{const u=await userOf((req.headers.get('authorization')||'').replace(/^Bearer /,''));if(!u)return J(401,{message:'Sign in first.'});
   const b=JSON.parse(raw||'{}');if(!Object.hasOwn(acts,b.do))return J(400,{message:'Unknown request.'});return J(200,await acts[b.do](u,b))}
  catch(e){if(!e.say)console.error(e.message);return J(e.say?400:502,{message:e.say||'The payment service did not answer. Nothing was changed on our side. Try again in a minute.'})}
 };
}
