interface HourlyData {
	time: string;
	temperature: string;
	rainChance: string;
	windSpeed: string;
}
export default function formatHourlyData(
	hourly: any,
	currentTime: string,
): HourlyData[] {
	const currentHour = currentTime.slice(0, 13); // "2026-01-18T13"

	const startIndex = hourly.time.findIndex((t: string) =>
		t.startsWith(currentHour),
	);

	if (startIndex === -1) return [];

	return hourly.time
		.slice(startIndex + 1, startIndex + 7)
		.map((time: string, index: number) => {
			const i = startIndex + 1 + index;
			return {
				time,
				temperature: hourly.temperature_2m[i],
				rainChance: hourly.precipitation_probability[i],
				windSpeed: hourly.windspeed_10m[i],
			};
		}) as HourlyData[];
}
