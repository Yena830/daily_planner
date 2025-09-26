export type TaskCategory = 'study' | 'class' | 'project' | 'life' | 'event';

export type TaskStatus = 'todo' | 'done' | 'overdue';

export interface Task {
	id: string;
	title: string;
	category: TaskCategory;
	priority: 1 | 2 | 3; // 1=高, 2=中, 3=低
	estimatedHours?: number; // 估时（小时）
	hardDeadlineAt?: string; // ISO 时间，硬截止
	softDeadlineAt?: string; // ISO 时间，软截止
	fixedStartAt?: string; // 固定开始时间（ISO）
	fixedEndAt?: string; // 固定结束时间（ISO）
	status: TaskStatus;
	createdAt: string; // ISO
	updatedAt: string; // ISO
}

export interface EventBlock {
	id: string;
	title: string;
	startAt: string; // ISO
	endAt: string; // ISO
	category: TaskCategory; // 'event' | 'life' 等
}



