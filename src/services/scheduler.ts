import { Task } from '../types/task';
import { PlanBlock, PlanVersion, UserPrefs } from '../types/schedule';

function toMinutes(hhmm: string): number {
	const [h, m] = hhmm.split(':').map(Number);
	return h * 60 + m;
}

function toHHMM(total: number): string {
	const h = Math.floor(total / 60);
	const m = total % 60;
	return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function clamp(i: number, min: number, max: number) { return Math.max(min, Math.min(max, i)); }

export interface ScheduleInput {
	date: string; // YYYY-MM-DD
	userPrefs: UserPrefs;
	tasks: Task[];
	events: { id: string; title: string; startAt: string; endAt: string; category: string }[];
}

export function planDay({ date, userPrefs, tasks, events }: ScheduleInput): PlanVersion {
	// 1) 基础时间窗
	const dayStart = toMinutes(`${String(userPrefs.dayStartHour).padStart(2, '0')}:00`);
	const dayEnd = toMinutes(`${String(userPrefs.dayEndHour).padStart(2, '0')}:00`);

	// 2) 固定事件（当天）
	const fixed = events
		.filter(e => e.startAt.startsWith(date))
		.map(e => ({
			start: toMinutes(e.startAt.slice(11,16)),
			end: toMinutes(e.endAt.slice(11,16)),
			title: e.title,
			category: e.category,
		})).sort((a,b)=>a.start-b.start);

	// 3) 可用区间
	const availability: Array<{start:number; end:number}> = [];
	let cursor = dayStart;
	for (const b of fixed) {
		if (b.start > cursor) availability.push({ start: cursor, end: b.start });
		cursor = Math.max(cursor, b.end);
	}
	if (cursor < dayEnd) availability.push({ start: cursor, end: dayEnd });

	// 4) 计算“每日最低完成量”需求的任务集合（示意：挑选无固定时间且未完成的任务）
	const candidates = tasks.filter(t => !t.fixedStartAt && t.status !== 'done');

	// 简化：按优先级排序
	candidates.sort((a,b)=> a.priority - b.priority);

	const blocks: PlanBlock[] = [];

	// 5) 填充可用区间：使用默认块+休息
	for (const slot of availability) {
		let p = slot.start;
		while (p + userPrefs.defaultBlockMinutes <= slot.end && candidates.length > 0) {
			const task = candidates[0];
			const blockId = `${date}-${p}`;
			const startHHMM = toHHMM(p);
			const endHHMM = toHHMM(clamp(p + userPrefs.defaultBlockMinutes, 0, 24*60));
			blocks.push({
				id: blockId,
				date,
				start: startHHMM,
				end: endHHMM,
				title: task.title,
				category: task.category,
				taskId: task.id,
			});
			p += userPrefs.defaultBlockMinutes + userPrefs.breakMinutes;
			// 简化：每放置一个块就轮转到下个任务
			candidates.push(candidates.shift() as Task);
		}
	}

	// 6) 合并固定事件（用作展示）
	for (const e of fixed) {
		blocks.push({
			id: `${date}-event-${e.start}`,
			date,
			start: toHHMM(e.start),
			end: toHHMM(e.end),
			title: e.title,
			category: e.category,
		});
	}

	// 7) 输出
	blocks.sort((a,b)=> a.start.localeCompare(b.start));
	return {
		id: `plan-${date}`,
		createdAt: new Date().toISOString(),
		date,
		blocks,
	};
}



