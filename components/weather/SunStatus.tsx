import { useWeatherContext } from "@/contexts/weatherContexts";
import { formatHours, timeAgo } from "@/utils/formatTimestamp";
import Feather from "@expo/vector-icons/Feather";
import React from "react";
import { StyleSheet, View } from "react-native";
import CircleIcon from "../common/CircleIcon";
import Card from "../ui/Card";
const SunStatus = () => {
	const { weather, activeButton } = useWeatherContext();
	if (!weather || !weather.daily) return null;

	const checkActiveMenu = () => {
		if (activeButton === "tomorrow") {
			return 1;
		}
		return 0;
	};
	return (
		<View style={styles.container}>
			<Card
				Icon={
					<CircleIcon
						children={
							<Feather name="sunrise" size={12} color="black" />
						}
					/>
				}
				title1="Sunrise"
				title2={formatHours(weather.daily.sunrise[checkActiveMenu()])}
				title3={timeAgo(weather.daily.sunrise[checkActiveMenu()])}
			/>
			<Card
				Icon={
					<CircleIcon
						children={
							<Feather name="sunset" size={12} color="black" />
						}
					/>
				}
				title1="Sunset"
				title2={formatHours(weather.daily.sunset[checkActiveMenu()])}
				title3={timeAgo(weather.daily.sunrise[checkActiveMenu()])}
			/>
		</View>
	);
};

export default SunStatus;

const styles = StyleSheet.create({
	container: { flexDirection: "row", gap: 10 },
});
