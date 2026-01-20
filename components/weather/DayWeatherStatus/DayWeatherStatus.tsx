import Color from "@/constants/colors";
import { useWeatherContext } from "@/contexts/weatherContexts";
import { formatDayMonth } from "@/utils/formatTimestamp";
import { getNext10DaysStatus } from "@/utils/getNextDayStatus";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import React from "react";
import { StyleSheet, View } from "react-native";
import WeatherStatusItem from "./WeatherStatusItem";
const DayWeatherStatus = () => {
	const { weather } = useWeatherContext();
	if (!weather || !weather.daily) return null;
	const nextDaysWeatherStatus = getNext10DaysStatus(weather);
	return (
		<>
			{nextDaysWeatherStatus.map((ndws) => (
				<View key={ndws.date} style={styles.container}>
					<WeatherStatusItem
						apparentTemperature={ndws.apparentMax}
						currentTemp={ndws.tempMin}
						day={formatDayMonth(ndws.date)}
					/>
					<View style={styles.iconContainer}>
						<FontAwesome6
							name="cloud"
							size={24}
							color={Color.yellow}
						/>
					</View>
				</View>
			))}
		</>
	);
};

export default DayWeatherStatus;

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 15,
		backgroundColor: Color.lightVoilet,
		paddingHorizontal: 15,
		paddingVertical: 15,
		borderRadius: 15,
	},
	iconContainer: {
		borderLeftColor: "#4B454D",
		borderLeftWidth: 2,
		paddingLeft: 15,
	},
});
