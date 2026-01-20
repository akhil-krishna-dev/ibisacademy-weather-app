import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React, { Dispatch, SetStateAction } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
	Extrapolation,
	interpolate,
	interpolateColor,
	useAnimatedStyle,
	useSharedValue,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomButton from "@/components/common/Button";
import Color from "@/constants/colors";
import { useWeatherContext } from "@/contexts/weatherContexts";
import CurrentWeatherCard from "./CurrentWeatherCard";

const HEADER_MAX_HEIGHT = 350;
const HEADER_MIN_HEIGHT = 200;
const SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

type HeaderProps = {
	scrollY: ReturnType<typeof useSharedValue<number>>;
	handleOnPress: Dispatch<SetStateAction<boolean>>;
};

export default function Header({ scrollY, handleOnPress }: HeaderProps) {
	const { selectedLocation, activeButton, setActiveButton } =
		useWeatherContext();
	const handleClick = (id: string) => {
		setActiveButton(id);
	};

	const buttonGroup = [
		{
			id: "today",
			label: "Today",
		},
		{
			id: "tomorrow",
			label: "Tomorrow",
		},
		{
			id: "10-days",
			label: "10 Days",
		},
	];
	// Header height animation
	const headerAnimatedStyle = useAnimatedStyle(() => {
		const height = interpolate(
			scrollY.value,
			[0, SCROLL_DISTANCE],
			[HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT],
			Extrapolation.CLAMP,
		);

		return { height };
	});

	// Background image fade out
	const imageAnimatedStyle = useAnimatedStyle(() => {
		const opacity = interpolate(
			scrollY.value,
			[0, SCROLL_DISTANCE * 0.6],
			[1, 0],
			Extrapolation.CLAMP,
		);

		return { opacity };
	});

	// Background color fade in
	const bgAnimatedStyle = useAnimatedStyle(() => {
		const backgroundColor = interpolateColor(
			scrollY.value,
			[0, SCROLL_DISTANCE],
			["transparent", Color.mediumVoilet],
		);

		return { backgroundColor };
	});

	return (
		<Animated.View style={[styles.imageContainer, headerAnimatedStyle]}>
			{/* Background color layer */}
			<Animated.View
				style={[
					{ height: 300 },
					StyleSheet.absoluteFillObject,
					bgAnimatedStyle,
				]}
			/>

			{/* Background image layer */}
			<Animated.Image
				source={require("../../../assets/images/weather-background.png")}
				style={[
					StyleSheet.absoluteFillObject,
					styles.image,
					imageAnimatedStyle,
				]}
				resizeMode="cover"
			/>

			{/* Header content */}
			<SafeAreaView style={styles.container}>
				<Text style={styles.city}>
					{selectedLocation
						? `${selectedLocation.name}, ${selectedLocation.country} `
						: "Kochi, Kerala, India"}
				</Text>
				<MaterialIcons
					onPress={() => handleOnPress((prev) => !prev)}
					name="search"
					size={30}
					color="white"
				/>
			</SafeAreaView>

			<CurrentWeatherCard scrollY={scrollY} />

			{/* Buttons */}
			<View style={styles.actionButtonGroup}>
				{buttonGroup.map((bg) => (
					<CustomButton
						isActive={bg.id === activeButton}
						key={bg.id}
						onPress={() => handleClick(bg.id)}
						title={bg.label}
					/>
				))}
			</View>
		</Animated.View>
	);
}

const styles = StyleSheet.create({
	imageContainer: {
		position: "absolute",
		top: 0,
		left: 0,
		right: 0,
		width: "100%",
		borderBottomLeftRadius: 35,
		borderBottomRightRadius: 35,
		zIndex: 10,
	},

	image: {
		width: "100%",
		height: "100%",
		borderBottomLeftRadius: 35,
		borderBottomRightRadius: 35,
	},

	container: {
		paddingHorizontal: 30,
		paddingTop: 10,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
	},

	city: {
		fontSize: 20,
		fontWeight: "600",
		color: Color.white,
	},

	actionButtonGroup: {
		flexDirection: "row",
		justifyContent: "space-between",
		paddingHorizontal: 15,
		marginTop: "auto",
		marginBottom: 15,
	},
});
