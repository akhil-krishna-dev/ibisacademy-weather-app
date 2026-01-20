import * as Location from "expo-location";

const getCurrentLocation = async (): Promise<LocationResult> => {
	const { status } = await Location.requestForegroundPermissionsAsync();

	if (status !== "granted") {
		throw new Error("Location permission denied");
	}

	const location = await Location.getCurrentPositionAsync({
		accuracy: Location.Accuracy.High,
	});

	const address = await Location.reverseGeocodeAsync({
		latitude: location.coords.latitude,
		longitude: location.coords.longitude,
	});

	return {
		latitude: location.coords.latitude,
		longitude: location.coords.longitude,
		country: address[0].country,
		id: 1,
		name: address[0].city,
		timezone: address[0].region,
		admin1: address[0].city,
	};
};

export default getCurrentLocation;
