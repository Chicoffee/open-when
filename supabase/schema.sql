-- TABLES
create table letters (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 80),          -- text after the fixed "Open when"
  message text not null check (char_length(message) between 10 and 2000),
  sender_name text not null default 'Anonymous' check (char_length(sender_name) between 1 and 30),
  needed_count int not null default 0,
  status text not null default 'published' check (status in ('published','hidden','removed')),
  created_at timestamptz not null default now()
);

create table reports (
  id uuid primary key default gen_random_uuid(),
  letter_id uuid not null references letters(id) on delete cascade,
  reason text not null check (reason in ('inappropriate','spam','self_harm','personal_info','other')),
  details text check (details is null or char_length(details) <= 300),
  status text not null default 'open' check (status in ('open','reviewed','dismissed')),
  created_at timestamptz not null default now()
);

-- INDEXES
create index letters_feed_idx on letters (created_at desc, id desc) where status = 'published';
create index reports_letter_idx on reports (letter_id);

-- SECURITY (Row Level Security)
alter table letters enable row level security;
alter table reports enable row level security;

create policy "read published" on letters
  for select using (status = 'published');

create policy "post letters" on letters
  for insert with check (status = 'published' and needed_count = 0);

create policy "file reports" on reports
  for insert with check (status = 'open');

-- API ACCESS
grant usage on schema public to anon;
grant select, insert on letters to anon;
grant insert on reports to anon;

-- "I NEEDED THIS" BUTTON
create function increment_needed(letter uuid) returns void
language sql security definer set search_path = public as $$
  update letters set needed_count = needed_count + 1
  where id = letter and status = 'published';
$$;

grant execute on function increment_needed(uuid) to anon;

-- AUTO-HIDE: a letter with 3 or more open reports is hidden until you review it
create function hide_reported_letter() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from reports where letter_id = new.letter_id and status = 'open') >= 3 then
    update letters set status = 'hidden' where id = new.letter_id and status = 'published';
  end if;
  return new;
end;
$$;

create trigger reports_auto_hide
after insert on reports
for each row execute function hide_reported_letter();