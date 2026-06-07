-- ====================================================================
-- HEXACORE ENTERPRISE PLATFORM - DATABASE SCHEMA FOR SUPABASE / POSTGRESQL
-- ====================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ==========================================
-- 1. ROLES TABLE
-- ==========================================
create table public.roles (
    id text primary key,
    name text not null unique,
    description text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Populate roles
insert into public.roles (id, name, description) values
('super_admin', 'Super Admin', 'Platform administrator with full control over departments, projects, and users'),
('manager', 'Manager', 'Department/Project manager who can assign tasks, view reports, and create meetings'),
('employee', 'Employee / Student', 'Team member or student who can view assignments, submit work, and chat');

-- ==========================================
-- 2. PROFILES TABLE
-- ==========================================
create table public.profiles (
    id uuid primary key, -- references auth.users(id) on delete cascade in production
    email text not null unique,
    role_id text references public.roles(id) default 'employee' not null,
    full_name text not null,
    avatar_url text,
    department text,
    productivity_score numeric(5, 2) default 100.00 not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 3. AUDIT LOGS TABLE
-- ==========================================
create table public.audit_logs (
    id uuid default gen_random_uuid() primary key,
    table_name text not null,
    action text not null,
    record_id uuid not null,
    old_data jsonb,
    new_data jsonb,
    performed_by uuid references public.profiles(id),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 4. CLASSROOMS TABLE
-- ==========================================
create table public.classrooms (
    id uuid default gen_random_uuid() primary key,
    name text not null,
    description text,
    created_by uuid references public.profiles(id) on delete set null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 5. CLASSROOM MEMBERS TABLE
-- ==========================================
create table public.classroom_members (
    id uuid default gen_random_uuid() primary key,
    classroom_id uuid references public.classrooms(id) on delete cascade not null,
    profile_id uuid references public.profiles(id) on delete cascade not null,
    classroom_role text check (classroom_role in ('mentor', 'student')) default 'student' not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    unique(classroom_id, profile_id)
);

-- ==========================================
-- 6. ASSIGNMENTS TABLE
-- ==========================================
create table public.assignments (
    id uuid default gen_random_uuid() primary key,
    classroom_id uuid references public.classrooms(id) on delete cascade not null,
    title text not null,
    instructions text,
    file_urls text[],
    due_date timestamp with time zone not null,
    created_by uuid references public.profiles(id) on delete set null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 7. SUBMISSIONS TABLE
-- ==========================================
create table public.submissions (
    id uuid default gen_random_uuid() primary key,
    assignment_id uuid references public.assignments(id) on delete cascade not null,
    student_id uuid references public.profiles(id) on delete cascade not null,
    file_urls text[],
    comments text,
    github_link text,
    status text check (status in ('pending', 'in_progress', 'submitted', 'approved', 'rejected')) default 'pending' not null,
    grade text,
    feedback text,
    submitted_at timestamp with time zone,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
    unique(assignment_id, student_id)
);

-- ==========================================
-- 8. PROJECTS TABLE
-- ==========================================
create table public.projects (
    id uuid default gen_random_uuid() primary key,
    name text not null,
    description text,
    github_repo text,
    deadline timestamp with time zone,
    progress numeric(5, 2) default 0.00 not null,
    created_by uuid references public.profiles(id) on delete set null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 9. PROJECT MEMBERS TABLE
-- ==========================================
create table public.project_members (
    id uuid default gen_random_uuid() primary key,
    project_id uuid references public.projects(id) on delete cascade not null,
    profile_id uuid references public.profiles(id) on delete cascade not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    unique(project_id, profile_id)
);

-- ==========================================
-- 10. TASKS TABLE
-- ==========================================
create table public.tasks (
    id uuid default gen_random_uuid() primary key,
    project_id uuid references public.projects(id) on delete cascade,
    title text not null,
    description text,
    priority text check (priority in ('low', 'medium', 'high', 'critical')) default 'medium' not null,
    status text check (status in ('todo', 'in_progress', 'review', 'completed')) default 'todo' not null,
    due_date timestamp with time zone,
    assignee_id uuid references public.profiles(id) on delete set null,
    created_by uuid references public.profiles(id) on delete set null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 11. MEETINGS TABLE
-- ==========================================
create table public.meetings (
    id uuid default gen_random_uuid() primary key,
    title text not null,
    description text,
    google_meet_link text,
    calendar_invite text,
    start_time timestamp with time zone not null,
    end_time timestamp with time zone not null,
    created_by uuid references public.profiles(id) on delete set null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 12. NOTIFICATIONS TABLE
-- ==========================================
create table public.notifications (
    id uuid default gen_random_uuid() primary key,
    profile_id uuid references public.profiles(id) on delete cascade not null,
    title text not null,
    message text not null,
    type text not null, -- e.g., 'task_assigned', 'submission_approved', 'meeting_scheduled', etc.
    is_read boolean default false not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 13. ATTENDANCE TABLE
-- ==========================================
create table public.attendance (
    id uuid default gen_random_uuid() primary key,
    profile_id uuid references public.profiles(id) on delete cascade not null,
    check_in timestamp with time zone not null,
    check_out timestamp with time zone,
    work_hours numeric(4, 2),
    attendance_date date default current_date not null,
    status text check (status in ('present', 'absent', 'late', 'half_day')) default 'present' not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    unique(profile_id, attendance_date)
);

-- ==========================================
-- 14. REPOSITORIES TABLE
-- ==========================================
create table public.repositories (
    id uuid default gen_random_uuid() primary key,
    project_id uuid references public.projects(id) on delete cascade not null,
    name text not null,
    url text not null,
    description text,
    stars integer default 0 not null,
    forks integer default 0 not null,
    open_issues integer default 0 not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 15. COMMITS TABLE
-- ==========================================
create table public.commits (
    id uuid default gen_random_uuid() primary key,
    repository_id uuid references public.repositories(id) on delete cascade not null,
    sha text not null,
    message text not null,
    author_name text not null,
    author_email text,
    author_avatar text,
    commit_date timestamp with time zone not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 16. CHAT CHANNELS TABLE
-- ==========================================
create table public.chat_channels (
    id uuid default gen_random_uuid() primary key,
    name text not null unique,
    description text,
    is_private boolean default false not null,
    created_by uuid references public.profiles(id) on delete set null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 17. MESSAGES TABLE
-- ==========================================
create table public.messages (
    id uuid default gen_random_uuid() primary key,
    channel_id uuid references public.chat_channels(id) on delete cascade not null,
    sender_id uuid references public.profiles(id) on delete cascade not null,
    content text not null,
    file_url text,
    emoji_reactions jsonb default '[]'::jsonb not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 18. FILES TABLE
-- ==========================================
create table public.files (
    id uuid default gen_random_uuid() primary key,
    name text not null,
    url text not null,
    size integer not null, -- in bytes
    type text not null, -- mime type
    category text check (category in ('assignments', 'submissions', 'learning_materials', 'project_files')) not null,
    project_id uuid references public.projects(id) on delete cascade,
    classroom_id uuid references public.classrooms(id) on delete cascade,
    uploaded_by uuid references public.profiles(id) on delete set null not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- TRIGGERS & PROCEDURES
-- ==========================================

-- 1. Auto-update updated_at procedure
create or replace function public.handle_updated_at()
returns trigger as $$
begin
    new.updated_at = now();
    return new;
end;
$$ language plpgsql;

-- Attach update triggers
create trigger set_updated_at_profiles before update on public.profiles for each row execute procedure public.handle_updated_at();
create trigger set_updated_at_classrooms before update on public.classrooms for each row execute procedure public.handle_updated_at();
create trigger set_updated_at_assignments before update on public.assignments for each row execute procedure public.handle_updated_at();
create trigger set_updated_at_submissions before update on public.submissions for each row execute procedure public.handle_updated_at();
create trigger set_updated_at_projects before update on public.projects for each row execute procedure public.handle_updated_at();
create trigger set_updated_at_tasks before update on public.tasks for each row execute procedure public.handle_updated_at();

-- 2. Audit log trigger procedure
create or replace function public.log_audit_action()
returns trigger as $$
declare
    rec_id uuid;
    perf_by uuid;
begin
    if (tg_op = 'DELETE') then
        rec_id := coalesce(old.id, null);
    else
        rec_id := coalesce(new.id, null);
    end if;

    -- Retrieve active user from setting if available (Supabase context)
    begin
        perf_by := auth.uid();
    exception when others then
        perf_by := null;
    end;

    insert into public.audit_logs (table_name, action, record_id, old_data, new_data, performed_by)
    values (
        tg_table_name,
        tg_op,
        rec_id,
        case when tg_op in ('UPDATE', 'DELETE') then to_jsonb(old) else null end,
        case when tg_op in ('INSERT', 'UPDATE') then to_jsonb(new) else null end,
        perf_by
    );
    return null;
end;
$$ language plpgsql;

-- Attach audit triggers
create trigger audit_profiles_changes after insert or update or delete on public.profiles for each row execute procedure public.log_audit_action();
create trigger audit_projects_changes after insert or update or delete on public.projects for each row execute procedure public.log_audit_action();
create trigger audit_tasks_changes after insert or update or delete on public.tasks for each row execute procedure public.log_audit_action();
create trigger audit_assignments_changes after insert or update or delete on public.assignments for each row execute procedure public.log_audit_action();

-- ==========================================
-- INDEXES FOR PERFORMANCE
-- ==========================================
create index idx_profiles_role on public.profiles(role_id);
create index idx_classroom_members_classroom on public.classroom_members(classroom_id);
create index idx_classroom_members_profile on public.classroom_members(profile_id);
create index idx_assignments_classroom on public.assignments(classroom_id);
create index idx_submissions_assignment on public.submissions(assignment_id);
create index idx_submissions_student on public.submissions(student_id);
create index idx_project_members_project on public.project_members(project_id);
create index idx_project_members_profile on public.project_members(profile_id);
create index idx_tasks_project on public.tasks(project_id);
create index idx_tasks_assignee on public.tasks(assignee_id);
create index idx_notifications_profile on public.notifications(profile_id);
create index idx_notifications_unread on public.notifications(profile_id) where is_read = false;
create index idx_attendance_profile_date on public.attendance(profile_id, attendance_date);
create index idx_commits_repository on public.commits(repository_id);
create index idx_messages_channel on public.messages(channel_id);
create index idx_files_project on public.files(project_id);
create index idx_files_classroom on public.files(classroom_id);

-- ==========================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================

-- Enable RLS on core tables
alter table public.profiles enable row level security;
alter table public.classrooms enable row level security;
alter table public.classroom_members enable row level security;
alter table public.assignments enable row level security;
alter table public.submissions enable row level security;
alter table public.projects enable row level security;
alter table public.project_members enable row level security;
alter table public.tasks enable row level security;
alter table public.meetings enable row level security;
alter table public.notifications enable row level security;
alter table public.attendance enable row level security;
alter table public.chat_channels enable row level security;
alter table public.messages enable row level security;
alter table public.files enable row level security;

-- Profiles Policies
create policy "Allow public read of profiles" on public.profiles for select using (true);
create policy "Allow users to update own profile" on public.profiles for update using (auth.uid() = id);

-- Classrooms Policies
create policy "Allow users to view classrooms they are member of" on public.classrooms for select using (
    exists (
        select 1 from public.classroom_members 
        where classroom_members.classroom_id = classrooms.id and classroom_members.profile_id = auth.uid()
    ) or exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role_id = 'super_admin'
    )
);
create policy "Allow admins and managers to create classrooms" on public.classrooms for insert with check (
    exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role_id in ('super_admin', 'manager')
    )
);

-- Tasks Policies
create policy "Allow users to view tasks for projects they belong to" on public.tasks for select using (
    exists (
        select 1 from public.project_members
        where project_members.project_id = tasks.project_id and project_members.profile_id = auth.uid()
    ) or exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role_id in ('super_admin', 'manager')
    )
);
create policy "Allow admins and managers to modify tasks" on public.tasks for all using (
    exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role_id in ('super_admin', 'manager')
    )
);
create policy "Allow assignee to update status of task" on public.tasks for update using (
    assignee_id = auth.uid()
) with check (
    status in ('todo', 'in_progress', 'review', 'completed')
);
