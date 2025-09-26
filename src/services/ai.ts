// AI-powered daily planning with Gemini
export async function generateDailyPlan(tasks: Array<{
  id: string;
  title: string;
  category: string;
  priority: number;
  estimatedHours?: number;
  hardDeadlineAt?: string;
  softDeadlineAt?: string;
  status: string;
}>, date: string): Promise<{
  summary: string;
  blocks: Array<{
    id: string;
    start: string;
    end: string;
    title: string;
    category: string;
    taskId?: string;
  }>;
}> {
  try {
    const key = (import.meta as any).env?.VITE_GEMINI_API_KEY;
    if (key) {
      const prompt = buildPlanningPrompt(tasks, date);
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1000
          }
        })
      });
      
      if (resp.ok) {
        const data = await resp.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (typeof text === 'string' && text.trim()) {
          return parseAIResponse(text, date);
        }
      }
    }
  } catch (e) {
    console.warn('Gemini API failed, using fallback:', e);
  }
  
  return fallbackPlan(tasks, date);
}

function buildPlanningPrompt(tasks: any[], date: string): string {
  const taskList = tasks
    .filter(t => t.status !== 'done')
    .map(t => {
      const deadline = t.hardDeadlineAt || t.softDeadlineAt;
      const deadlineStr = deadline ? ` (Due: ${new Date(deadline).toLocaleDateString()})` : '';
      return `- ${t.title} [${t.category}] Priority: ${t.priority}${t.estimatedHours ? ` (${t.estimatedHours}h)` : ''}${deadlineStr}`;
    })
    .join('\n');

  return `You are an AI daily planner. Generate a detailed schedule for ${date}.

TASKS TO SCHEDULE:
${taskList || 'No pending tasks'}

REQUIREMENTS:
- Work hours: 8:00 AM - 10:00 PM
- Default block: 50 minutes work + 10 minutes break
- Prioritize tasks by deadline and priority
- Include meal breaks (12:00-13:00, 18:00-19:00)
- Output in English
- Return ONLY valid JSON, no other text

OUTPUT FORMAT (return ONLY this JSON structure):
{
  "summary": "Brief one-line summary of today's focus",
  "blocks": [
    {
      "id": "block-1",
      "start": "09:00",
      "end": "09:50",
      "title": "Task name",
      "category": "study",
      "taskId": "task-id-if-applicable"
    }
  ]
}

Generate a realistic, productive schedule. Return ONLY the JSON:`;
}

function parseAIResponse(text: string, date: string): {
  summary: string;
  blocks: Array<{
    id: string;
    start: string;
    end: string;
    title: string;
    category: string;
    taskId?: string;
  }>;
} {
  try {
    // Clean the text and extract JSON
    let cleanText = text.trim();
    
    // Remove markdown code blocks if present
    cleanText = cleanText.replace(/```json\s*/g, '').replace(/```\s*/g, '');
    
    // Find JSON object boundaries
    const startIndex = cleanText.indexOf('{');
    const lastBraceIndex = cleanText.lastIndexOf('}');
    
    if (startIndex !== -1 && lastBraceIndex !== -1 && lastBraceIndex > startIndex) {
      const jsonStr = cleanText.substring(startIndex, lastBraceIndex + 1);
      
      // Try to fix common JSON issues
      let fixedJson = jsonStr
        .replace(/,(\s*[}\]])/g, '$1') // Remove trailing commas
        .replace(/([{\[,])\s*}/g, '$1}') // Fix empty objects
        .replace(/([{\[,])\s*]/g, '$1]'); // Fix empty arrays
      
      const parsed = JSON.parse(fixedJson);
      
      if (parsed && typeof parsed === 'object') {
        return {
          summary: parsed.summary || 'AI-generated daily plan',
          blocks: (parsed.blocks || []).map((block: any, index: number) => ({
            id: block.id || `ai-block-${index}`,
            start: block.start || '09:00',
            end: block.end || '09:50',
            title: block.title || 'AI Task',
            category: block.category || 'study',
            taskId: block.taskId
          }))
        };
      }
    }
  } catch (e) {
    console.warn('Failed to parse AI response, using fallback:', e);
    console.log('Raw response:', text);
  }
  
  return fallbackPlan([], date);
}

function fallbackPlan(tasks: any[], date: string): {
  summary: string;
  blocks: Array<{
    id: string;
    start: string;
    end: string;
    title: string;
    category: string;
    taskId?: string;
  }>;
} {
  const blocks: Array<{
    id: string;
    start: string;
    end: string;
    title: string;
    category: string;
    taskId?: string;
  }> = [];
  let time = 9; // Start at 9 AM
  
  for (const task of tasks.slice(0, 6)) { // Limit to 6 tasks
    const startTime = `${String(Math.floor(time)).padStart(2, '0')}:00`;
    time += 1; // 1 hour blocks
    const endTime = `${String(Math.floor(time)).padStart(2, '0')}:00`;
    
    blocks.push({
      id: `fallback-${task.id}`,
      start: startTime,
      end: endTime,
      title: task.title,
      category: task.category,
      taskId: task.id
    });
    
    time += 0.2; // 10 min break
  }
  
  return {
    summary: `Focus on ${tasks.length} priority tasks today`,
    blocks
  };
}

// Legacy function for backward compatibility
export async function summarizeToday(plan: { blocks: Array<{ title: string; category: string }>}): Promise<string> {
  const totals = new Map<string, number>();
  for (const b of plan.blocks) totals.set(b.category, (totals.get(b.category) || 0) + 1);
  const parts = Array.from(totals.entries()).map(([cat, n])=>`${cat}×${n}`);
  return `Today's focus: ` + (parts.join(', ') || 'relaxed schedule');
}


