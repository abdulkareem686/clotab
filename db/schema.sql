-- Clotab — contact inquiry persistence
-- Run against any PostgreSQL 13+ database, then set DATABASE_URL.
-- The app falls back to .data/inquiries.jsonl when DATABASE_URL is unset.

create table if not exists contact_inquiries (
  id            uuid primary key,
  received_at   timestamptz not null default now(),
  first_name    text not null,
  last_name     text not null,
  email         text not null,
  phone         text not null,
  service       text,
  timeline      text,
  message       text not null,
  ip_hash       text not null,
  user_agent    text not null default '',
  status        text not null default 'new',
  created_at    timestamptz not null default now()
);

create index if not exists contact_inquiries_received_at_idx
  on contact_inquiries (received_at desc);

create index if not exists contact_inquiries_status_idx
  on contact_inquiries (status);

-- Retention: inquiries are personal data. Decide a retention period with your
-- legal adviser and delete or anonymise records beyond it. Example:
-- delete from contact_inquiries where received_at < now() - interval '24 months';
