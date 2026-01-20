export function formatFullDate(dateStr: string) {
	const date = new Date(dateStr);

	return date.toLocaleString("en-US", {
		weekday: "long",
		hour: "2-digit",
		minute: "2-digit",
	});
}

export function formatDayMonth(dateStr: string) {
	const date = new Date(dateStr);

	return date.toLocaleString("en-US", {
		weekday: "long",
		month: "long",
		day: "2-digit",
	});
}

export function formatHours(dateStr: string | Date) {
	const date = new Date(dateStr);

	return new Intl.DateTimeFormat("en-US", {
		hour: "2-digit",
		hour12: true,
	}).format(date);
}

export function formatTime(iso: string) {
	const date = new Date(iso);
	return date.toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit",
	});
}

export function timeAgo(isoTime: string) {
	const now = new Date();
	const target = new Date(isoTime);

	const diffMs = target.getTime() - now.getTime(); // positive = future
	const absMs = Math.abs(diffMs);

	const minutes = Math.floor(absMs / (1000 * 60)) % 60;
	const hours = Math.floor(absMs / (1000 * 60 * 60));

	if (hours === 0 && minutes === 0) {
		return "just now";
	}

	const timeStr = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

	return diffMs > 0 ? `in ${timeStr}` : `${timeStr} ago`;
}
