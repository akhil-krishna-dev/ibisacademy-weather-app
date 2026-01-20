import { getLocations, getWeather } from "@/api/weatherApi";
import FullScreenSearch from "@/components/common/FullScreenSearch";
import ChanceOfRain from "@/components/weather/ChanceOfRain/ChanceOfRain";
import DailyForcastWeather from "@/components/weather/DailyForcastWeather/DailyForcastWeather";
import DayWeatherStatus from "@/components/weather/DayWeatherStatus/DayWeatherStatus";
import Header from "@/components/weather/Header/Header";
import HourlyForcast from "@/components/weather/HourlyForcast";
import LocationSearchResult from "@/components/weather/LocationSearch/LocationSearchResul";
import SunStatus from "@/components/weather/SunStatus";
import WeatherCondition from "@/components/weather/WeatherCondition";
import Color from "@/constants/colors";
import { useWeatherContext } from "@/contexts/weatherContexts";
import useDebouncer from "@/hooks/useDebouncer";
import getCurrentlocation from "@/utils/getCurrentlocation";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
	useAnimatedScrollHandler,
	useSharedValue,
} from "react-native-reanimated";

const HEADER_MAX_HEIGHT = 450;

export default function HomeScreen() {
	const scrollY = useSharedValue(0);
	const {
		setLocationsResult,
		visibleLocationSearch,
		setVisibleLocationSearch,
		setWeather,
		setSelectedLocation,
		activeButton,
	} = useWeatherContext();
	const [locationInput, setLocationInput] = useState("");
	const debounce = useDebouncer(locationInput, 1000);
	const scrollHandler = useAnimatedScrollHandler({
		onScroll: (event) => {
			scrollY.value = event.contentOffset.y;
		},
	});

	useEffect(() => {
		const loadWeather = async () => {
			const loc = await getCurrentlocation();
			setSelectedLocation(loc);

			const weatherData = await getWeather(loc.latitude, loc.longitude);
			if (weatherData) {
				setWeather(weatherData);
			}
		};

		loadWeather();
	}, []);

	useEffect(() => {
		if (debounce) {
			getLocations(debounce).then((res) => {
				setLocationsResult(res);
			});
		}
	}, [debounce]);

	const handleOnChange = (e: string) => {
		setLocationInput(e);
	};
	return (
		<>
			<FullScreenSearch
				visible={visibleLocationSearch}
				onChange={handleOnChange}
				setVisible={setVisibleLocationSearch}
				value={locationInput}
			>
				<LocationSearchResult />
			</FullScreenSearch>
			<Header
				handleOnPress={setVisibleLocationSearch}
				scrollY={scrollY}
			/>
			<Animated.ScrollView
				onScroll={scrollHandler}
				scrollEventThrottle={16}
				contentContainerStyle={{ paddingTop: HEADER_MAX_HEIGHT }}
			>
				<View style={styles.mainContainer}>
					{activeButton !== "10-days" ? (
						<>
							<WeatherCondition />
							<HourlyForcast />
							<DailyForcastWeather />
							<ChanceOfRain />
							<SunStatus />
						</>
					) : (
						<DayWeatherStatus />
					)}
				</View>
			</Animated.ScrollView>
		</>
	);
}

const styles = StyleSheet.create({
	mainContainer: {
		paddingHorizontal: 15,
		gap: 23,
		paddingBottom: 20,
		backgroundColor: Color.bgLightVoilet,
	},
});
