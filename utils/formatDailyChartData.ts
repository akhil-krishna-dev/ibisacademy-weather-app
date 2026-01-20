export default function formatDailyChartData(daily: any) {
	return daily.time.map((date: string, index: number) => ({
		value: Math.round(daily.temperature_2m_max[index]),
		label: new Date(date).toLocaleDateString("en-US", {
			weekday: "short",
		}),
	}));
}
