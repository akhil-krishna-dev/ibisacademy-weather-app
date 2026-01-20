type LocationResult = {
	id: number;
	name: string;
	country: string;
	admin1?: string;
	latitude: number;
	longitude: number;
	timezone: string;
};

type DailyTempStatus = {
	date: string;
	tempMax: number;
	tempMin: number;
	apparentMax: number;
	apparentMin: number;
};

type WeatherResponse = {
	current: {
		temperature_2m: number;
		windspeed_10m: number;
		pressure_msl: number;
		weathercode: number;
		time: string;
		apparent_temperature: number;
		uv_index: number;
	};
	hourly: {
		time: string[];
		temperature_2m: number[];
		precipitation_probability: number[];
	};
	daily: {
		time: string[];
		sunrise: string[];
		sunset: string[];
		temperature_2m_max: number[];
		temperature_2m_min: number[];
		apparent_temperature_max: number[];
		apparent_temperature_min: number[];
		uv_index_max: number[];
		precipitation_probability_max: number[];
		windspeed_10m_max: number[];
		windspeed_10m_min: number[];
		pressure_msl_max: number[];
	};
};
