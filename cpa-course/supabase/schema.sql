-- Tick and Tie public version. Run once on a new Supabase project.
-- Tables sit in the private schema "tt", which the web API does not expose. The browser can only call the
-- functions in "public" below. Each one works out who is calling from auth.uid(), never from an argument.
create schema tt;
revoke all on schema tt from public;

create table tt.profiles(uid uuid primary key references auth.users on delete cascade, name text not null, role text not null default 'member' check(role in('member','mod')), banned boolean not null default false, at timestamptz not null default now());
create unique index on tt.profiles(lower(name));
create table tt.progress(uid uuid not null references auth.users on delete cascade, part text not null check(part in('answers','study','cards','notes')), data jsonb not null, at timestamptz not null default now(), primary key(uid,part));
create table tt.groups(id uuid primary key default gen_random_uuid(), uid uuid references tt.profiles on delete set null, name text not null, sec text not null, mon text not null default '', goal text not null default '', hidden boolean not null default false, at timestamptz not null default now());
create table tt.members(grp uuid not null references tt.groups on delete cascade, uid uuid not null references tt.profiles on delete cascade, at timestamptz not null default now(), primary key(grp,uid));
create table tt.posts(id uuid primary key default gen_random_uuid(), uid uuid not null references tt.profiles on delete cascade, grp uuid references tt.groups on delete cascade, kind text not null, sec text not null default '', title text not null, body text not null default '', ref text not null default '', hidden boolean not null default false, at timestamptz not null default now());
create table tt.replies(id uuid primary key default gen_random_uuid(), post uuid not null references tt.posts on delete cascade, uid uuid not null references tt.profiles on delete cascade, body text not null, hidden boolean not null default false, at timestamptz not null default now());
create table tt.meets(id uuid primary key default gen_random_uuid(), uid uuid not null references tt.profiles on delete cascade, title text not null, sec text not null, starts timestamptz not null, mins int not null check(mins between 15 and 480), link text not null default '', hidden boolean not null default false, at timestamptz not null default now());
create table tt.rsvps(meet uuid not null references tt.meets on delete cascade, uid uuid not null references tt.profiles on delete cascade, primary key(meet,uid));
create table tt.likes(item uuid not null, uid uuid not null references tt.profiles on delete cascade, primary key(item,uid));
create table tt.votes(d date not null, uid uuid not null references tt.profiles on delete cascade, i int not null check(i between 0 and 3), primary key(d,uid));
create table tt.board(uid uuid primary key references tt.profiles on delete cascade, wk date not null, a int not null check(a between 0 and 20000), c int not null check(c between 0 and a), st int not null check(st between 0 and 5000));
create table tt.focus(uid uuid primary key references tt.profiles on delete cascade, sec text not null, until timestamptz not null);
create table tt.blocks(uid uuid not null references tt.profiles on delete cascade, other uuid not null references tt.profiles on delete cascade, primary key(uid,other));
create table tt.reports(item uuid not null, uid uuid not null references tt.profiles on delete cascade, kind text not null, reason text not null, at timestamptz not null default now(), done boolean not null default false, primary key(item,uid));
create index on tt.posts(at desc); create index on tt.posts(uid,at); create index on tt.posts(grp);
create index on tt.replies(post,at); create index on tt.replies(uid,at);
create index on tt.meets(starts); create index on tt.meets(uid); create index on tt.groups(uid);
create index on tt.members(uid); create index on tt.rsvps(uid); create index on tt.likes(uid); create index on tt.votes(uid);
create index on tt.board(wk,a desc); create index on tt.focus(until); create index on tt.blocks(other); create index on tt.reports(uid,at);

-- Second lock: even if someone exposes the schema by mistake, no row is readable
do $$declare t text;begin for t in select tablename from pg_tables where schemaname='tt' loop execute format('alter table tt.%I enable row level security',t);end loop;end$$;
revoke all on all tables in schema tt from public;

-- Helpers
create function tt.need() returns uuid language plpgsql stable set search_path='' as $$
declare u uuid:=auth.uid();begin
 if not exists(select 1 from tt.profiles where uid=u) then raise exception 'Choose a display name first.';end if;
 if exists(select 1 from tt.profiles where uid=u and banned) then raise exception 'This account can read but not post.';end if;
 return u;end$$;
create function tt.is_mod() returns boolean language sql stable set search_path='' as $$select exists(select 1 from tt.profiles where uid=auth.uid() and role='mod' and not banned)$$;
create function tt.txt(v text,lo int,hi int,what text) returns text language plpgsql immutable set search_path='' as $$
declare s text:=btrim(coalesce(v,''));begin if length(s)<lo then raise exception '% is missing.',what;end if;if length(s)>hi then raise exception '% is too long.',what;end if;return s;end$$;
create function tt.sec(v text,blank boolean) returns text language plpgsql immutable set search_path='' as $$
begin if v in('FAR','AUD','REG','BAR','ISC','TCP') or(blank and coalesce(v,'')='') then return coalesce(v,'');end if;raise exception 'Choose a section.';end$$;
create function tt.sees(u uuid,p uuid) returns boolean language sql stable set search_path='' as $$
 select exists(select 1 from tt.posts x join tt.profiles a on a.uid=x.uid where x.id=p and not x.hidden and not a.banned and(x.grp is null or exists(select 1 from tt.members m where m.grp=x.grp and m.uid=u)))$$;

-- Account
create function public.tt_me() returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object('uid',auth.uid(),'name',p.name,'mod',coalesce(p.role='mod',false),'banned',coalesce(p.banned,false),
  'blocked',(select coalesce(jsonb_agg(jsonb_build_object('uid',b.other,'name',o.name)),'[]') from tt.blocks b join tt.profiles o on o.uid=b.other where b.uid=auth.uid()))
 from(select 1)x left join tt.profiles p on p.uid=auth.uid()$$;
create function public.tt_name(name text) returns void language plpgsql security definer set search_path='' as $$
declare n text:=regexp_replace(btrim(coalesce(tt_name.name,'')),'\s+',' ','g');begin
 if auth.uid() is null then raise exception 'Sign in first.';end if;
 if n!~'^[A-Za-z0-9][A-Za-z0-9 _.''-]{1,23}$' then raise exception 'Use 2 to 24 letters, numbers or spaces.';end if;
 if not tt.is_mod() and n~*'(admin|moderator|tick ?and ?tie|aicpa|nasba|becker|official)' then raise exception 'That name is reserved. Choose another.';end if;
 insert into tt.profiles as p(uid,name) values(auth.uid(),n) on conflict(uid) do update set name=excluded.name;
exception when unique_violation then raise exception 'That name is taken. Choose another.';end$$;
create function public.tt_delete_me() returns void language plpgsql security definer set search_path='' as $$
begin if auth.uid() is null then raise exception 'Sign in first.';end if;delete from auth.users where id=auth.uid();end$$;

-- Private progress
create function public.tt_load() returns jsonb language sql stable security definer set search_path='' as $$select coalesce(jsonb_object_agg(part,data),'{}') from tt.progress where uid=auth.uid()$$;
create function public.tt_save(part text,data jsonb) returns void language plpgsql security definer set search_path='' as $$
begin if auth.uid() is null then raise exception 'Sign in first.';end if;
 if jsonb_typeof(tt_save.data)<>'object' or octet_length(tt_save.data::text)>1500000 then raise exception 'That is too much to save.';end if;
 insert into tt.progress values(auth.uid(),tt_save.part,tt_save.data,now()) on conflict on constraint progress_pkey do update set data=excluded.data,at=now();end$$;

-- Everything the community screens show, limited in size
create function public.tt_feed(d date,wk date) returns jsonb language plpgsql stable security definer set search_path='' as $$
declare u uuid:=auth.uid();r jsonb;begin
 if u is null then raise exception 'Sign in first.';end if;
 with ok as materialized(select uid,name from tt.profiles where not banned and uid not in(select other from tt.blocks where blocks.uid=u)),
 mine as materialized(select grp from tt.members where uid=u),
 p as materialized(select x.* from tt.posts x join ok using(uid) where not hidden and(grp is null or grp in(select grp from mine)) order by x.at desc limit 100),
 rp as materialized(select x.* from tt.replies x join ok using(uid) where not hidden and post in(select id from p) order by x.at desc limit 1000),
 g as materialized(select x.* from tt.groups x where not hidden and(x.uid is null or x.uid in(select uid from ok)) order by(x.id in(select grp from mine)) desc,x.at desc limit 100),
 mt as materialized(select x.* from tt.meets x join ok using(uid) where not hidden and starts+mins*interval '1 minute'>now() order by starts limit 60),
 it as(select id from p union all select id from rp)
 select jsonb_build_object(
  'posts',(select coalesce(jsonb_agg(jsonb_build_object('id',id,'uid',uid,'kind',kind,'sec',sec,'group',coalesce(grp::text,''),'title',title,'body',body,'ref',ref,'at',extract(epoch from at)*1000)),'[]') from p),
  'replies',(select coalesce(jsonb_agg(jsonb_build_object('id',id,'uid',uid,'to',post,'body',body,'at',extract(epoch from at)*1000)),'[]') from rp),
  'groups',(select coalesce(jsonb_agg(jsonb_build_object('id',id,'uid',uid,'name',name,'sec',sec,'mon',mon,'goal',goal,'at',extract(epoch from at)*1000)),'[]') from g),
  'meets',(select coalesce(jsonb_agg(jsonb_build_object('id',id,'uid',uid,'title',title,'sec',sec,'when',extract(epoch from starts)*1000,'mins',mins,'link',link,'at',extract(epoch from at)*1000)),'[]') from mt),
  'likes',(select coalesce(jsonb_object_agg(item,n),'{}') from(select item,count(*) n from tt.likes where item in(select id from it) group by 1)z),
  'liked',(select coalesce(jsonb_agg(item),'[]') from tt.likes where uid=u and item in(select id from it)),
  'joined',(select coalesce(jsonb_agg(grp),'[]') from mine),
  'going',(select coalesce(jsonb_agg(meet),'[]') from tt.rsvps where uid=u and meet in(select id from mt)),
  'people',(select coalesce(jsonb_object_agg(id,o),'{}') from(
    select id,jsonb_build_object('n',count(*),'names',to_jsonb((array_agg(name order by(uid=u) desc,name))[1:8])) o from(
     select m.grp id,ok.uid,ok.name from tt.members m join ok using(uid) where m.grp in(select id from g) union all select s.meet,ok.uid,ok.name from tt.rsvps s join ok using(uid) where s.meet in(select id from mt))y group by id)z),
  'board',(select coalesce(jsonb_agg(jsonb_build_object('u',uid,'name',name,'a',a,'c',c,'st',st)),'[]') from(select b.*,ok.name from tt.board b join ok using(uid) where b.wk=tt_feed.wk order by a desc limit 100)z),
  'votes',(select coalesce(jsonb_agg(jsonb_build_object('i',i,'n',n)),'[]') from(select i,count(*) n from tt.votes v where v.d=tt_feed.d group by i)z),
  'focus',(select coalesce(jsonb_agg(jsonb_build_object('by',uid,'name',name,'sec',sec,'until',extract(epoch from until)*1000)),'[]') from(select f.*,ok.name from tt.focus f join ok using(uid) where until>now() order by until limit 100)z),
  'names',(select coalesce(jsonb_object_agg(uid,name),'{}') from ok where uid in(select uid from p union select uid from rp union select uid from g union select uid from mt))
 ) into r;return r;end$$;

create function public.tt_add(kind text,item jsonb) returns uuid language plpgsql security definer set search_path='' as $$
declare u uuid:=tt.need();o uuid;g uuid;w timestamptz;begin
 perform pg_advisory_xact_lock(hashtext(u::text));
 if kind='posts' then
  if(select count(*) from tt.posts where uid=u and at>now()-interval '1 hour')>=10 then raise exception 'You have posted a lot this hour. Take a break and try later.';end if;
  g:=nullif(item->>'group','')::uuid;if g is not null and not exists(select 1 from tt.members where grp=g and uid=u) then raise exception 'Join the group first.';end if;
  insert into tt.posts(uid,grp,kind,sec,title,body,ref) values(u,g,case when item->>'kind' in('question','tip','win') then item->>'kind' else 'question' end,tt.sec(item->>'sec',true),tt.txt(item->>'title',1,140,'The title'),tt.txt(item->>'body',0,1500,'The text'),tt.txt(item->>'ref',0,40,'The question')) returning id into o;
 elsif kind='replies' then
  if(select count(*) from tt.replies where uid=u and at>now()-interval '1 hour')>=40 then raise exception 'You have replied a lot this hour. Take a break and try later.';end if;
  if not tt.sees(u,(item->>'to')::uuid) then raise exception 'That discussion is no longer here.';end if;
  if exists(select 1 from tt.blocks b join tt.posts p on p.uid=b.uid where p.id=(item->>'to')::uuid and b.other=u) then raise exception 'You cannot reply to this discussion.';end if;
  insert into tt.replies(uid,post,body) values(u,(item->>'to')::uuid,tt.txt(item->>'body',1,1500,'Your reply')) returning id into o;
 elsif kind='groups' then
  if(select count(*) from tt.groups where uid=u and at>now()-interval '1 day')>=3 then raise exception 'You can create three groups a day.';end if;
  if coalesce(item->>'mon','')!~'^(\d{4}-\d{2})?$' then raise exception 'Choose an exam month.';end if;
  insert into tt.groups(uid,name,sec,mon,goal) values(u,tt.txt(item->>'name',1,60,'The name'),tt.sec(item->>'sec',false),coalesce(item->>'mon',''),tt.txt(item->>'goal',0,200,'The goal')) returning id into o;
  insert into tt.members(grp,uid) values(o,u);
 elsif kind='meets' then
  if(select count(*) from tt.meets where uid=u and at>now()-interval '1 day')>=5 then raise exception 'You can plan five sessions a day.';end if;
  w:=to_timestamp((item->>'when')::float8/1000);if w is null or w<now()-interval '1 hour' or w>now()+interval '1 year' then raise exception 'Choose a time in the next year.';end if;
  if coalesce(item->>'link','')!~'^(https://[^\s<>"]+)?$' then raise exception 'The link must start with https://';end if;
  insert into tt.meets(uid,title,sec,starts,mins,link) values(u,tt.txt(item->>'title',1,100,'The topic'),tt.sec(item->>'sec',false),w,least(480,greatest(15,coalesce((item->>'mins')::int,60))),tt.txt(item->>'link',0,300,'The link')) returning id into o;
  insert into tt.rsvps values(o,u);
 else raise exception 'Unknown item.';end if;return o;end$$;

create function public.tt_toggle(kind text,id uuid) returns void language plpgsql security definer set search_path='' as $$
declare u uuid:=tt.need();x uuid:=tt_toggle.id;begin
 if kind='likes' then delete from tt.likes where item=x and uid=u;
  if not found and(tt.sees(u,x) or exists(select 1 from tt.replies r where r.id=x and not r.hidden and tt.sees(u,r.post))) then insert into tt.likes values(x,u) on conflict do nothing;end if;
 elsif kind='joined' then delete from tt.members where grp=x and uid=u;
  if not found then if(select count(*) from tt.members where uid=u)>=30 then raise exception 'You can be in up to 30 groups.';end if;
   insert into tt.members(grp,uid) select g.id,u from tt.groups g where g.id=x and not g.hidden on conflict do nothing;end if;
 elsif kind='going' then delete from tt.rsvps where meet=x and uid=u;
  if not found then insert into tt.rsvps select m.id,u from tt.meets m where m.id=x and not m.hidden on conflict do nothing;end if;
 else raise exception 'Unknown item.';end if;end$$;

create function public.tt_remove(kind text,id uuid) returns void language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid();m boolean:=tt.is_mod();x uuid:=tt_remove.id;begin
 if kind='posts' then delete from tt.posts t where t.id=x and(t.uid=u or m);elsif kind='replies' then delete from tt.replies t where t.id=x and(t.uid=u or m);
 elsif kind='groups' then delete from tt.groups t where t.id=x and(t.uid=u or m);elsif kind='meets' then delete from tt.meets t where t.id=x and(t.uid=u or m);
 else raise exception 'Unknown item.';end if;
 if not found then raise exception 'You can only delete your own items.';end if;delete from tt.likes where item=x;update tt.reports set done=true where item=x;end$$;

create function public.tt_vote(d date,i int) returns void language plpgsql security definer set search_path='' as $$
begin if d not between current_date-1 and current_date+1 then raise exception 'That question has closed.';end if;insert into tt.votes values(tt_vote.d,tt.need(),tt_vote.i) on conflict do nothing;end$$;
create function public.tt_share(b jsonb) returns void language plpgsql security definer set search_path='' as $$
declare u uuid:=tt.need();begin if b is null then delete from tt.board where uid=u;return;end if;
 insert into tt.board values(u,(b->>'wk')::date,(b->>'a')::int,(b->>'c')::int,(b->>'st')::int) on conflict(uid) do update set wk=excluded.wk,a=excluded.a,c=excluded.c,st=excluded.st;end$$;
create function public.tt_focus(sec text,mins numeric) returns void language plpgsql security definer set search_path='' as $$
declare u uuid:=tt.need();begin if mins is null or mins<=0 then delete from tt.focus where uid=u;return;end if;
 insert into tt.focus values(u,tt.sec(tt_focus.sec,false),now()+least(mins,120)*interval '1 minute') on conflict(uid) do update set sec=excluded.sec,until=excluded.until;end$$;

-- Safety
create function public.tt_block(other uuid,stop boolean) returns void language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid();begin if stop then insert into tt.blocks select u,p.uid from tt.profiles p where p.uid=tt_block.other and p.uid<>u on conflict do nothing;else delete from tt.blocks b where b.uid=u and b.other=tt_block.other;end if;end$$;
create function public.tt_report(kind text,id uuid,reason text) returns void language plpgsql security definer set search_path='' as $$
declare u uuid:=tt.need();x uuid:=tt_report.id;begin
 if kind not in('posts','replies','groups','meets') then raise exception 'Unknown item.';end if;
 if(select count(*) from tt.reports where uid=u and at>now()-interval '1 day')>=20 then raise exception 'You have sent many reports today. Try again tomorrow.';end if;
 if not(case kind when 'posts' then tt.sees(u,x) when 'replies' then exists(select 1 from tt.replies r where r.id=x and tt.sees(u,r.post)) when 'groups' then exists(select 1 from tt.groups g where g.id=x) else exists(select 1 from tt.meets g where g.id=x) end) then raise exception 'That is no longer here.';end if;
 insert into tt.reports(item,uid,kind,reason) values(x,u,kind,tt.txt(reason,1,200,'The reason')) on conflict do nothing;
 -- Three different people: hide it until a moderator looks
 if(select count(*) from tt.reports where item=x and not done)>=3 then execute format('update tt.%I set hidden=true where id=$1',kind) using x;end if;end$$;
create function public.tt_queue() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin if not tt.is_mod() then raise exception 'Moderators only.';end if;
 return(select coalesce(jsonb_agg(jsonb_build_object('id',item,'kind',kind,'n',n,'why',why,'uid',c.uid,'name',p.name,'text',c.t,'hidden',c.hidden) order by n desc),'[]') from
  (select item,kind,count(*) n,string_agg(distinct reason,', ') why from tt.reports where not done group by 1,2 limit 200)r
  join(select id,uid,title||E'\n'||body t,hidden from tt.posts union all select id,uid,body,hidden from tt.replies union all select id,uid,name||E'\n'||goal,hidden from tt.groups union all select id,uid,title||E'\n'||link,hidden from tt.meets)c on c.id=r.item left join tt.profiles p on p.uid=c.uid);end$$;
create function public.tt_keep(kind text,id uuid) returns void language plpgsql security definer set search_path='' as $$
begin if not tt.is_mod() then raise exception 'Moderators only.';end if;if kind not in('posts','replies','groups','meets') then raise exception 'Unknown item.';end if;
 execute format('update tt.%I set hidden=false where id=$1',kind) using tt_keep.id;update tt.reports set done=true where item=tt_keep.id;end$$;
create function public.tt_ban(who uuid,stop boolean) returns void language plpgsql security definer set search_path='' as $$
begin if not tt.is_mod() then raise exception 'Moderators only.';end if;update tt.profiles set banned=stop where uid=who and role<>'mod';end$$;

-- Only signed-in people may call the functions
do $$declare f regprocedure;begin
 for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname like 'tt\_%' loop
  execute format('revoke all on function %s from public,anon',f);execute format('grant execute on function %s to authenticated',f);end loop;
 for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='tt' loop execute format('revoke all on function %s from public,anon,authenticated',f);end loop;end$$;
