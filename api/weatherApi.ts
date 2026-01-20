const baseUrl = "https://api.open-meteo.com/v1/";

const getLocations = async (query: string): Promise<LocationResult[]> => {
	const res = await fetch(
		`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5`,
	);

	const data = await res.json();

	if (!data.results) return [];

	return data.results.map((item: any) => ({
		id: item.id,
		name: item.name,
		country: item.country,
		admin1: item.admin1,
		latitude: item.latitude,
		longitude: item.longitude,
		timezone: item.timezone,
	}));
};

const getWeather = async (
	lat: number,
	lon: number,
): Promise<WeatherResponse | null> => {
	const url = `${baseUrl}forecast?
latitude=${lat}&longitude=${lon}
&current=temperature_2m,apparent_temperature,windspeed_10m,pressure_msl,weathercode,uv_index
&hourly=temperature_2m,precipitation_probability,windspeed_10m
&daily=temperature_2m_max,apparent_temperature_max,apparent_temperature_min,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max,windspeed_10m_max,pressure_msl_max
&timezone=auto`;
	const res = await fetch(url);

	const data = await res.json();

	if (!data) return null;

	return data as WeatherResponse;
};

export { getLocations, getWeather };
