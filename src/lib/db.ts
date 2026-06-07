// ==========================================
// HEXACORE PLATFORM - LOCAL STORAGE PERSISTED MOCK DB & SUPABASE CLIENT ADAPTER
// ==========================================

import { supabase } from './supabase';

export interface Profile {
  id: string;
  email: string;
  role: 'super_admin' | 'manager' | 'employee';
  full_name: string;
  avatar_url: string;
  department: string;
  productivity_score: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  github_repo: string;
  deadline: string;
  progress: number;
}

export interface Task {
  id: string;
  project_id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'todo' | 'in_progress' | 'review' | 'completed';
  due_date: string;
  assignee_id: string;
  created_at: string;
}

export interface Classroom {
  id: string;
  name: string;
  description: string;
  mentor_id: string;
  mentor_name: string;
}

export interface Assignment {
  id: string;
  classroom_id: string;
  title: string;
  instructions: string;
  due_date: string;
  file_urls: string[];
}

export interface Submission {
  id: string;
  assignment_id: string;
  student_id: string;
  file_urls: string[];
  comments: string;
  github_link?: string;
  status: 'pending' | 'in_progress' | 'submitted' | 'approved' | 'rejected';
  grade?: string;
  feedback?: string;
  submitted_at: string;
}

export interface Meeting {
  id: string;
  title: string;
  description: string;
  google_meet_link: string;
  start_time: string;
  duration_mins: number;
  created_by: string;
}

export interface ChatChannel {
  id: string;
  name: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  channel_id: string;
  sender_id: string;
  sender_name: string;
  sender_avatar: string;
  content: string;
  file_url?: string;
  file_name?: string;
  created_at: string;
  reactions: { emoji: string; count: number; users: string[] }[];
}

export interface Attendance {
  id: string;
  profile_id: string;
  check_in: string;
  check_out?: string;
  work_hours?: number;
  date: string;
}

export interface Commit {
  id: string;
  project_id: string;
  sha: string;
  message: string;
  author_name: string;
  author_avatar: string;
  commit_date: string;
}

export interface Notification {
  id: string;
  profile_id: string;
  title: string;
  message: string;
  type: string;
  is_read: boolean;
  created_at: string;
}

// Initial Mock Data matching UI screenshots
const INITIAL_PROFILES: Profile[] = [
  {
    id: 'user-sarah',
    email: 'sarah.jenkins@hexacore.com',
    role: 'super_admin',
    full_name: 'Sarah Jenkins',
    avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    department: 'Engineering',
    productivity_score: 95
  },
  {
    id: 'user-alex',
    email: 'alex.rivera@hexacore.com',
    role: 'manager',
    full_name: 'Alex Rivera',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    department: 'DevOps & Cloud',
    productivity_score: 88
  },
  {
    id: 'user-david',
    email: 'david.chen@hexacore.com',
    role: 'employee',
    full_name: 'David Chen',
    avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    department: 'Frontend Engineering',
    productivity_score: 92
  },
  {
    id: 'user-emily',
    email: 'emily.watson@hexacore.com',
    role: 'employee',
    full_name: 'Emily Watson',
    avatar_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
    department: 'Backend Systems',
    productivity_score: 91
  },
  {
    id: 'user-marcus',
    email: 'marcus.vance@hexacore.com',
    role: 'employee',
    full_name: 'Marcus Vance',
    avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    department: 'QA & Testing',
    productivity_score: 85
  }
];

const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-hexacore',
    name: 'Hexacore Enterprise Suite',
    description: 'Core Next.js platform integrating JIRA, Google Classroom, Slack & GitHub.',
    github_repo: 'hexacore-platform/enterprise-suite',
    deadline: '2026-06-30',
    progress: 75
  },
  {
    id: 'proj-cloud',
    name: 'Hexacore Cloud Portal',
    description: 'Serverless deployment gateways and real-time dashboard analytics.',
    github_repo: 'hexacore-platform/cloud-portal',
    deadline: '2026-07-15',
    progress: 45
  }
];

const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    project_id: 'proj-hexacore',
    title: 'Profile PostgreSQL relational database schema',
    description: 'Measure execution latencies for complex tables and profile key RLS rules.',
    priority: 'high',
    status: 'todo',
    due_date: '2026-06-15',
    assignee_id: 'user-alex',
    created_at: '2026-06-05T10:00:00Z'
  },
  {
    id: 'task-2',
    project_id: 'proj-hexacore',
    title: 'Migrate server endpoints to @google/genai SDK',
    description: 'Ensure we initialize with GoogleGenAI client rather than legacy vertex AI scripts.',
    priority: 'critical',
    status: 'in_progress',
    due_date: '2026-06-08',
    assignee_id: 'user-david',
    created_at: '2026-06-06T09:00:00Z'
  },
  {
    id: 'task-3',
    project_id: 'proj-cloud',
    title: 'Integrate fully interactive Recharts for analytics dashboard',
    description: 'Plot employee activity logs, classroom assignments pass rates and timelines.',
    priority: 'medium',
    status: 'review',
    due_date: '2026-06-06',
    assignee_id: 'user-emily',
    created_at: '2026-06-05T08:00:00Z'
  },
  {
    id: 'task-4',
    project_id: 'proj-cloud',
    title: 'Deploy baseline production bundle testing assets',
    description: 'Generate static assets and configure reverse proxy layers for optimization.',
    priority: 'low',
    status: 'completed',
    due_date: '2026-06-04',
    assignee_id: 'user-emily',
    created_at: '2026-06-03T14:00:00Z'
  }
];

const INITIAL_CLASSROOMS: Classroom[] = [
  {
    id: 'class-frontend',
    name: 'Advanced React 19 & Next.js 15 Architectures',
    description: 'Master dynamic Server Actions, concurrent rendering patterns, server components optimizations, and memory profiling techniques.',
    mentor_id: 'user-sarah',
    mentor_name: 'Sarah Jenkins'
  },
  {
    id: 'class-ai',
    name: 'Gemini 3 LLM Model Tool Integration Masterclass',
    description: 'Learn to configure high-performance systems with function calling and contextual sub-agents.',
    mentor_id: 'user-alex',
    mentor_name: 'Alex Rivera'
  }
];

const INITIAL_ASSIGNMENTS: Assignment[] = [
  {
    id: 'assign-1',
    classroom_id: 'class-frontend',
    title: 'Advanced React 19 Forms hooks integration',
    instructions: 'Build a multi-step form leveraging useActionState, useFormStatus, and optimistic UI elements. Ensure strict Zod compliance.',
    due_date: '2026-06-12',
    file_urls: ['/materials/react19_forms.pdf']
  }
];

const INITIAL_SUBMISSIONS: Submission[] = [
  {
    id: 'sub-1',
    assignment_id: 'assign-1',
    student_id: 'user-david',
    file_urls: ['/submissions/david_forms_hw.zip'],
    comments: 'Completed steps 1-5, optimized server state triggers.',
    github_link: 'https://github.com/davidchen/react19-forms-demo',
    status: 'submitted',
    submitted_at: '2026-06-05T22:00:00Z'
  }
];

const INITIAL_MEETINGS: Meeting[] = [
  {
    id: 'meet-1',
    title: 'Hexacore Daily Standup Meeting',
    description: 'Sync on sprint tasks, address roadblocks and update timeline.',
    google_meet_link: 'https://meet.google.com/abc-defg-hij',
    start_time: '2026-06-08T10:00:00Z',
    duration_mins: 30,
    created_by: 'user-sarah'
  },
  {
    id: 'meet-2',
    title: 'Architecture Review: AI Agent pipelines',
    description: 'Walkthrough server setups and function call checks.',
    google_meet_link: 'https://meet.google.com/xyz-uvwx-yza',
    start_time: '2026-06-08T14:30:00Z',
    duration_mins: 60,
    created_by: 'user-alex'
  }
];

const INITIAL_CHANNELS: ChatChannel[] = [
  { id: 'chan-general', name: 'general', description: 'General announcements and chatter' },
  { id: 'chan-engineering', name: 'engineering', description: 'Technical discussions and code reviews' },
  { id: 'chan-design', name: 'design', description: 'UI/UX layout specifications' }
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    channel_id: 'chan-engineering',
    sender_id: 'user-emily',
    sender_name: 'Emily Watson',
    sender_avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
    content: 'Just pushed commit a718b5b finalizing the glassmorphic card variables. Let me know what you think!',
    created_at: '2026-06-06T20:10:00Z',
    reactions: [{ emoji: '👍', count: 2, users: ['user-david', 'user-sarah'] }]
  },
  {
    id: 'msg-2',
    channel_id: 'chan-engineering',
    sender_id: 'user-david',
    sender_name: 'David Chen',
    sender_avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    content: 'Looks awesome! The blur-filter on dark-mode is really smooth.',
    created_at: '2026-06-06T20:15:00Z',
    reactions: [{ emoji: '🔥', count: 1, users: ['user-emily'] }]
  }
];

const INITIAL_COMMITS: Commit[] = [
  {
    id: 'c-1',
    project_id: 'proj-hexacore',
    sha: 'a718b5b',
    message: 'style: finalized glassmorphic navigation layouts',
    author_name: 'Emily Watson',
    author_avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
    commit_date: '2026-06-06T20:10:00Z'
  },
  {
    id: 'c-2',
    project_id: 'proj-hexacore',
    sha: 'f0c4391',
    message: 'feat: setup PostgreSQL schemas & trigger functions',
    author_name: 'Alex Rivera',
    author_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    commit_date: '2026-06-05T16:40:00Z'
  }
];

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n-1',
    profile_id: 'user-sarah',
    title: 'New Submission',
    message: 'David Chen submitted work for "Advanced React 19 Forms hooks integration"',
    type: 'submission',
    is_read: false,
    created_at: '2026-06-05T22:00:00Z'
  },
  {
    id: 'n-2',
    profile_id: 'user-sarah',
    title: 'Task Milestone Completed',
    message: 'Emily Watson marked "Deploy baseline production bundle testing assets" as Completed.',
    type: 'task',
    is_read: true,
    created_at: '2026-06-04T14:00:00Z'
  }
];

// Helper to get or init localStorage
function getStore<T>(key: string, initial: T[]): T[] {
  if (typeof window === 'undefined') return initial;
  const raw = localStorage.getItem(`hexacore_${key}`);
  if (!raw) {
    localStorage.setItem(`hexacore_${key}`, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(raw);
}

function setStore<T>(key: string, data: T[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(`hexacore_${key}`, JSON.stringify(data));
}

// Check if using local mock
const isMock = () => {
  return process.env.NEXT_PUBLIC_USE_MOCK !== 'false';
};

const isUuid = (val: string) => {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(val);
};

// Database Adaptor Engine
export const db = {
  // Profiles
  getProfiles: async (): Promise<Profile[]> => {
    if (isMock()) return getStore('profiles', INITIAL_PROFILES);
    const { data, error } = await supabase.from('profiles').select('*');
    if (error) {
      console.error(error);
      return getStore('profiles', INITIAL_PROFILES);
    }
    return (data || []).map((row: any) => ({
      id: row.id,
      email: row.email,
      role: row.role_id as Profile['role'],
      full_name: row.full_name,
      avatar_url: row.avatar_url || '',
      department: row.department || '',
      productivity_score: parseFloat(row.productivity_score) || 0
    }));
  },
  getProfileById: async (id: string): Promise<Profile | undefined> => {
    if (isMock()) return (await db.getProfiles()).find(p => p.id === id);
    if (!isUuid(id)) return (await db.getProfiles()).find(p => p.id === id) || undefined;
    const { data, error } = await supabase.from('profiles').select('*').eq('id', id).single();
    if (error) {
      console.error(error);
      return (getStore('profiles', INITIAL_PROFILES)).find(p => p.id === id);
    }
    if (!data) return undefined;
    return {
      id: data.id,
      email: data.email,
      role: data.role_id as Profile['role'],
      full_name: data.full_name,
      avatar_url: data.avatar_url || '',
      department: data.department || '',
      productivity_score: parseFloat(data.productivity_score) || 0
    };
  },
  updateProfileScore: async (id: string, score: number) => {
    if (isMock()) {
      const profiles = await db.getProfiles();
      const target = profiles.find(p => p.id === id);
      if (target) {
        target.productivity_score = parseFloat(score.toFixed(1));
        setStore('profiles', profiles);
      }
      return;
    }
    if (!isUuid(id)) return;
    await supabase.from('profiles').update({ productivity_score: parseFloat(score.toFixed(1)) }).eq('id', id);
  },

  // Projects
  getProjects: async (): Promise<Project[]> => {
    if (isMock()) return getStore('projects', INITIAL_PROJECTS);
    const { data, error } = await supabase.from('projects').select('*');
    if (error) {
      console.error(error);
      return getStore('projects', INITIAL_PROJECTS);
    }
    return data as Project[];
  },
  addProject: async (proj: Omit<Project, 'id' | 'progress'>) => {
    if (isMock()) {
      const list = await db.getProjects();
      const newProj: Project = { ...proj, id: `proj-${Date.now()}`, progress: 0 };
      list.push(newProj);
      setStore('projects', list);
      return newProj;
    }
    const { data, error } = await supabase.from('projects').insert([{ ...proj, progress: 0 }]).select().single();
    if (error) throw error;
    return data as Project;
  },
  updateProjectProgress: async (id: string, progress: number) => {
    if (isMock()) {
      const list = await db.getProjects();
      const target = list.find(p => p.id === id);
      if (target) {
        target.progress = Math.min(100, Math.max(0, progress));
        setStore('projects', list);
      }
      return;
    }
    if (!isUuid(id)) return;
    await supabase.from('projects').update({ progress: Math.min(100, Math.max(0, progress)) }).eq('id', id);
  },

  // Tasks
  getTasks: async (): Promise<Task[]> => {
    if (isMock()) return getStore('tasks', INITIAL_TASKS);
    const { data, error } = await supabase.from('tasks').select('*');
    if (error) {
      console.error(error);
      return getStore('tasks', INITIAL_TASKS);
    }
    return data as Task[];
  },
  addTask: async (task: Omit<Task, 'id' | 'created_at'>) => {
    if (isMock()) {
      const list = await db.getTasks();
      const newTask: Task = {
        ...task,
        id: `task-${Date.now()}`,
        created_at: new Date().toISOString()
      };
      list.push(newTask);
      setStore('tasks', list);

      await db.addNotification({
        profile_id: task.assignee_id,
        title: 'Task Assigned',
        message: `You have been assigned the task: "${task.title}"`,
        type: 'task'
      });
      return newTask;
    }
    const { data, error } = await supabase.from('tasks').insert([task]).select().single();
    if (error) throw error;

    await db.addNotification({
      profile_id: task.assignee_id,
      title: 'Task Assigned',
      message: `You have been assigned the task: "${task.title}"`,
      type: 'task'
    });
    return data as Task;
  },
  updateTaskStatus: async (id: string, status: Task['status']) => {
    if (isMock()) {
      const list = await db.getTasks();
      const target = list.find(t => t.id === id);
      if (target) {
        target.status = status;
        setStore('tasks', list);

        if (status === 'completed') {
          const profiles = await db.getProfiles();
          const admin = profiles.find(p => p.role === 'super_admin');
          if (admin) {
            await db.addNotification({
              profile_id: admin.id,
              title: 'Task Completed',
              message: `${(await db.getProfileById(target.assignee_id))?.full_name || 'An employee'} completed "${target.title}"`,
              type: 'task'
            });
          }
        }
      }
      return;
    }
    if (!isUuid(id)) return;
    await supabase.from('tasks').update({ status }).eq('id', id);
    if (status === 'completed') {
      const { data: target } = await supabase.from('tasks').select('*').eq('id', id).single();
      const profiles = await db.getProfiles();
      const admin = profiles.find(p => p.role === 'super_admin');
      if (admin && target) {
        await db.addNotification({
          profile_id: admin.id,
          title: 'Task Completed',
          message: `${(await db.getProfileById(target.assignee_id))?.full_name || 'An employee'} completed "${target.title}"`,
          type: 'task'
        });
      }
    }
  },

  // Classrooms
  getClassrooms: async (): Promise<Classroom[]> => {
    if (isMock()) return getStore('classrooms', INITIAL_CLASSROOMS);
    const { data, error } = await supabase.from('classrooms').select('*, profiles!created_by(id, full_name)');
    if (error) {
      console.error(error);
      return getStore('classrooms', INITIAL_CLASSROOMS);
    }
    return (data || []).map((row: any) => ({
      id: row.id,
      name: row.name,
      description: row.description || '',
      mentor_id: row.profiles?.id || row.created_by || '',
      mentor_name: row.profiles?.full_name || 'Unknown Mentor'
    }));
  },
  addClassroom: async (cls: Omit<Classroom, 'id'>) => {
    if (isMock()) {
      const list = await db.getClassrooms();
      const newCls = { ...cls, id: `class-${Date.now()}` };
      list.push(newCls);
      setStore('classrooms', list);
      return newCls;
    }
    const { data, error } = await supabase
      .from('classrooms')
      .insert([{
        name: cls.name,
        description: cls.description,
        created_by: cls.mentor_id
      }])
      .select('*, profiles!created_by(id, full_name)')
      .single();
    if (error) throw error;
    return {
      id: data.id,
      name: data.name,
      description: data.description || '',
      mentor_id: data.profiles?.id || data.created_by || '',
      mentor_name: data.profiles?.full_name || cls.mentor_name
    } as Classroom;
  },

  // Assignments
  getAssignments: async (): Promise<Assignment[]> => {
    if (isMock()) return getStore('assignments', INITIAL_ASSIGNMENTS);
    const { data, error } = await supabase.from('assignments').select('*');
    if (error) {
      console.error(error);
      return getStore('assignments', INITIAL_ASSIGNMENTS);
    }
    return data as Assignment[];
  },
  addAssignment: async (assign: Omit<Assignment, 'id'>) => {
    if (isMock()) {
      const list = await db.getAssignments();
      const newAssign = { ...assign, id: `assign-${Date.now()}` };
      list.push(newAssign);
      setStore('assignments', list);

      const profiles = await db.getProfiles();
      for (const p of profiles) {
        if (p.role === 'employee') {
          await db.addNotification({
            profile_id: p.id,
            title: 'New Assignment',
            message: `New assignment uploaded: "${assign.title}"`,
            type: 'classroom'
          });
        }
      }
      return newAssign;
    }
    const { data, error } = await supabase.from('assignments').insert([assign]).select().single();
    if (error) throw error;

    const profiles = await db.getProfiles();
    for (const p of profiles) {
      if (p.role === 'employee') {
        await db.addNotification({
          profile_id: p.id,
          title: 'New Assignment',
          message: `New assignment uploaded: "${assign.title}"`,
          type: 'classroom'
        });
      }
    }
    return data as Assignment;
  },

  // Submissions
  getSubmissions: async (): Promise<Submission[]> => {
    if (isMock()) return getStore('submissions', INITIAL_SUBMISSIONS);
    const { data, error } = await supabase.from('submissions').select('*');
    if (error) {
      console.error(error);
      return getStore('submissions', INITIAL_SUBMISSIONS);
    }
    return data as Submission[];
  },
  submitAssignment: async (sub: Omit<Submission, 'id' | 'status' | 'submitted_at'>) => {
    if (isMock()) {
      const list = await db.getSubmissions();
      const existingIdx = list.findIndex(s => s.assignment_id === sub.assignment_id && s.student_id === sub.student_id);
      
      const submissionData: Submission = {
        id: existingIdx >= 0 ? list[existingIdx].id : `sub-${Date.now()}`,
        ...sub,
        status: 'submitted',
        submitted_at: new Date().toISOString()
      };

      if (existingIdx >= 0) {
        list[existingIdx] = submissionData;
      } else {
        list.push(submissionData);
      }
      setStore('submissions', list);

      const profiles = await db.getProfiles();
      for (const p of profiles) {
        if (p.role === 'super_admin' || p.role === 'manager') {
          await db.addNotification({
            profile_id: p.id,
            title: 'Work Submitted',
            message: `${(await db.getProfileById(sub.student_id))?.full_name} submitted work for review.`,
            type: 'classroom'
          });
        }
      }
      return submissionData;
    }

    const submissionData = {
      ...sub,
      status: 'submitted',
      submitted_at: new Date().toISOString()
    };
    const { data, error } = await supabase.from('submissions').upsert([submissionData]).select().single();
    if (error) throw error;

    const profiles = await db.getProfiles();
    for (const p of profiles) {
      if (p.role === 'super_admin' || p.role === 'manager') {
        await db.addNotification({
          profile_id: p.id,
          title: 'Work Submitted',
          message: `${(await db.getProfileById(sub.student_id))?.full_name} submitted work for review.`,
          type: 'classroom'
        });
      }
    }
    return data as Submission;
  },
  gradeSubmission: async (id: string, status: Submission['status'], grade: string, feedback: string) => {
    if (isMock()) {
      const list = await db.getSubmissions();
      const target = list.find(s => s.id === id);
      if (target) {
        target.status = status;
        target.grade = grade;
        target.feedback = feedback;
        setStore('submissions', list);

        await db.addNotification({
          profile_id: target.student_id,
          title: status === 'approved' ? 'Submission Approved!' : 'Submission Flagged',
          message: `Your assignment submission status was updated to ${status}. Grade: ${grade}`,
          type: 'classroom'
        });

        if (status === 'approved') {
          const scoreInc = grade === 'A+' ? 5 : grade === 'A' ? 3 : 1;
          const currentScore = (await db.getProfileById(target.student_id))?.productivity_score || 90;
          await db.updateProfileScore(target.student_id, Math.min(100, currentScore + scoreInc));
        }
      }
      return;
    }
    if (!isUuid(id)) return;
    await supabase.from('submissions').update({ status, grade, feedback }).eq('id', id);
    const { data: target } = await supabase.from('submissions').select('*').eq('id', id).single();
    if (target) {
      await db.addNotification({
        profile_id: target.student_id,
        title: status === 'approved' ? 'Submission Approved!' : 'Submission Flagged',
        message: `Your assignment submission status was updated to ${status}. Grade: ${grade}`,
        type: 'classroom'
      });

      if (status === 'approved') {
        const scoreInc = grade === 'A+' ? 5 : grade === 'A' ? 3 : 1;
        const currentScore = (await db.getProfileById(target.student_id))?.productivity_score || 90;
        await db.updateProfileScore(target.student_id, Math.min(100, currentScore + scoreInc));
      }
    }
  },

  // Meetings
  getMeetings: async (): Promise<Meeting[]> => {
    if (isMock()) return getStore('meetings', INITIAL_MEETINGS);
    const { data, error } = await supabase.from('meetings').select('*');
    if (error) {
      console.error(error);
      return getStore('meetings', INITIAL_MEETINGS);
    }
    return (data || []).map((row: any) => {
      const start = new Date(row.start_time).getTime();
      const end = new Date(row.end_time).getTime();
      const duration = Math.round((end - start) / (1000 * 60));
      return {
        id: row.id,
        title: row.title,
        description: row.description || '',
        google_meet_link: row.google_meet_link || '',
        start_time: row.start_time,
        duration_mins: isNaN(duration) ? 30 : duration,
        created_by: row.created_by || ''
      };
    });
  },
  addMeeting: async (meet: Omit<Meeting, 'id'>) => {
    if (isMock()) {
      const list = await db.getMeetings();
      const newMeet = { ...meet, id: `meet-${Date.now()}` };
      list.push(newMeet);
      setStore('meetings', list);

      const profiles = await db.getProfiles();
      for (const p of profiles) {
        await db.addNotification({
          profile_id: p.id,
          title: 'Meeting Scheduled',
          message: `"${meet.title}" is scheduled at ${new Date(meet.start_time).toLocaleString()}`,
          type: 'meeting'
        });
      }
      return newMeet;
    }
    const start = new Date(meet.start_time);
    const end = new Date(start.getTime() + (meet.duration_mins || 30) * 60 * 1000);
    const { data, error } = await supabase
      .from('meetings')
      .insert([{
        title: meet.title,
        description: meet.description,
        google_meet_link: meet.google_meet_link,
        start_time: meet.start_time,
        end_time: end.toISOString(),
        created_by: meet.created_by
      }])
      .select()
      .single();
    if (error) throw error;

    const profiles = await db.getProfiles();
    for (const p of profiles) {
      await db.addNotification({
        profile_id: p.id,
        title: 'Meeting Scheduled',
        message: `"${meet.title}" is scheduled at ${new Date(meet.start_time).toLocaleString()}`,
        type: 'meeting'
      });
    }
    return {
      id: data.id,
      title: data.title,
      description: data.description || '',
      google_meet_link: data.google_meet_link || '',
      start_time: data.start_time,
      duration_mins: meet.duration_mins,
      created_by: data.created_by
    } as Meeting;
  },

  // Chat Channels & Messages
  getChannels: async (): Promise<ChatChannel[]> => {
    if (isMock()) return getStore('channels', INITIAL_CHANNELS);
    const { data, error } = await supabase.from('chat_channels').select('*');
    if (error) {
      console.error(error);
      return getStore('channels', INITIAL_CHANNELS);
    }
    return data as ChatChannel[];
  },
  getMessages: async (channelId: string): Promise<ChatMessage[]> => {
    if (isMock()) return getStore('messages', INITIAL_MESSAGES).filter(m => m.channel_id === channelId);
    if (!isUuid(channelId)) return [];
    const { data, error } = await supabase
      .from('messages')
      .select('*, profiles!sender_id(full_name, avatar_url)')
      .eq('channel_id', channelId);
    if (error) {
      console.error(error);
      return [];
    }
    return (data || []).map((row: any) => ({
      id: row.id,
      channel_id: row.channel_id,
      sender_id: row.sender_id,
      sender_name: row.profiles?.full_name || 'Unknown',
      sender_avatar: row.profiles?.avatar_url || '',
      content: row.content,
      file_url: row.file_url || undefined,
      file_name: row.file_url ? row.file_url.split('/').pop() : undefined,
      created_at: row.created_at,
      reactions: (row.emoji_reactions || []) as ChatMessage['reactions']
    }));
  },
  sendMessage: async (channelId: string, senderId: string, content: string, fileInfo?: { url: string; name: string }) => {
    const sender = await db.getProfileById(senderId);
    if (!sender) return;

    if (isMock()) {
      const list = getStore('messages', INITIAL_MESSAGES);
      const newMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        channel_id: channelId,
        sender_id: senderId,
        sender_name: sender.full_name,
        sender_avatar: sender.avatar_url,
        content,
        file_url: fileInfo?.url,
        file_name: fileInfo?.name,
        created_at: new Date().toISOString(),
        reactions: []
      };
      list.push(newMsg);
      setStore('messages', list);
      return newMsg;
    }

    if (!isUuid(channelId) || !isUuid(senderId)) return;

    const msgData = {
      channel_id: channelId,
      sender_id: senderId,
      content,
      file_url: fileInfo?.url,
      emoji_reactions: []
    };
    const { data, error } = await supabase
      .from('messages')
      .insert([msgData])
      .select('*, profiles!sender_id(full_name, avatar_url)')
      .single();
    if (error) throw error;
    return {
      id: data.id,
      channel_id: data.channel_id,
      sender_id: data.sender_id,
      sender_name: data.profiles?.full_name || sender.full_name,
      sender_avatar: data.profiles?.avatar_url || sender.avatar_url,
      content: data.content,
      file_url: data.file_url || undefined,
      file_name: data.file_url ? data.file_url.split('/').pop() : undefined,
      created_at: data.created_at,
      reactions: (data.emoji_reactions || []) as ChatMessage['reactions']
    } as ChatMessage;
  },
  addReaction: async (messageId: string, emoji: string, userId: string) => {
    if (isMock()) {
      const list = getStore('messages', INITIAL_MESSAGES);
      const msg = list.find(m => m.id === messageId);
      if (msg) {
        const existing = msg.reactions.find(r => r.emoji === emoji);
        if (existing) {
          if (!existing.users.includes(userId)) {
            existing.users.push(userId);
            existing.count += 1;
          } else {
            existing.users = existing.users.filter(u => u !== userId);
            existing.count -= 1;
          }
        } else {
          msg.reactions.push({ emoji, count: 1, users: [userId] });
        }
        msg.reactions = msg.reactions.filter(r => r.count > 0);
        setStore('messages', list);
      }
      return;
    }

    if (!isUuid(messageId) || !isUuid(userId)) return;
    const { data: msg } = await supabase.from('messages').select('emoji_reactions').eq('id', messageId).single();
    if (msg) {
      let reactionsList = (msg.emoji_reactions || []) as ChatMessage['reactions'];
      const existing = reactionsList.find(r => r.emoji === emoji);
      if (existing) {
        if (!existing.users.includes(userId)) {
          existing.users.push(userId);
          existing.count += 1;
        } else {
          existing.users = existing.users.filter(u => u !== userId);
          existing.count -= 1;
        }
      } else {
        reactionsList.push({ emoji, count: 1, users: [userId] });
      }
      reactionsList = reactionsList.filter(r => r.count > 0);
      await supabase.from('messages').update({ emoji_reactions: reactionsList }).eq('id', messageId);
    }
  },

  // Commits & Repo
  getCommits: async (): Promise<Commit[]> => {
    if (isMock()) return getStore('commits', INITIAL_COMMITS);
    const { data, error } = await supabase
      .from('commits')
      .select('*, repositories!repository_id(project_id)')
      .order('commit_date', { ascending: false });
    if (error) {
      console.error(error);
      return getStore('commits', INITIAL_COMMITS);
    }
    return (data || []).map((row: any) => ({
      id: row.id,
      project_id: row.repositories?.project_id || '',
      sha: row.sha,
      message: row.message,
      author_name: row.author_name,
      author_avatar: row.author_avatar || '',
      commit_date: row.commit_date
    }));
  },
  addCommit: async (commit: Omit<Commit, 'id' | 'commit_date'>) => {
    if (isMock()) {
      const list = await db.getCommits();
      const newCommit = {
        ...commit,
        id: `commit-${Date.now()}`,
        commit_date: new Date().toISOString()
      };
      list.unshift(newCommit);
      setStore('commits', list);
      return newCommit;
    }
    const { data, error } = await supabase.from('commits').insert([commit]).select().single();
    if (error) throw error;
    return data as Commit;
  },

  // Notifications
  getNotifications: async (profileId: string): Promise<Notification[]> => {
    if (isMock()) return getStore('notifications', INITIAL_NOTIFICATIONS).filter(n => n.profile_id === profileId);
    if (!isUuid(profileId)) return [];
    const { data, error } = await supabase.from('notifications').select('*').eq('profile_id', profileId).order('created_at', { ascending: false });
    if (error) {
      console.error(error);
      return [];
    }
    return data as Notification[];
  },
  addNotification: async (n: Omit<Notification, 'id' | 'is_read' | 'created_at'>) => {
    if (isMock()) {
      const list = getStore('notifications', INITIAL_NOTIFICATIONS);
      const newNotif = {
        ...n,
        id: `n-${Date.now()}`,
        is_read: false,
        created_at: new Date().toISOString()
      };
      list.unshift(newNotif);
      setStore('notifications', list);
      return newNotif;
    }
    if (!isUuid(n.profile_id)) return {
      id: `n-mock`,
      profile_id: n.profile_id,
      title: n.title,
      message: n.message,
      type: n.type,
      is_read: false,
      created_at: new Date().toISOString()
    };
    const { data, error } = await supabase.from('notifications').insert([n]).select().single();
    if (error) throw error;
    return data as Notification;
  },
  markNotificationRead: async (id: string) => {
    if (isMock()) {
      const list = getStore('notifications', INITIAL_NOTIFICATIONS);
      const target = list.find(n => n.id === id);
      if (target) {
        target.is_read = true;
        setStore('notifications', list);
      }
      return;
    }
    if (!isUuid(id)) return;
    await supabase.from('notifications').update({ is_read: true }).eq('id', id);
  },

  // Attendance
  getAttendance: async (): Promise<Attendance[]> => {
    if (isMock()) return getStore<Attendance>('attendance', []);
    const { data, error } = await supabase.from('attendance').select('*');
    if (error) {
      console.error(error);
      return [];
    }
    return (data || []).map((row: any) => ({
      id: row.id,
      profile_id: row.profile_id,
      check_in: row.check_in,
      check_out: row.check_out || undefined,
      work_hours: row.work_hours ? parseFloat(row.work_hours) : undefined,
      date: row.attendance_date
    }));
  },
  checkIn: async (profileId: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    
    if (isMock()) {
      const list = getStore<Attendance>('attendance', []);
      const existing = list.find(a => a.profile_id === profileId && a.date === todayStr);
      if (!existing) {
        const newAttendance: Attendance = {
          id: `att-${Date.now()}`,
          profile_id: profileId,
          check_in: new Date().toISOString(),
          date: todayStr
        };
        list.push(newAttendance);
        setStore('attendance', list);
        return newAttendance;
      }
      return existing;
    }

    if (!isUuid(profileId)) {
      return {
        id: `att-mock`,
        profile_id: profileId,
        check_in: new Date().toISOString(),
        date: todayStr
      };
    }
    const { data: existing } = await supabase.from('attendance').select('*').eq('profile_id', profileId).eq('attendance_date', todayStr).maybeSingle();
    if (!existing) {
      const newAttendance = {
        profile_id: profileId,
        check_in: new Date().toISOString(),
        attendance_date: todayStr,
        status: 'present'
      };
      const { data, error } = await supabase.from('attendance').insert([newAttendance]).select().single();
      if (error) throw error;
      return {
        id: data.id,
        profile_id: data.profile_id,
        check_in: data.check_in,
        check_out: data.check_out || undefined,
        work_hours: data.work_hours ? parseFloat(data.work_hours) : undefined,
        date: data.attendance_date
      } as Attendance;
    }
    return {
      id: existing.id,
      profile_id: existing.profile_id,
      check_in: existing.check_in,
      check_out: existing.check_out || undefined,
      work_hours: existing.work_hours ? parseFloat(existing.work_hours) : undefined,
      date: existing.attendance_date
    } as Attendance;
  },
  checkOut: async (profileId: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    
    if (isMock()) {
      const list = getStore<Attendance>('attendance', []);
      const target = list.find(a => a.profile_id === profileId && a.date === todayStr);
      if (target && !target.check_out) {
        target.check_out = new Date().toISOString();
        const checkInTime = new Date(target.check_in).getTime();
        const checkOutTime = new Date(target.check_out).getTime();
        const diffHrs = (checkOutTime - checkInTime) / (1000 * 60 * 60);
        target.work_hours = parseFloat(diffHrs.toFixed(2));
        setStore('attendance', list);
        return target;
      }
      return target;
    }

    if (!isUuid(profileId)) {
      return {
        id: `att-mock`,
        profile_id: profileId,
        check_in: new Date().toISOString(),
        check_out: new Date().toISOString(),
        work_hours: 0.1,
        date: todayStr
      };
    }
    const { data: target } = await supabase.from('attendance').select('*').eq('profile_id', profileId).eq('attendance_date', todayStr).maybeSingle();
    if (target && !target.check_out) {
      const check_out = new Date().toISOString();
      const checkInTime = new Date(target.check_in).getTime();
      const checkOutTime = new Date(check_out).getTime();
      const work_hours = parseFloat(((checkOutTime - checkInTime) / (1000 * 60 * 60)).toFixed(2));
      const { data, error } = await supabase.from('attendance').update({ check_out, work_hours }).eq('id', target.id).select().single();
      if (error) throw error;
      return {
        id: data.id,
        profile_id: data.profile_id,
        check_in: data.check_in,
        check_out: data.check_out || undefined,
        work_hours: data.work_hours ? parseFloat(data.work_hours) : undefined,
        date: data.attendance_date
      } as Attendance;
    }
    return target ? {
      id: target.id,
      profile_id: target.profile_id,
      check_in: target.check_in,
      check_out: target.check_out || undefined,
      work_hours: target.work_hours ? parseFloat(target.work_hours) : undefined,
      date: target.attendance_date
    } as Attendance : undefined;
  }
};
