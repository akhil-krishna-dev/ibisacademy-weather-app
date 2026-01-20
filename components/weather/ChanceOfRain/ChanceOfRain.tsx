import CircleIcon from "@/components/common/CircleIcon";
import { useWeatherContext } from "@/contexts/weatherContexts";
import { formatHours } from "@/utils/formatTimestamp";
import { getChanceOfRainHourly } from "@/utils/getChanceOfRainHourly";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import React from "react";
import { StyleSheet, View } from "react-native";
import Box from "../../ui/Box";
import IconTitle from "../../ui/IconTitle";
import RainChanceProgress from "../ChanceOfRain/RainChanceProgress";

const ChanceOfRain = () => {
	const { weather, activeButton } = useWeatherContext();
	const tomorrow = activeButton === "tomorrow" ? true : false;

	if (!weather || !weather.hourly) return null;

	const rainData = getChanceOfRainHourly(weather.hourly, tomorrow);
	return (
		<Box>
			<IconTitle
				label="Chance of rain"
				Icon={
					<CircleIcon
						children={
							<EvilIcons name="clock" size={15} color="black" />
						}
						size={20}
					/>
				}
			/>
			<View style={styles.progressGroup}>
				{rainData.map((rd, index) => (
					<RainChanceProgress
						key={index}
						time={formatHours(rd.time)}
						probability={rd.probability}
					/>
				))}
			</View>
		</Box>
	);
};

export default ChanceOfRain;

const styles = StyleSheet.create({ progressGroup: { marginTop: 10, gap: 10 } });
