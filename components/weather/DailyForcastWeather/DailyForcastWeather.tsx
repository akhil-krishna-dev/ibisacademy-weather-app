import CircleIcon from "@/components/common/CircleIcon";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import React from "react";
import { View } from "react-native";
import Box from "../../ui/Box";
import IconTitle from "../../ui/IconTitle";
import DayForecastGraph from "./DailyForcastGraph";

const DailyForcastWeather = () => {
	return (
		<Box>
			<IconTitle
				label="Daily Forcast Weather"
				Icon={
					<CircleIcon
						children={
							<EvilIcons name="clock" size={15} color="black" />
						}
						size={20}
					/>
				}
			/>
			<View>
				<DayForecastGraph />
			</View>
		</Box>
	);
};

export default DailyForcastWeather;
