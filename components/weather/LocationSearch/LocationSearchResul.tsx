import { useWeatherContext } from "@/contexts/weatherContexts";
import React from "react";
import { StyleSheet } from "react-native";
import LocationItem from "./LocationItem";

const LocationSearchResult = () => {
	const { locationsResult } = useWeatherContext();

	return (
		<>
			{locationsResult?.map((location) => (
				<LocationItem key={location.id} location={location} />
			))}
		</>
	);
};

export default LocationSearchResult;

const styles = StyleSheet.create({});
