-- Checks the access rules. Run on a throwaway database that has schema.sql and three auth users; everything rolls back.
begin;
insert into auth.users(id,email) select ('00000000-0000-0000-0000-00000000000'||n)::uuid,'t'||n||'@example.com' from generate_series(1,5) n;
create function pg_temp.act(n int) returns void language sql as $$select set_config('request.jwt.claim.sub',case when n=0 then '' else '00000000-0000-0000-0000-00000000000'||n end,true)$$;
create function pg_temp.fails(q text,want text) returns void language plpgsql as $$begin begin execute q;exception when others then if sqlerrm not ilike '%'||want||'%' then raise exception 'wrong error for %: %',q,sqlerrm;end if;return;end;raise exception 'should have failed: %',q;end$$;
do $$begin execute format('grant usage on schema %s to authenticated,anon',pg_my_temp_schema()::regnamespace);end$$;
create function pg_temp.f() returns jsonb language sql as $$select public.tt_feed(current_date,current_date)$$;
set local role anon;
select pg_temp.fails('select public.tt_me()','permission denied');select pg_temp.fails('select public.tt_feed(current_date,current_date)','permission denied');
set local role authenticated;
select pg_temp.act(0);select pg_temp.fails('select public.tt_feed(current_date,current_date)','Sign in');select pg_temp.fails($$select public.tt_save('notes','{}')$$,'Sign in');select pg_temp.fails('select public.tt_delete_me()','Sign in');
select pg_temp.act(1);
select pg_temp.fails('select * from tt.profiles','permission denied');select pg_temp.fails('select * from tt.progress','permission denied');select pg_temp.fails('select tt.need()','permission denied');
select pg_temp.fails($$select public.tt_add('posts','{"title":"x"}')$$,'display name');
select pg_temp.fails($$select public.tt_name('Admin Bob')$$,'reserved');select pg_temp.fails($$select public.tt_name('<b>x')$$,'Use 2');
select public.tt_name('Ann');select public.tt_save('notes','{"notes":{"far-1":["mine",1]}}');
select pg_temp.act(2);select public.tt_name('Ben');select pg_temp.fails($$select public.tt_name('ANN')$$,'taken');
do $$begin if public.tt_load()<>'{}' then raise 'progress leaked';end if;end$$;
select pg_temp.act(3);select public.tt_name('Cy');select pg_temp.act(4);select public.tt_name('Di');select pg_temp.act(5);select public.tt_name('Mo');
-- group posts are for members only
do $$declare g uuid;p uuid;r uuid;q uuid;begin
 perform pg_temp.act(1);g:=public.tt_add('groups','{"name":"G","sec":"FAR"}');p:=public.tt_add('posts',jsonb_build_object('title','secret','group',g));q:=public.tt_add('posts','{"title":"open","kind":"tip","sec":"FAR"}');
 if jsonb_array_length(pg_temp.f()->'posts')<>2 then raise 'owner should see 2';end if;
 perform pg_temp.act(2);if pg_temp.f()::text like '%secret%' then raise 'group post leaked';end if;
 perform pg_temp.fails(format('select public.tt_add(''replies'',%L)',jsonb_build_object('to',p,'body','x')),'no longer');
 perform pg_temp.fails(format('select public.tt_add(''posts'',%L)',jsonb_build_object('title','x','group',g)),'Join');
 perform public.tt_toggle('likes',p);perform pg_temp.fails(format('select public.tt_report(''posts'',%L,''spam'')',p),'no longer');
 perform pg_temp.fails(format('select public.tt_remove(''posts'',%L)',q),'only delete your own');perform pg_temp.fails(format('select public.tt_remove(''groups'',%L)',g),'only delete your own');
 perform public.tt_toggle('joined',g);if pg_temp.f()::text not like '%secret%' then raise 'member cannot see';end if;
 perform public.tt_toggle('likes',q);if pg_temp.f()->'likes'->>q::text<>'1' then raise 'like';end if;perform public.tt_toggle('likes',q);if pg_temp.f()->'likes' ? q::text then raise 'unlike';end if;
 r:=public.tt_add('replies',jsonb_build_object('to',q,'body','hi'));
 -- blocks
 perform pg_temp.act(1);perform public.tt_block('00000000-0000-0000-0000-000000000002',true);if jsonb_array_length(pg_temp.f()->'replies')<>0 then raise 'block';end if;
 perform pg_temp.act(2);perform pg_temp.fails(format('select public.tt_add(''replies'',%L)',jsonb_build_object('to',q,'body','x')),'cannot reply');
 perform pg_temp.act(1);perform public.tt_block('00000000-0000-0000-0000-000000000002',false);if jsonb_array_length(pg_temp.f()->'replies')<>1 then raise 'unblock';end if;
 -- three reports hide a post; the same person counts once
 perform pg_temp.act(2);perform public.tt_report('posts',q,'spam');perform public.tt_report('posts',q,'spam');perform pg_temp.act(3);perform public.tt_report('posts',q,'rude');
 if pg_temp.f()::text not like '%"open"%' then raise 'hidden too early';end if;
 perform pg_temp.act(4);perform public.tt_report('posts',q,'spam');if pg_temp.f()::text like '%"open"%' then raise 'not hidden';end if;
 perform pg_temp.fails('select public.tt_queue()','Moderators');perform pg_temp.fails(format('select public.tt_ban(%L,true)',auth.uid()),'Moderators');perform pg_temp.fails(format('select public.tt_keep(''posts'',%L)',q),'Moderators');
end$$;
reset role;update tt.profiles set role='mod' where name='Mo';set local role authenticated;
do $$declare q uuid;begin perform pg_temp.act(5);if jsonb_array_length(public.tt_queue())<>1 then raise 'queue';end if;q:=(public.tt_queue()->0->>'id')::uuid;perform public.tt_keep('posts',q);
 if pg_temp.f()::text not like '%"open"%' or jsonb_array_length(public.tt_queue())<>0 then raise 'keep';end if;
 perform public.tt_ban('00000000-0000-0000-0000-000000000001',true);if pg_temp.f()::text like '%"open"%' then raise 'ban';end if;
 perform pg_temp.act(1);perform pg_temp.fails($q$select public.tt_add('posts','{"title":"x"}')$q$,'read but not post');end$$;
-- limits and bad input
select pg_temp.act(3);
select pg_temp.fails($$select public.tt_add('meets',jsonb_build_object('title','m','sec','FAR','when',extract(epoch from now())*1000+9e6,'link','javascript:x'))$$,'https');
select pg_temp.fails($$select public.tt_add('meets','{"title":"m","sec":"FAR"}')$$,'time');select pg_temp.fails($$select public.tt_add('posts','{"title":" "}')$$,'missing');
select public.tt_add('meets',jsonb_build_object('title','m','sec','FAR','when',extract(epoch from now())*1000+9e6,'link','https://x.example/a'));
select public.tt_vote(current_date,1);select public.tt_vote(current_date,2);select pg_temp.fails('select public.tt_vote(current_date-9,2)','closed');
select public.tt_share(jsonb_build_object('wk',current_date,'a',5,'c',4,'st',1));select pg_temp.fails($$select public.tt_share(jsonb_build_object('wk',current_date,'a',5,'c',9,'st',1))$$,'check');select public.tt_focus('FAR',25);
do $$declare f jsonb:=pg_temp.f();begin if f->'votes'<>'[{"i":1,"n":1}]' or jsonb_array_length(f->'board')<>1 or jsonb_array_length(f->'focus')<>1 or jsonb_array_length(f->'going')<>1 then raise 'feed %',f;end if;end$$;
select public.tt_add('posts','{"title":"p"}') from generate_series(1,10);select pg_temp.fails($$select public.tt_add('posts','{"title":"p"}')$$,'a lot');
select public.tt_delete_me();reset role;
do $$begin if exists(select 1 from tt.posts where uid::text like '%3') or exists(select 1 from auth.users where id::text like '%0003') then raise 'delete';end if;end$$;
rollback;
\echo access rules ok
