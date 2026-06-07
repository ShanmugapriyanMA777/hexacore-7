'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, BookOpen, Layers, MessageSquare, Terminal, Cpu, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-blue-500 selection:text-white transition-colors duration-300">
      {/* Header */}
      <header className="w-full max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          </div>
          <div>
            <span className="font-bold tracking-tight text-lg text-slate-950 dark:text-white">HEXACORE</span>
            <p className="text-[10px] text-slate-500 tracking-widest uppercase -mt-1 font-semibold">Technologies Platform</p>
          </div>
        </div>
        
        <Link 
          href="/login" 
          className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-850 shadow-sm transition-all"
        >
          Sign In
        </Link>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-16 md:py-24 flex flex-col items-center text-center justify-center relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 mb-8 border border-blue-500/20">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>The Unified Workspace for Modern Engineering Teams</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl text-slate-950 dark:text-white leading-[1.15] mb-6">
          Where Engineering <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">Meets Continuous Learning</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed">
          Hexacore integrates task management, developer workspaces, continuous classrooms, and real-time team collaboration in one glassmorphic dashboard.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-20 justify-center">
          <Link
            href="/login"
            className="group px-8 py-4 rounded-xl text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
          >
            <span>Launch Workspace</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#features"
            className="px-8 py-4 rounded-xl text-base font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100/50 dark:hover:bg-slate-800 shadow-sm transition-all"
          >
            Explore Features
          </a>
        </div>

        {/* Feature Grid */}
        <section id="features" className="w-full pt-12 border-t border-slate-200/60 dark:border-slate-800/60">
          <div className="text-left mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Built for High-Growth Dev Teams</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">All-in-one features customized to fit developer sprints and structured mentoring programs.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="glass-card p-8 rounded-2xl text-left border border-slate-200/50 dark:border-slate-850/50 bg-white/50 dark:bg-slate-900/40">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6 border border-blue-500/20">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2">Sprint Task Board</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Visual Kanban boards featuring priority weights (Critical, High, Medium, Low) and smooth drag-and-drop mechanics.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-card p-8 rounded-2xl text-left border border-slate-200/50 dark:border-slate-850/50 bg-white/50 dark:bg-slate-900/40">
              <div className="w-12 h-12 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-6 border border-violet-500/20">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2">Classroom Sprints</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Google Classroom inspired training modules, assignments upload portal, student repository submission, and interactive grading.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-card p-8 rounded-2xl text-left border border-slate-200/50 dark:border-slate-850/50 bg-white/50 dark:bg-slate-900/40">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6 border border-emerald-500/20">
                <Terminal className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2">GitHub Telemetry</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Connect external code repositories to track branch activities, pull requests, open issues, and commit telemetry.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="glass-card p-8 rounded-2xl text-left border border-slate-200/50 dark:border-slate-850/50 bg-white/50 dark:bg-slate-900/40">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center mb-6 border border-orange-500/20">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2">Slack-like Chat</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Dynamic discussion threads, team channels, emoji feedback loops, and attachment sharing, powered by Supabase style reactivity.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="glass-card p-8 rounded-2xl text-left border border-slate-200/50 dark:border-slate-850/50 bg-white/50 dark:bg-slate-900/40">
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400 flex items-center justify-center mb-6 border border-pink-500/20">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2">HexaAI Copilot</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Your OpenAI architecture companion capable of generating project summaries, reporting performance metrics, and explaining tasks.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="glass-card p-8 rounded-2xl text-left border border-slate-200/50 dark:border-slate-850/50 bg-white/50 dark:bg-slate-900/40">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-6 border border-amber-500/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2">Meeting System</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Interactive schedule calendar, automatic Google Meet connection, and dashboard direct-join meetings links.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/50 dark:border-slate-900 py-8 text-center text-xs text-slate-400">
        <p>&copy; {new Date().getFullYear()} Hexacore Technologies. All rights reserved. Built with Next.js 15 & Supabase.</p>
      </footer>
    </div>
  );
}
