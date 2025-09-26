export interface UserPrefs {
	dayStartHour: number; // 例如 8 表示 08:00
	dayEndHour: number;   // 例如 22 表示 22:00
	defaultBlockMinutes: number; // 例如 50
	breakMinutes: number; // 例如 10
	timezone: string; // IANA, e.g., 'Asia/Shanghai'
}

export interface PlanBlock {
	id: string;
	date: string; // YYYY-MM-DD
	start: string; // HH:mm
	end: string;   // HH:mm
	taskId?: string; // 对应 Task（可空：比如休息块）
	title: string;
	category: string;
}

export interface PlanVersion {
	id: string;
	createdAt: string; // ISO
	date: string; // YYYY-MM-DD
	blocks: PlanBlock[];
}



