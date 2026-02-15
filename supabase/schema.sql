-- Create a table for public profiles using Supabase authentication.
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  updated_at timestamp with time zone,
  full_name text,
  avatar_url text,
  role text check (role in ('teacher', 'student', 'admin')) default 'student',

  constraint username_length check (char_length(full_name) >= 3)
);

-- Set up Row Level Security!
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( (select auth.uid()) = id );

create policy "Users can update own profile."
  on profiles for update
  using ( (select auth.uid()) = id );

-- Create a table for teacher details
create table teacher_details (
  id uuid references profiles(id) on delete cascade not null primary key,
  subjects text[],
  experience_years int,
  salary_min int,
  salary_max int,
  salary_currency text default 'USD',
  location text,
  bio text,
  contact_email text,
  contact_phone text,
  contact_whatsapp text,
  is_approved boolean default false
);

alter table teacher_details enable row level security;

create policy "Teacher details are viewable by everyone."
  on teacher_details for select
  using ( true );

create policy "Teachers can insert their own details."
  on teacher_details for insert
  with check ( (select auth.uid()) = id );

create policy "Teachers can update their own details."
  on teacher_details for update
  using ( (select auth.uid()) = id );
