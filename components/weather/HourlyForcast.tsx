import Color from "@/constants/colors";
import { useWeatherContext } from "@/contexts/weatherContexts";
import formatHourlyData from "@/utils/formatHourlyData";
import { formatHours } from "@/utils/formatTimestamp";
import { FontAwesome6 } from "@expo/vector-icons";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import CircleIcon from "../common/CircleIcon";
import Box from "../ui/Box";
import IconTitle from "../ui/IconTitle";
const HourlyForcast = () => {
	const { weather, activeButton } = useWeatherContext();
	if (!weather || !weather.current) return null;

	const checkActiveMenu = () => {
		if (activeButton === "tomorrow") {
			return 1;
		}
		return 0;
	};
	return (
		<Box>
			<IconTitle
				label="Hourly forcast"
				Icon={
					<CircleIcon
						children={
							<EvilIcons name="clock" size={15} color="black" />
						}
						size={20}
					/>
				}
			/>
			<View style={styles.hoursContainer}>
				{formatHourlyData(
					weather.hourly,
					weather.daily.time[checkActiveMenu()],
				).map((hourlyData, index) => (
					<View style={styles.hourItem} key={hourlyData.time}>
						<Text style={styles.hour}>
							{index === 0 ? "now" : formatHours(hourlyData.time)}
						</Text>
						<FontAwesome6
							name="cloud"
							size={20}
							color={Color.yellow}
						/>

						<Text>{hourlyData.temperature}°</Text>
					</View>
				))}
			</View>
		</Box>
	);
};

export default HourlyForcast;

const styles = StyleSheet.create({
	container: {
		padding: 10,
		borderRadius: 18,
		gap: 10,
		backgroundColor: Color.lightVoilet,
	},
	hoursContainer: {
		flexDirection: "row",
		gap: 10,
		justifyContent: "space-evenly",
	},
	hourItem: {
		gap: 6,
	},
	hour: {
		fontSize: 10,
	},
});
