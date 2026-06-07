// ==========================================
// HEXACORE PLATFORM - AI COPILOT SERVICE (OPENAI COMPATIBLE)
// ==========================================

import { db, Task, Assignment, Profile } from './db';

interface AIResponse {
  answer: string;
  suggestedDeadlines?: string[];
  recommendations?: string[];
}

export const aiService = {
  /**
   * Generates response from Copilot based on query and context type.
   */
  askCopilot: async (
    prompt: string,
    contextType: 'general' | 'task_summary' | 'project_report' | 'assignment_guide' | 'productivity',
    userId: string
  ): Promise<AIResponse> => {
    // If you want to integrate real OpenAI API:
    // const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY;
    // if (apiKey) { ... call openai ... }

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const activeUser = await db.getProfileById(userId);
    const tasks = (await db.getTasks()).filter(t => t.assignee_id === userId);
    const projects = await db.getProjects();

    const lowPrompt = prompt.toLowerCase();

    switch (contextType) {
      case 'task_summary': {
        const todoCount = tasks.filter(t => t.status === 'todo').length;
        const progressCount = tasks.filter(t => t.status === 'in_progress').length;
        const reviewCount = tasks.filter(t => t.status === 'review').length;
        
        return {
          answer: `Here is a summary of active sprint tasks for **${activeUser?.full_name || 'Team Member'}**:
- You have **${tasks.length}** total assigned tasks.
- **${progressCount}** task(s) currently in progress.
- **${todoCount}** task(s) awaiting to start.
- **${reviewCount}** task(s) pending your manager's review.

*Recommendation*: Focus on completing your highest priority task: **"${tasks.find(t => t.priority === 'critical' || t.priority === 'high')?.title || 'No critical task found'}"** to keep the roadmap on schedule.`,
          suggestedDeadlines: ['2026-06-15', '2026-06-22']
        };
      }

      case 'project_report': {
        const projSummary = projects.map(p => `* **${p.name}** is at **${p.progress}%** completion. Repository target: \`${p.github_repo}\`.`).join('\n');
        
        return {
          answer: `### Enterprise Project Health Report
Date: ${new Date().toLocaleDateString()}

${projSummary}

**Overall Platform Velocity**:
- Code compilation: 100% stable.
- Open tickets: Stable. PR merges are progressing at 8.4/week.
- Main roadblock identified: API endpoints migration is currently in review.`,
          recommendations: [
            'Approve pending API PRs to unlock Frontend engineers.',
            'Schedule brief alignment on the DevOps Cloud portal database sync.'
          ]
        };
      }

      case 'assignment_guide': {
        const assignments = await db.getAssignments();
        const mainAssign = assignments[0];
        
        if (lowPrompt.includes('explain') || lowPrompt.includes('help') || !mainAssign) {
          return {
            answer: `### Guide to: "Advanced React 19 Forms hooks integration"
This unit explores React 19's brand new concurrent forms architecture:
1. **useActionState**: Replaces older form submit wrappers. Manages server action responses, state, and pending flags seamlessly.
2. **useFormStatus**: Accesses parent form state (like pending) in nested button components.
3. **Optimistic Updates**: Using \`useOptimistic\` to immediately update state prior to server response.

*Instructions*: Remember to write clean validation schemas in **Zod** and wrap input tags properly. Submit your code via GitHub link in the classroom tab.`,
            suggestedDeadlines: ['2026-06-12 (Hard deadline)']
          };
        }
        return {
          answer: `To help with your assignments, please view the active materials in your Classroom dashboard, or ask specific questions like "How do I implement useActionState?".`
        };
      }

      case 'productivity': {
        const currentScore = activeUser?.productivity_score || 90;
        
        return {
          answer: `### Productivity Analytics for ${activeUser?.full_name}
Your current productivity rating is **${currentScore}/100** (Top 15% of engineering).
- Completed tasks this week: **${tasks.filter(t => t.status === 'completed').length}**
- Average response time: **45 mins**
- Attendance status: **Consistent check-ins**

*Feedback*: You are doing exceptional work! To push your score closer to 100, try wrapping up tasks marked under "In Review" and collaborate on open Pull Requests.`,
          recommendations: [
            'Maintain daily check-in rhythms.',
            'Collaborate on the #engineering Slack channel for active design items.'
          ]
        };
      }

      default: {
        if (lowPrompt.includes('hello') || lowPrompt.includes('hi')) {
          return {
            answer: `Hello! I am HexaAI, your enterprise copilot. How can I help you manage projects, summarize sprints, explain classroom assignments, or analyze code today?`
          };
        }
        return {
          answer: `I analyzed your query: "${prompt}". Based on Hexacore repository data, team channels are active and task boards are synchronized. Let me know if you need specific summaries or productivity suggestions.`
        };
      }
    }
  }
};
