-- ============================================================
-- Carnet de crédit · schéma Supabase
-- À coller dans Supabase > SQL Editor, puis Run (une seule fois).
-- Chaque commerçant ne voit et ne modifie que ses propres lignes (RLS).
-- ============================================================

-- Profil de la boutique (1 par utilisateur)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  shop_name text not null check (char_length(trim(shop_name)) between 2 and 80),
  created_at timestamptz not null default now()
);

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) > 0),
  phone text,
  created_at timestamptz not null default now()
);

create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  kind text not null check (kind in ('debt', 'payment')),
  amount numeric(12,2) not null check (amount > 0),
  note text,
  created_at timestamptz not null default now()
);

create index on public.customers (owner_id);
create index on public.transactions (owner_id);
create index on public.transactions (customer_id);

-- Solde par client : dettes moins paiements
create view public.customer_balances with (security_invoker = true) as
select c.id, c.owner_id, c.name, c.phone,
       coalesce(sum(case when t.kind = 'debt' then t.amount else -t.amount end), 0) as balance
from public.customers c
left join public.transactions t on t.customer_id = c.id
group by c.id;

-- Création automatique du profil à l'inscription
-- (le nom de boutique est envoyé dans options.data.shop_name de auth.signUp)
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, shop_name)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data->>'shop_name'), ''), 'Ma boutique'), 80)
  );
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Sécurité ----------
alter table public.profiles enable row level security;
alter table public.customers enable row level security;
alter table public.transactions enable row level security;

create policy "own profile read" on public.profiles
  for select to authenticated using (id = (select auth.uid()));

create policy "own profile update" on public.profiles
  for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "own customers" on public.customers
  for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

-- Une opération ne peut être rattachée qu'à un client de la même boutique
create policy "own transactions" on public.transactions
  for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (
    owner_id = (select auth.uid())
    and exists (
      select 1 from public.customers c
      where c.id = customer_id and c.owner_id = (select auth.uid())
    )
  );

-- La fonction du déclencheur ne doit pas être appelable depuis l'API
revoke execute on function public.handle_new_user() from public, anon, authenticated;
