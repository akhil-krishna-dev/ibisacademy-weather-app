import { getWeather } from "@/api/weatherApi";
import { useWeatherContext } from "@/contexts/weatherContexts";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type LocationItemProps = {
	location: LocationResult;
};
const LocationItem = ({ location }: LocationItemProps) => {
	const { setSelectedLocation, setVisibleLocationSearch, setWeather } =
		useWeatherContext();

	const handleOnPress = async () => {
		setSelectedLocation(location);
		const weather = await getWeather(location.latitude, location.longitude);
		if (weather) {
			setWeather(weather);
		}
		setVisibleLocationSearch(false);
	};

	return (
		<Pressable onPress={handleOnPress}>
			<View style={styles.container}>
				<Text style={styles.locationName}>{location.name}</Text>
				<Text>
					{location.country}, {location.timezone}
				</Text>
			</View>
		</Pressable>
	);
};

export default LocationItem;

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: 10,
		paddingVertical: 15,
		gap: 5,
	},
	locationName: {
		fontWeight: "bold",
	},
});
