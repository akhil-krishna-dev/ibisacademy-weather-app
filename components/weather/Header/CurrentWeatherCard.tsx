import Color from "@/constants/colors";
import { useWeatherContext } from "@/contexts/weatherContexts";
import { formatFullDate } from "@/utils/formatTimestamp";
import { getWeatherCondition } from "@/utils/getWeatherCondition";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
	Extrapolation,
	interpolate,
	useAnimatedStyle,
	useSharedValue,
} from "react-native-reanimated";

const HEADER_MAX_HEIGHT = 350;
const HEADER_MIN_HEIGHT = 90;

const CARD_MAX_HEIGHT = 260;
const CARD_MIN_HEIGHT = 100;

const SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;
type CurrentWeatherCardProps = {
	scrollY: ReturnType<typeof useSharedValue<number>>;
};
export default function CurrentWeatherCard({
	scrollY,
}: CurrentWeatherCardProps) {
	const { weather } = useWeatherContext();

	const currentTemp = weather?.current?.temperature_2m;
	const feelsLike = weather?.current?.apparent_temperature;

	const dayTemp = weather?.daily.temperature_2m_max[0];
	const nightTemp = weather?.daily.temperature_2m_min[0];

	const cardAnimatedStyle = useAnimatedStyle(() => {
		const height = interpolate(
			scrollY.value,
			[0, SCROLL_DISTANCE],
			[CARD_MAX_HEIGHT, CARD_MIN_HEIGHT],
			Extrapolation.CLAMP,
		);

		return { height };
	});

	const bigTempAnimatedStyle = useAnimatedStyle(() => {
		const opacity = interpolate(
			scrollY.value,
			[0, SCROLL_DISTANCE / 1.5],
			[1, 0],
			Extrapolation.CLAMP,
		);

		return { opacity };
	});

	const smallHeaderAnimatedStyle = useAnimatedStyle(() => {
		const opacity = interpolate(
			scrollY.value,
			[SCROLL_DISTANCE / 1.5, SCROLL_DISTANCE],
			[0, 1],
			Extrapolation.CLAMP,
		);

		return { opacity };
	});

	const weatherInfoStyle = useAnimatedStyle(() => {
		const opacity = interpolate(
			scrollY.value,
			[0, 60],
			[1, 0],
			Extrapolation.CLAMP,
		);

		return { opacity };
	});

	return (
		<Animated.View style={[styles.card, cardAnimatedStyle]}>
			<View style={styles.section1}>
				<View style={styles.leftSection}>
					<Text style={{ ...styles.temp, ...styles.text }}>
						{currentTemp ?? "--"}°
					</Text>
					<Text style={{ ...styles.feels, ...styles.text }}>
						Feels like {feelsLike ?? "--"}°
					</Text>
				</View>
				<View style={[styles.rightSection]}>
					<FontAwesome6 name="cloud" size={24} color={Color.yellow} />

					<Text style={{ ...styles.condition, ...styles.text }}>
						{getWeatherCondition(weather.current.weathercode)}
					</Text>
				</View>
			</View>
			<Animated.View style={[styles.section2, weatherInfoStyle]}>
				<Text style={{ ...styles.text, fontSize: 18 }}>
					{formatFullDate(weather.current.time)}
				</Text>
				<View>
					<Text style={{ ...styles.text, fontSize: 18 }}>
						Day {dayTemp}°
					</Text>
					<Text style={{ ...styles.text, fontSize: 18 }}>
						Night {nightTemp}°
					</Text>
				</View>
			</Animated.View>
		</Animated.View>
	);
}

const styles = StyleSheet.create({
	card: {
		margin: 20,
		paddingBottom: 20,
		flexWrap: "wrap",
		justifyContent: "space-between",
		alignItems: "center",
	},
	section1: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		width: "100%",
	},
	leftSection: {
		alignItems: "baseline",
	},
	rightSection: {
		alignItems: "flex-end",
	},
	section2: {
		flexDirection: "row",
		justifyContent: "space-between",
		width: "100%",
		alignItems: "flex-end",
	},
	temp: {
		fontSize: 64,
		fontWeight: "bold",
	},
	feels: {
		marginTop: 4,
	},
	condition: {
		marginTop: 8,
		fontSize: 16,
	},
	text: {
		color: Color.white,
	},
});
