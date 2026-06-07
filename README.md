# Hexacore Enterprise Project Management & Learning Platform

Hexacore is a premium enterprise project management and continuous learning console built for high-performance software development companies. It merges task tracking (Jira/ClickUp style Kanban), educational sprint rooms (Google Classroom style), real-time channels (Slack style), commit tracking (GitHub integration), calendar meeting schedules, and AI productivity suggestions in a stunning glassmorphic interface.

---

## 🚀 Technology Stack
* **Framework**: Next.js 15 (App Router, Server Actions, React 19 concurrent features)
* **Language**: TypeScript
* **Styling**: Tailwind CSS v4 + HSL premium color tokens & Glassmorphism variables
* **Animations**: Framer Motion
* **Database**: PostgreSQL / Supabase
* **Realtime**: Supabase Realtime Channels
* **Analytics Charts**: Recharts (fully responsive wrappers)
* **Form Logic & Checks**: React Hook Form + Zod validation
* **AI Copilot**: OpenAI API compatible architecture

---

## 🛠️ Installation & Local Setup

### 1. Prerequisites
Ensure you have **Node.js v18.17.0** or higher installed.

### 2. Extract or clone the codebase
Navigate to the root directory of your project `hexacore-platform`:
```bash
cd hexacore-platform
```

### 3. Install packages
Run the package installer with legacy peer resolution (due to Next.js 15 / React 19 constraints):
```bash
npm install --legacy-peer-deps
```

### 4. Configure Environment Variables
Create a `.env.local` file in the root of the project:
```env
# Database Mode Configuration (true uses built-in LocalStorage simulator for instant running)
NEXT_PUBLIC_USE_MOCK=true

# Supabase Credentials (Required if NEXT_PUBLIC_USE_MOCK=false)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# OpenAI API Key (Required for real AI Copilot queries)
NEXT_PUBLIC_OPENAI_API_KEY=sk-proj-yourOpenAiApiKey...

# GitHub OAuth App Secrets (Optional for live repo telemetry)
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# Razorpay Ready Secrets (Optional for subscriptions or payment modules)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_yourKeyId
RAZORPAY_KEY_SECRET=yourKeySecret
```

### 5. Launch Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 🗄️ Supabase / PostgreSQL Schema Setup

To hook the platform up to a live Supabase instance:
1. Create a new project in the **Supabase Dashboard**.
2. Open the **SQL Editor** in the left-hand menu.
3. Click **New Query** and copy the contents of the [supabase_schema.sql](file:///C:/Users/shaisty%20priya/.gemini/antigravity-ide/scratch/hexacore-platform/supabase_schema.sql) file.
4. Paste the SQL query and hit **Run**. This will provision:
   * **19 tables** including profiles, classrooms, assignments, submissions, tasks, meetings, commits, notifications, and chat records.
   * **Performance indexes** for optimized query latencies.
   * **Row Level Security (RLS) policies** guarding student assignments and project code access.
   * **Trigger functions** auto-updating `updated_at` timestamps and generating log rows inside `audit_logs` for mutations.

---

## ⚡ Google Meet & GitHub Telemetry Integrations

### Google Meet Integration
Hexacore coordinates meeting invites automatically:
* Creating a meeting generates a custom meet URL wrapper.
* Calendar slots display the direct join button inside the team dashboard.

### GitHub Integration
To sync repositories:
* Provide the repo URL (e.g. `github.com/hexacore-platform/enterprise-suite`) inside the Projects screen.
* The system utilizes the GitHub Commits API to query git trees, tracking branch updates, pull request counts, and displaying commits timelines.

---

## 💳 Razorpay Ready Architecture
We have structured the payments flow using standard hooks:
* **Client-side Script Loader**: Included in utility modules.
* **Server Action Hooks**: Created in backend APIs to verify signatures (`razorpay_signature` validation) and generate Order IDs.
* Simply fill in your key credentials in `.env.local` to process active gateway transactions.

---

## 🚀 Production Deployment

### Vercel Deployment (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the root folder.
3. Add environment variables to the project configuration dashboard in Vercel.

### Dockerized Build
A standard `Dockerfile` setup:
```dockerfile
FROM node:18-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci --legacy-peer-deps
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```
