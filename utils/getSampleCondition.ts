type SimpleCondition =
	| "Sunny"
	| "Cloudy"
	| "Rainy"
	| "Cloudy & Sunny"
	| "Rainy & Cloudy"
	| "Rainy & Sunny";

export function getSimpleCondition(
	temp?: number,
	feelsLike?: number,
	weatherCode?: number,
): SimpleCondition {
	let isRainy = false;
	let isCloudy = false;
	let isSunny = false;

	if (weatherCode !== undefined) {
		// Rain codes
		if (
			(weatherCode >= 51 && weatherCode <= 67) ||
			(weatherCode >= 80 && weatherCode <= 99)
		) {
			isRainy = true;
		}

		// Cloud codes
		if (weatherCode === 2 || weatherCode === 3) {
			isCloudy = true;
		}

		// Partly cloudy
		if (weatherCode === 1) {
			isSunny = true;
			isCloudy = true;
		}

		// Clear sky
		if (weatherCode === 0) {
			isSunny = true;
		}
	}

	if (temp !== undefined && feelsLike !== undefined) {
		const diff = feelsLike - temp;

		if (temp >= 25) isSunny = true;
		if (diff <= -3) isCloudy = true;
		if (diff >= 4) isCloudy = true;
	}

	if (isRainy && isCloudy) return "Rainy & Cloudy";
	if (isRainy && isSunny) return "Rainy & Sunny";
	if (isCloudy && isSunny) return "Cloudy & Sunny";

	if (isRainy) return "Rainy";
	if (isCloudy) return "Cloudy";
	if (isSunny) return "Sunny";

	return "Sunny";
}
