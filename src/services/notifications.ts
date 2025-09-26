export async function requestNotificationPermission(): Promise<boolean> {
	if (!('Notification' in window)) return false;
	if (Notification.permission === 'granted') return true;
	const res = await Notification.requestPermission();
	return res === 'granted';
}

export function scheduleLocalNotification(title: string, body: string) {
	if (!('Notification' in window)) return;
	if (Notification.permission !== 'granted') return;
	new Notification(title, { body });
}



