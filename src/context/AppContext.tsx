'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { db, Profile, Task, Project, Classroom, Assignment, Submission, Meeting, ChatChannel, ChatMessage, Commit, Notification, Attendance } from '../lib/db';

interface AppContextType {
  currentUser: Profile;
  setCurrentUserById: (id: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  activeView: string;
  setActiveView: (view: string) => void;
  
  // Database States & Actions
  profiles: Profile[];
  projects: Project[];
  tasks: Task[];
  classrooms: Classroom[];
  assignments: Assignment[];
  submissions: Submission[];
  meetings: Meeting[];
  channels: ChatChannel[];
  commits: Commit[];
  notifications: Notification[];
  attendance: Attendance[];
  
  refreshData: () => void;
  addTask: (task: Omit<Task, 'id' | 'created_at'>) => void;
  updateTaskStatus: (id: string, status: Task['status']) => void;
  addProject: (proj: Omit<Project, 'id' | 'progress'>) => void;
  updateProjectProgress: (id: string, progress: number) => void;
  addClassroom: (cls: Omit<Classroom, 'id'>) => void;
  addAssignment: (assign: Omit<Assignment, 'id'>) => void;
  submitAssignment: (sub: Omit<Submission, 'id' | 'status' | 'submitted_at'>) => void;
  gradeSubmission: (id: string, status: Submission['status'], grade: string, feedback: string) => void;
  addMeeting: (meet: Omit<Meeting, 'id'>) => void;
  sendMessage: (channelId: string, content: string, fileInfo?: { url: string; name: string }) => void;
  addReaction: (messageId: string, emoji: string) => void;
  checkIn: () => void;
  checkOut: () => void;
  markNotificationRead: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<Profile>(db.getProfiles()[0]);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeView, setActiveView] = useState<string>('dashboard');

  // DB states
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [channels, setChannels] = useState<ChatChannel[]>([]);
  const [commits, setCommits] = useState<Commit[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);

  // Load initial settings
  useEffect(() => {
    // Current user default (Sarah Jenkins)
    const storedUser = localStorage.getItem('hexacore_active_user_id') || 'user-sarah';
    const profile = db.getProfileById(storedUser);
    if (profile) {
      setCurrentUser(profile);
    }
    
    // Theme setup
    const storedTheme = localStorage.getItem('theme') as 'light' | 'dark' || 'light';
    setTheme(storedTheme);
    if (storedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    refreshData();
  }, []);

  const refreshData = () => {
    setProfiles(db.getProfiles());
    setProjects(db.getProjects());
    setTasks(db.getTasks());
    setClassrooms(db.getClassrooms());
    setAssignments(db.getAssignments());
    setSubmissions(db.getSubmissions());
    setMeetings(db.getMeetings());
    setChannels(db.getChannels());
    setCommits(db.getCommits());
    if (currentUser) {
      setNotifications(db.getNotifications(currentUser.id));
      const todayStr = new Date().toISOString().split('T')[0];
      setAttendance(db.getAttendance().filter(a => a.profile_id === currentUser.id));
    }
  };

  useEffect(() => {
    if (currentUser) {
      setNotifications(db.getNotifications(currentUser.id));
      setAttendance(db.getAttendance().filter(a => a.profile_id === currentUser.id));
    }
  }, [currentUser]);

  const setCurrentUserById = (id: string) => {
    const profile = db.getProfileById(id);
    if (profile) {
      setCurrentUser(profile);
      localStorage.setItem('hexacore_active_user_id', id);
      refreshData();
    }
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleAddTask = (taskData: Omit<Task, 'id' | 'created_at'>) => {
    db.addTask(taskData);
    refreshData();
  };

  const handleUpdateTaskStatus = (id: string, status: Task['status']) => {
    db.updateTaskStatus(id, status);
    refreshData();
  };

  const handleAddProject = (projData: Omit<Project, 'id' | 'progress'>) => {
    db.addProject(projData);
    refreshData();
  };

  const handleUpdateProjectProgress = (id: string, progress: number) => {
    db.updateProjectProgress(id, progress);
    refreshData();
  };

  const handleAddClassroom = (clsData: Omit<Classroom, 'id'>) => {
    db.addClassroom(clsData);
    refreshData();
  };

  const handleAddAssignment = (assignData: Omit<Assignment, 'id'>) => {
    db.addAssignment(assignData);
    refreshData();
  };

  const handleSubmitAssignment = (subData: Omit<Submission, 'id' | 'status' | 'submitted_at'>) => {
    db.submitAssignment(subData);
    refreshData();
  };

  const handleGradeSubmission = (id: string, status: Submission['status'], grade: string, feedback: string) => {
    db.gradeSubmission(id, status, grade, feedback);
    refreshData();
  };

  const handleAddMeeting = (meetData: Omit<Meeting, 'id'>) => {
    db.addMeeting(meetData);
    refreshData();
  };

  const handleSendMessage = (channelId: string, content: string, fileInfo?: { url: string; name: string }) => {
    if (!currentUser) return;
    db.sendMessage(channelId, currentUser.id, content, fileInfo);
    refreshData();
  };

  const handleAddReaction = (messageId: string, emoji: string) => {
    if (!currentUser) return;
    db.addReaction(messageId, emoji, currentUser.id);
    refreshData();
  };

  const handleCheckIn = () => {
    if (!currentUser) return;
    db.checkIn(currentUser.id);
    refreshData();
  };

  const handleCheckOut = () => {
    if (!currentUser) return;
    db.checkOut(currentUser.id);
    refreshData();
  };

  const handleMarkRead = (id: string) => {
    db.markNotificationRead(id);
    refreshData();
  };

  // Prevent loading state issues

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUserById,
        theme,
        toggleTheme,
        activeView,
        setActiveView,
        profiles,
        projects,
        tasks,
        classrooms,
        assignments,
        submissions,
        meetings,
        channels,
        commits,
        notifications,
        attendance,
        refreshData,
        addTask: handleAddTask,
        updateTaskStatus: handleUpdateTaskStatus,
        addProject: handleAddProject,
        updateProjectProgress: handleUpdateProjectProgress,
        addClassroom: handleAddClassroom,
        addAssignment: handleAddAssignment,
        submitAssignment: handleSubmitAssignment,
        gradeSubmission: handleGradeSubmission,
        addMeeting: handleAddMeeting,
        sendMessage: handleSendMessage,
        addReaction: handleAddReaction,
        checkIn: handleCheckIn,
        checkOut: handleCheckOut,
        markNotificationRead: handleMarkRead
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
