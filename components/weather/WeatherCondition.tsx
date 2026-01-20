import { useWeatherContext } from "@/contexts/weatherContexts";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import CircleIcon from "../common/CircleIcon";
import Card from "../ui/Card";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];
type WeatherConditionData = {
	icon: IconName;
	title1: string;
	title2: string;
	title3: string;
};
const WeatherCondition = () => {
	const { weather, activeButton } = useWeatherContext();

	if (!weather || !weather.current || !weather.daily) return null;
	const [weatherCondition, setWeatherCondition] = useState<
		WeatherConditionData[]
	>([]);

	const updateWeatherCondition = () => {
		const isTomorrow = checkActiveMenu();
		const dayIndex = isTomorrow ? 1 : 0;
		console.log(weather.daily);
		return [
			{
				icon: "weather-windy",
				title1: "Wind speed",
				title2: isTomorrow
					? `${weather.daily.windspeed_10m_max[dayIndex]} km/h`
					: `${weather.current.windspeed_10m} km/h`,
				title3: "",
			},
			{
				icon: "weather-rainy",
				title1: "Rain chance",
				title2: isTomorrow
					? `${weather.daily.precipitation_probability_max[dayIndex]}%`
					: `${weather.hourly.precipitation_probability[0]}%`,
				title3: "",
			},
			{
				icon: "car-brake-low-pressure",
				title1: "Pressure",
				title2: isTomorrow
					? `${weather.daily.pressure_msl_max[dayIndex]} hPa`
					: `${weather.current.pressure_msl} hPa`,
				title3: "",
			},
			{
				icon: "weather-sunny",
				title1: "UV index",
				title2: isTomorrow
					? `${weather.daily.uv_index_max[dayIndex]}`
					: `${weather.current.uv_index}`,
				title3: "",
			},
		];
	};

	const checkActiveMenu = () => {
		console.log(activeButton);
		if (activeButton === "tomorrow") {
			return true;
		}
		return false;
	};

	useEffect(() => {
		setWeatherCondition(updateWeatherCondition());
	}, [activeButton]);

	return (
		<View style={styles.container}>
			{weatherCondition.map((wc) => (
				<Card
					key={wc.title1}
					Icon={
						<CircleIcon
							children={
								<MaterialCommunityIcons
									name={wc.icon}
									size={14}
									color={"black"}
								/>
							}
						/>
					}
					title1={wc.title1}
					title2={wc.title2}
					title3={wc.title3}
				/>
			))}
		</View>
	);
};

export default WeatherCondition;

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		flexWrap: "wrap",
		justifyContent: "space-between",
		gap: 10,
	},
});
