create table public.listener_favourites (
  listener_profile_id uuid not null
    references public.listener_profiles(id)
    on delete cascade,

  story_id uuid not null
    references public.stories(id)
    on delete cascade,

  created_at timestamptz not null default now(),

  primary key (listener_profile_id, story_id)
);

create index listener_favourites_story_id_idx
  on public.listener_favourites(story_id);

alter table public.listener_favourites
  enable row level security;

revoke all on table public.listener_favourites
  from public, anon, authenticated;

grant select, insert, delete
  on table public.listener_favourites
  to authenticated;

create policy "Users can view their own listener favourites"
  on public.listener_favourites
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.listener_profiles
      where id = listener_favourites.listener_profile_id
        and user_id = (select auth.uid())
    )
  );

create policy "Users can add their own listener favourites"
  on public.listener_favourites
  for insert
  to authenticated
  with check (
    exists (
      select 1
      from public.listener_profiles
      where id = listener_favourites.listener_profile_id
        and user_id = (select auth.uid())
    )
    and exists (
      select 1
      from public.stories
      where id = listener_favourites.story_id
        and is_published = true
    )
  );

create policy "Users can remove their own listener favourites"
  on public.listener_favourites
  for delete
  to authenticated
  using (
    exists (
      select 1
      from public.listener_profiles
      where id = listener_favourites.listener_profile_id
        and user_id = (select auth.uid())
    )
  );