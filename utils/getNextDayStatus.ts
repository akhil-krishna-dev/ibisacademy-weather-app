export function getNext10DaysStatus(weather: any): DailyTempStatus[] {
	const result: DailyTempStatus[] = [];

	const days = Math.min(10, weather.daily.time.length);

	for (let i = 0; i < days; i++) {
		const tempMax = weather.daily.temperature_2m_max[i];
		const tempMin = weather.daily.temperature_2m_min[i];
		const appMax = weather.daily.apparent_temperature_max[i];
		const appMin = weather.daily.apparent_temperature_min[i];

		result.push({
			date: weather.daily.time[i],
			tempMax,
			tempMin,
			apparentMax: appMax,
			apparentMin: appMin,
		});
	}

	return result;
}
