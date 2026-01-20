import React, {
	createContext,
	Dispatch,
	ReactNode,
	SetStateAction,
	useContext,
	useState,
} from "react";

type WeatherContextType = {
	weather: WeatherResponse | null;
	setWeather: (data: WeatherResponse) => void;
	locationsResult: LocationResult[] | null;
	selectedLocation: LocationResult | null;
	setSelectedLocation: (data: LocationResult) => void;
	setLocationsResult: (data: LocationResult[]) => void;
	visibleLocationSearch: boolean;
	setVisibleLocationSearch: Dispatch<SetStateAction<boolean>>;
	activeButton: string;
	setActiveButton: Dispatch<SetStateAction<"tomorrow" | "today" | "10-days">>;
};

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export const WeatherContextProvider = ({
	children,
}: {
	children: ReactNode;
}) => {
	const init = globalThis.__weatherInit || {};
	const [weather, setWeather] = useState<WeatherResponse | null>(
		init.weather || null,
	);
	const [locationsResult, setLocationsResult] = useState<
		LocationResult[] | null
	>(null);
	const [selectedLocation, setSelectedLocation] =
		useState<LocationResult | null>(null);
	const [visibleLocationSearch, setVisibleLocationSearch] = useState(false);
	const [activeButton, setActiveButton] = useState<
		"today" | "tomorrow" | "10-days"
	>("today");

	return (
		<WeatherContext.Provider
			value={{
				weather,
				setWeather,
				locationsResult,
				setLocationsResult,
				selectedLocation,
				setSelectedLocation,
				visibleLocationSearch,
				setVisibleLocationSearch,
				activeButton,
				setActiveButton,
			}}
		>
			{children}
		</WeatherContext.Provider>
	);
};

export const useWeatherContext = () => {
	const context = useContext(WeatherContext);

	if (!context) {
		throw new Error(
			"useWeatherContext must be used inside WeatherContextProvider",
		);
	}

	return context;
};
