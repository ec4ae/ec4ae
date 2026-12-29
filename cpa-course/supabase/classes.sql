-- Live classes: members teach, students pay, teachers earn. Run once, after schema.sql.
-- The browser may only call the tt_ functions. Money is changed only by the srv_ functions, which only the
-- "classes" Edge Function can call (it holds the secret key and talks to Stripe).
create table tt.config(one boolean primary key default true check(one), fee int not null check(fee between 0 and 50), least_cents int not null, most_cents int not null);
insert into tt.config values(true,15,1000,50000); -- the site keeps 15%; a paid seat costs $10 to $500

create table tt.teachers(uid uuid primary key references tt.profiles on delete cascade, bio text not null, proof text not null, status text not null default 'wait' check(status in('wait','ok','no')), stripe text unique, ready boolean not null default false, at timestamptz not null default now());
-- A teacher with a class on record cannot vanish while money is open (see tt_delete_me), so the class row can go last
create table tt.classes(id uuid primary key default gen_random_uuid(), uid uuid references tt.profiles on delete set null, teacher text not null, title text not null, about text not null, sec text not null, starts timestamptz not null, mins int not null check(mins between 30 and 240), cents int not null check(cents>=0), seats int not null check(seats between 1 and 300), link text not null, off boolean not null default false, hidden boolean not null default false, at timestamptz not null default now());
create table tt.seats(id uuid primary key default gen_random_uuid(), class uuid not null references tt.classes on delete restrict, uid uuid references tt.profiles on delete set null, cents int not null, fee int not null, state text not null check(state in('hold','paid','back','gone')), until timestamptz, session text, pi text unique, transfer text, problem text, dispute boolean not null default false, stars int check(stars between 1 and 5), words text not null default '', at timestamptz not null default now());
create unique index seats_one on tt.seats(class,uid) where state in('hold','paid');
create index on tt.classes(starts); create index on tt.classes(uid); create index on tt.seats(uid); create index on tt.seats(class,state);
alter table tt.config enable row level security; alter table tt.teachers enable row level security; alter table tt.classes enable row level security; alter table tt.seats enable row level security;
revoke all on tt.config,tt.teachers,tt.classes,tt.seats from public,anon,authenticated;

create function tt.taken(c uuid) returns int language sql stable set search_path='' as $$select count(*)::int from tt.seats where class=c and(state='paid' or(state='hold' and until>now()))$$;
create function tt.ends(c tt.classes) returns timestamptz language sql immutable set search_path='' as $$select c.starts+c.mins*interval '1 minute'$$;

-- What everyone signed in can see. The meeting link goes only to the teacher and to people with a seat.
create function public.tt_classes() returns jsonb language plpgsql stable security definer set search_path='' as $$
declare u uuid:=auth.uid();begin if u is null then raise exception 'Sign in first.';end if;
 return(select coalesce(jsonb_agg(o order by s),'[]') from(select c.starts s,jsonb_build_object('id',c.id,'title',c.title,'about',c.about,'sec',c.sec,'when',extract(epoch from c.starts)*1000,'mins',c.mins,'cents',c.cents,'seats',c.seats,'left',greatest(0,c.seats-tt.taken(c.id)+(select count(*) from tt.seats h where h.class=c.id and h.uid=u and h.state='hold' and h.until>now())),'off',c.off,
   'uid',c.uid,'teacher',coalesce(p.name,c.teacher),'bio',coalesce(t.bio,''),'mine',c.uid is not distinct from u,'seat',(m.id is not null),'paid',coalesce(m.cents,0),'problem',m.problem is not null,'stars',m.stars,
   'rating',(select round(avg(x.stars),1) from tt.seats x join tt.classes k on k.id=x.class where k.uid=c.uid and x.stars is not null),'ratings',(select count(*) from tt.seats x join tt.classes k on k.id=x.class where k.uid=c.uid and x.stars is not null),
   'link',case when(m.id is not null or c.uid=u) and not c.off then c.link else '' end) o
  from tt.classes c left join tt.profiles p on p.uid=c.uid left join tt.teachers t on t.uid=c.uid left join tt.seats m on m.class=c.id and m.uid=u and m.state='paid'
  where(m.id is not null and tt.ends(c)>now()-interval '30 days') or(c.starts>now() and not c.off and not c.hidden and not coalesce(p.banned,true) and t.status='ok' and(c.cents=0 or t.ready) and c.uid not in(select other from tt.blocks b where b.uid=u))
  order by c.starts limit 200)z);end$$;

-- The teacher's own page
create function public.tt_teach() returns jsonb language plpgsql stable security definer set search_path='' as $$
declare u uuid:=auth.uid();begin if u is null then raise exception 'Sign in first.';end if;
 return jsonb_build_object('fee',(select fee from tt.config),'least',(select least_cents from tt.config),'most',(select most_cents from tt.config),
  'me',(select jsonb_build_object('bio',bio,'proof',proof,'status',status,'ready',ready,'started',stripe is not null) from tt.teachers where uid=u),
  'classes',(select coalesce(jsonb_agg(jsonb_build_object('id',c.id,'title',c.title,'about',c.about,'sec',c.sec,'when',extract(epoch from c.starts)*1000,'mins',c.mins,'cents',c.cents,'seats',c.seats,'link',c.link,'off',c.off,'hidden',c.hidden,
     'sold',(select count(*) from tt.seats s where s.class=c.id and s.state='paid'),'owed',(select coalesce(sum(s.cents-s.fee),0) from tt.seats s where s.class=c.id and s.state='paid' and s.transfer is null),'sent',(select coalesce(sum(s.cents-s.fee),0) from tt.seats s where s.class=c.id and s.transfer is not null),
     'held',(select count(*) from tt.seats s where s.class=c.id and s.state='paid' and s.transfer is null and(s.problem is not null or s.dispute)),
     'names',(select coalesce(jsonb_agg(p.name order by p.name),'[]') from tt.seats s join tt.profiles p on p.uid=s.uid where s.class=c.id and s.state='paid')) order by c.starts desc),'[]') from(select * from tt.classes where uid=u order by starts desc limit 100)c));end$$;
create function public.tt_teach_ask(bio text,proof text) returns void language plpgsql security definer set search_path='' as $$
declare u uuid:=tt.need();begin
 insert into tt.teachers as t(uid,bio,proof) values(u,tt.txt(tt_teach_ask.bio,40,800,'A few words about you (40 letters or more)'),tt.txt(tt_teach_ask.proof,10,500,'How we can check your background'))
 on conflict(uid) do update set bio=excluded.bio,proof=excluded.proof,status=case when t.status='ok' and t.proof=excluded.proof then 'ok' else 'wait' end;end$$;
create function public.tt_class_add(item jsonb) returns uuid language plpgsql security definer set search_path='' as $$
declare u uuid:=tt.need();o uuid;w timestamptz;k tt.config;t tt.teachers;m int:=coalesce((item->>'cents')::int,0);begin
 select * into t from tt.teachers where uid=u;select * into k from tt.config;
 if t.status is distinct from 'ok' then raise exception 'A moderator has to approve you as a teacher first.';end if;
 if m<>0 and not t.ready then raise exception 'Set up your payouts before you charge for a class.';end if;
 if m<>0 and(m<k.least_cents or m>k.most_cents) then raise exception 'A paid seat costs $% to $%.',k.least_cents/100,k.most_cents/100;end if;
 w:=to_timestamp((item->>'when')::float8/1000);if w is null or w<now()+interval '1 hour' or w>now()+interval '180 days' then raise exception 'Choose a time from one hour to 180 days from now.';end if;
 if coalesce(item->>'link','')!~'^https://[^\s<>"]+$' then raise exception 'The meeting link must start with https://';end if;
 if coalesce((item->>'seats')::int,0) not between 1 and 300 then raise exception 'Choose 1 to 300 seats.';end if;
 if coalesce((item->>'mins')::int,0) not between 30 and 240 then raise exception 'A class runs 30 to 240 minutes.';end if;
 perform pg_advisory_xact_lock(hashtext(u::text));
 if(select count(*) from tt.classes where uid=u and at>now()-interval '1 day')>=10 then raise exception 'You can add ten classes a day.';end if;
 insert into tt.classes(uid,teacher,title,about,sec,starts,mins,cents,seats,link) values(u,(select name from tt.profiles where uid=u),tt.txt(item->>'title',5,100,'The title'),tt.txt(item->>'about',40,1500,'What students will learn (40 letters or more)'),tt.sec(item->>'sec',false),w,(item->>'mins')::int,m,(item->>'seats')::int,tt.txt(item->>'link',9,300,'The link')) returning id into o;return o;end$$;
create function public.tt_class_link(id uuid,link text) returns void language plpgsql security definer set search_path='' as $$
declare u uuid:=tt.need();begin if coalesce(link,'')!~'^https://[^\s<>"]+$' or length(link)>300 then raise exception 'The meeting link must start with https://';end if;
 update tt.classes c set link=tt_class_link.link where c.id=tt_class_link.id and c.uid=u;if not found then raise exception 'That class is not yours.';end if;end$$;
create function public.tt_class_rate(id uuid,stars int,words text) returns void language plpgsql security definer set search_path='' as $$
declare u uuid:=tt.need();begin
 update tt.seats s set stars=tt_class_rate.stars,words=tt.txt(tt_class_rate.words,0,500,'Your review') from tt.classes c where c.id=s.class and c.id=tt_class_rate.id and s.uid=u and s.state='paid' and tt.ends(c)<now();
 if not found then raise exception 'You can rate a class you took, after it ends.';end if;end$$;
create function public.tt_class_problem(id uuid,what text) returns void language plpgsql security definer set search_path='' as $$
declare u uuid:=tt.need();begin
 update tt.seats s set problem=tt.txt(what,5,500,'What went wrong') from tt.classes c where c.id=s.class and c.id=tt_class_problem.id and s.uid=u and s.state='paid' and s.transfer is null and s.cents>0 and now() between c.starts and tt.ends(c)+interval '48 hours';
 if not found then raise exception 'You can report a problem from the start of the class until 48 hours after it ends.';end if;end$$;
-- Moderators
create function public.tt_class_queue() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin if not tt.is_mod() then raise exception 'Moderators only.';end if;return jsonb_build_object(
 'teachers',(select coalesce(jsonb_agg(jsonb_build_object('uid',t.uid,'name',p.name,'bio',t.bio,'proof',t.proof) order by t.at),'[]') from tt.teachers t join tt.profiles p using(uid) where t.status='wait' and not p.banned),
 'problems',(select coalesce(jsonb_agg(jsonb_build_object('seat',s.id,'title',c.title,'teacher',c.teacher,'name',p.name,'what',s.problem,'cents',s.cents) order by s.at),'[]') from tt.seats s join tt.classes c on c.id=s.class left join tt.profiles p on p.uid=s.uid where s.problem is not null and s.state='paid' and s.transfer is null));end$$;
create function public.tt_teacher_set(who uuid,good boolean) returns void language plpgsql security definer set search_path='' as $$
begin if not tt.is_mod() then raise exception 'Moderators only.';end if;update tt.teachers set status=case when good then 'ok' else 'no' end where uid=who;end$$;
create function public.tt_problem_clear(seat uuid) returns void language plpgsql security definer set search_path='' as $$
begin if not tt.is_mod() then raise exception 'Moderators only.';end if;update tt.seats set problem=null where id=seat;end$$;

-- Nobody can delete an account while money is open
create or replace function public.tt_delete_me() returns void language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid();begin if u is null then raise exception 'Sign in first.';end if;
 if exists(select 1 from tt.classes c join tt.seats s on s.class=c.id where c.uid=u and s.cents>0 and((s.state='paid' and s.transfer is null) or(s.state='hold' and s.until>now()))) then raise exception 'You have paid students or money on the way. Cancel those classes or collect your earnings first.';end if;
 if exists(select 1 from tt.seats s join tt.classes c on c.id=s.class where s.uid=u and s.cents>0 and((s.state='paid' and tt.ends(c)>now()) or(s.state='hold' and s.until>now()))) then raise exception 'You have a paid seat in a coming class. Leave the class first.';end if;
 update tt.classes set off=true where uid=u and starts>now();delete from auth.users where id=u;end$$;

-- ---------- For the Edge Function only ----------
-- Takes a seat, or holds one for 32 minutes while the student pays
create function public.srv_hold(who uuid,cls uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare c tt.classes;t tt.teachers;s tt.seats;begin
 if not exists(select 1 from tt.profiles where uid=who and not banned) then raise exception 'Choose a display name on your account page first.';end if;
 select * into c from tt.classes where id=cls for update;select * into t from tt.teachers where uid=c.uid;
 if c.id is null or c.off or c.hidden or c.starts<now() or t.status is distinct from 'ok' or(c.cents>0 and not t.ready) then raise exception 'This class is not open for booking.';end if;
 if exists(select 1 from tt.profiles where uid=c.uid and banned) or exists(select 1 from tt.blocks where(uid=c.uid and other=who) or(uid=who and other=c.uid)) then raise exception 'This class is not open for booking.';end if;
 if c.uid=who then raise exception 'You teach this class.';end if;
 update tt.seats set state='gone' where class=cls and uid=who and state='hold' and until<now();
 select * into s from tt.seats where class=cls and uid=who and state in('hold','paid');
 if s.state='paid' then raise exception 'You already have a seat.';end if;
 if s.id is null then
  if tt.taken(cls)>=c.seats then raise exception 'This class is full.';end if;
  insert into tt.seats(class,uid,cents,fee,state,until) values(cls,who,c.cents,round(c.cents*(select fee from tt.config)/100.0),case when c.cents=0 then 'paid' else 'hold' end,now()+interval '32 minutes') returning * into s;
 end if;
 return jsonb_build_object('seat',s.id,'class',c.id,'cents',s.cents,'title',c.title,'teacher',c.teacher,'session',s.session,'free',s.cents=0,'until',floor(extract(epoch from s.until)));end$$;
create function public.srv_session(seat uuid,sess text) returns void language sql security definer set search_path='' as $$update tt.seats set session=sess where id=seat and state='hold'$$;
-- Records a payment. Answers 'refund' when the seat can no longer be given.
create function public.srv_paid(seat uuid,sess text,pay text,amount int) returns text language plpgsql security definer set search_path='' as $$
declare s tt.seats;c tt.classes;begin
 select k.* into c from tt.classes k join tt.seats x on x.class=k.id where x.id=seat for update of k;
 select * into s from tt.seats where id=seat for update;
 if s.id is null then return 'refund';end if;
 if s.pi=pay then return case when s.state='paid' then 'ok' when s.state='gone' then 'refund' else s.state end;end if;
 if s.pi is not null or s.session is distinct from sess or s.cents<>amount then return 'refund';end if;
 -- Someone else took the seat after the hold ran out, or the class was cancelled
 if c.off or s.uid is null or(s.state='gone' and exists(select 1 from tt.seats x where x.class=s.class and x.uid=s.uid and x.state in('hold','paid'))) or(not(s.state='hold' and s.until>now()) and tt.taken(s.class)>=c.seats) then update tt.seats set pi=pay,state='gone' where id=seat;return 'refund';end if;
 update tt.seats set pi=pay,state='paid' where id=seat;return 'ok';end$$;
create function public.srv_expired(sess text) returns void language sql security definer set search_path='' as $$update tt.seats set state='gone' where session=sess and state='hold'$$;
create function public.srv_back(pay text) returns void language sql security definer set search_path='' as $$update tt.seats set state='back',problem=null where pi=pay$$;
create function public.srv_dispute(pay text,open boolean) returns void language sql security definer set search_path='' as $$update tt.seats set dispute=open where pi=pay$$;
-- Leaving: a full refund until 24 hours before the start
create function public.srv_leave(who uuid,cls uuid) returns text language plpgsql security definer set search_path='' as $$
declare s tt.seats;c tt.classes;begin select * into c from tt.classes where id=cls;select * into s from tt.seats where class=cls and uid=who and state='paid' for update;
 if s.id is null then raise exception 'You do not have a seat.';end if;
 if s.cents=0 then update tt.seats set state='gone' where id=s.id;return null;end if;
 if s.transfer is not null or(not c.off and c.starts<now()+interval '24 hours') then raise exception 'Refunds close 24 hours before the start. If something goes wrong in class, report a problem.';end if;
 return s.pi;end$$;
-- Cancelling: closes the class and lists the payments to give back. Safe to call again until the list is empty.
create function public.srv_cancel(who uuid,cls uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare c tt.classes;begin select * into c from tt.classes where id=cls for update;
 if c.id is null or(c.uid is distinct from who and not exists(select 1 from tt.profiles where uid=who and role='mod' and not banned)) then raise exception 'That class is not yours.';end if;
 if not c.off and tt.ends(c)<now() then raise exception 'This class is over.';end if;
 update tt.classes set off=true where id=cls;
 return jsonb_build_object('pays',(select coalesce(jsonb_agg(pi),'[]') from tt.seats where class=cls and state='paid' and pi is not null and transfer is null),'sessions',(select coalesce(jsonb_agg(session),'[]') from tt.seats where class=cls and state='hold' and session is not null));end$$;
create function public.srv_settle(who uuid,seat uuid) returns text language plpgsql security definer set search_path='' as $$
declare s tt.seats;begin if not exists(select 1 from tt.profiles where uid=who and role='mod' and not banned) then raise exception 'Moderators only.';end if;
 select * into s from tt.seats where id=seat and state='paid' and transfer is null and problem is not null;if s.id is null then raise exception 'That problem is closed.';end if;return s.pi;end$$;
create function public.srv_teacher(who uuid) returns jsonb language plpgsql security definer set search_path='' as $$
declare t tt.teachers;begin select x.* into t from tt.teachers x join tt.profiles p using(uid) where x.uid=who and x.status='ok' and not p.banned;if t.uid is null then raise exception 'A moderator has to approve you as a teacher first.';end if;return jsonb_build_object('stripe',t.stripe,'ready',t.ready);end$$;
create function public.srv_stripe(who uuid,acct text,ok boolean) returns void language sql security definer set search_path='' as $$update tt.teachers set stripe=acct,ready=ok where uid=who and(stripe is null or stripe=acct)$$;
-- Earnings that may go out: the class ended 48 hours ago, with no open problem or dispute
create function public.srv_due(who uuid) returns jsonb language sql stable security definer set search_path='' as $$
 select coalesce(jsonb_agg(jsonb_build_object('seat',s.id,'class',c.id,'pi',s.pi,'cents',s.cents-s.fee)),'[]') from tt.seats s join tt.classes c on c.id=s.class join tt.teachers t on t.uid=c.uid where c.uid=who and t.ready and not c.off and s.state='paid' and s.cents>0 and s.transfer is null and s.problem is null and not s.dispute and tt.ends(c)<now()-interval '48 hours'$$;
create function public.srv_moved(seat uuid,tr text) returns void language sql security definer set search_path='' as $$update tt.seats set transfer=tr where id=seat and transfer is null$$;

do $$declare f regprocedure;begin
 for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname in('tt_classes','tt_teach','tt_teach_ask','tt_class_add','tt_class_link','tt_class_rate','tt_class_problem','tt_class_queue','tt_teacher_set','tt_problem_clear','tt_delete_me') loop
  execute format('revoke all on function %s from public,anon',f);execute format('grant execute on function %s to authenticated',f);end loop;
 for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname like 'srv\_%' loop
  execute format('revoke all on function %s from public,anon,authenticated',f);execute format('grant execute on function %s to service_role',f);end loop;
 for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='tt' and p.proname in('taken','ends') loop execute format('revoke all on function %s from public,anon,authenticated',f);end loop;end$$;
