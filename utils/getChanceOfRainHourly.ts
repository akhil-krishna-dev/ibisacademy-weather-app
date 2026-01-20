export function getChanceOfRainHourly(
	hourly: {
		time: string[];
		precipitation_probability: number[];
	},
	tomorrow = false,
) {
	const now = new Date();

	let startIndex = -1;

	if (tomorrow) {
		// find first hour of tomorrow
		const tomorrowDate = new Date(now);
		tomorrowDate.setDate(now.getDate() + 1);
		tomorrowDate.setHours(0, 0, 0, 0);

		startIndex = hourly.time.findIndex(
			(t) => new Date(t).getTime() >= tomorrowDate.getTime(),
		);
	} else {
		// find next upcoming hour (today)
		startIndex = hourly.time.findIndex(
			(t) => new Date(t).getTime() > now.getTime(),
		);
	}

	if (startIndex === -1) return [];

	return Array.from({ length: 4 })
		.map((_, i) => {
			const idx = startIndex + i;

			if (!hourly.time[idx]) return null;

			return {
				time: new Date(hourly.time[idx]),
				probability: hourly.precipitation_probability[idx],
			};
		})
		.filter(Boolean);
}
