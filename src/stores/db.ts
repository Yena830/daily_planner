// 简化：暂用内存存储，后续可替换为 Dexie/IndexedDB
import { Task } from '../types/task';
import { PlanVersion } from '../types/schedule';

const memory = {
	tasks: [] as Task[],
	plans: new Map<string, PlanVersion>(),
};

export const db = {
	getTasks(): Task[] { return memory.tasks; },
	saveTask(task: Task) { memory.tasks.push(task); },
	updateTask(id: string, partial: Partial<Task>) {
		const i = memory.tasks.findIndex(t=>t.id===id);
		if (i>=0) memory.tasks[i] = { ...memory.tasks[i], ...partial, updatedAt: new Date().toISOString() };
	},
	deleteTask(id: string) { memory.tasks = memory.tasks.filter(t=>t.id!==id); },
	getPlan(date: string): PlanVersion | undefined { return memory.plans.get(date); },
	savePlan(plan: PlanVersion) { memory.plans.set(plan.date, plan); },
};



