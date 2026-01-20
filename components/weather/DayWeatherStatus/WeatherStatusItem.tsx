import { getSimpleCondition } from "@/utils/getSampleCondition";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type WeatherStatusItemProps = {
	currentTemp: number;
	apparentTemperature: number;
	day: string;
};
const WeatherStatusItem = ({
	currentTemp,
	apparentTemperature,
	day,
}: WeatherStatusItemProps) => {
	return (
		<View style={styles.weatherStatusContainer}>
			<View style={styles.weatherStatus}>
				<Text>{day} </Text>
				<Text>{currentTemp}°</Text>
			</View>
			<View style={styles.weatherStatus}>
				<Text style={{ color: "grey" }}>
					{getSimpleCondition(currentTemp, apparentTemperature)}{" "}
				</Text>
				<Text>{apparentTemperature}°</Text>
			</View>
		</View>
	);
};

export default WeatherStatusItem;

const styles = StyleSheet.create({
	weatherStatusContainer: {
		width: "80%",

		paddingRight: 6,
	},
	weatherStatus: {
		flexDirection: "row",
		justifyContent: "space-between",
	},
});
