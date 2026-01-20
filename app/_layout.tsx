import {
	DarkTheme,
	DefaultTheme,
	ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { getWeather } from "@/api/weatherApi";
import { WeatherContextProvider } from "@/contexts/weatherContexts";
import { useColorScheme } from "@/hooks/use-color-scheme";
import getCurrentLocation from "@/utils/getCurrentlocation";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
export const unstable_settings = {
	anchor: "(tabs)",
};

SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
	const colorScheme = useColorScheme();
	const [ready, setReady] = useState(false);

	useEffect(() => {
		async function initApp() {
			try {
				const location = await getCurrentLocation();
				const weather = await getWeather(
					location.latitude,
					location.longitude,
				);

				// store in context
				globalThis.__weatherInit = { location, weather };
			} catch (e) {
				console.log("Init error:", e);
			} finally {
				setReady(true);
				await SplashScreen.hideAsync();
			}
		}

		initApp();
	}, []);

	if (!ready) {
		return null; // splash visible
	}

	return (
		<ThemeProvider
			value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
		>
			<WeatherContextProvider>
				<Stack>
					<Stack.Screen
						name="(tabs)"
						options={{ headerShown: false }}
					/>
				</Stack>
				<StatusBar style="auto" />
			</WeatherContextProvider>
		</ThemeProvider>
	);
}
