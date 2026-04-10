-- CameraStream Database Schema
-- Ejecuta esto en tu Supabase SQL editor

-- Tabla de usuarios con plan activo
create table if not exists public.user_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  email text not null,
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  plan_name text check (plan_name in ('starter', 'pro', 'agency')),
  status text check (status in ('active', 'trialing', 'canceled', 'past_due')) default 'trialing',
  trial_end timestamptz,
  current_period_end timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Tabla de descargas / activaciones de app
create table if not exists public.app_activations (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  plan_name text,
  device_id text,
  activated_at timestamptz default now()
);

-- RLS (Row Level Security)
alter table public.user_subscriptions enable row level security;
alter table public.app_activations enable row level security;

-- Policy: usuarios solo ven su propia info
create policy "Users see own subscription" on public.user_subscriptions
  for select using (auth.uid() = user_id);

-- Policy: solo service role puede insertar/actualizar (desde webhook)
create policy "Service role manages subscriptions" on public.user_subscriptions
  for all using (auth.role() = 'service_role');

-- Índices
create index idx_subscriptions_email on public.user_subscriptions(email);
create index idx_subscriptions_stripe_customer on public.user_subscriptions(stripe_customer_id);

-- Función para updated_at automático
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_subscriptions_updated_at
  before update on public.user_subscriptions
  for each row execute function update_updated_at();
