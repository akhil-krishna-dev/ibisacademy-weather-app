import { useWeatherContext } from "@/contexts/weatherContexts";
import formatDailyChartData from "@/utils/formatDailyChartData";
import { Dimensions, StyleSheet, View } from "react-native";
import { LineChart } from "react-native-gifted-charts";

export default function DayForecastGraph() {
	const { weather } = useWeatherContext();
	if (!weather || !weather.current) return null;
	const screenWidth = Dimensions.get("window").width;

	const chartData = formatDailyChartData(weather.daily);
	const todayLabel = new Date().toLocaleDateString("en-US", {
		weekday: "short",
	});

	const todayIndex = chartData.findIndex((item) => item.label === todayLabel);
	console.log(todayIndex);
	return (
		<View style={styles.card}>
			<LineChart
				data={chartData}
				curved
				areaChart
				width={screenWidth - 100}
				height={110}
				color="#0b0a13ff"
				thickness={4}
				spacing={40}
				endSpacing={0}
				startFillColor="rgba(123,97,255,0.4)"
				hideRules
				hideDataPoints={false}
				disableScroll
				interpolateMissingValues
				initialSpacing={0}
				noOfSections={2}
				yAxisTextStyle={{ fontSize: 9 }}
				xAxisLabelTextStyle={{
					fontSize: 9,
					marginLeft: 20,
				}}
				verticalLinesStrokeDashArray={[4, 4]}
				/* 👇 pointer / focus */
				focusedDataPointIndex={todayIndex >= 0 ? todayIndex : 0}
				showDataPointOnFocus
				showStripOnFocus
				stripColor="rgba(13, 11, 23, 0.4)"
				stripWidth={2}
				dataPointsColor="#7B61FF"
				showTextOnFocus
				textFontSize={10}
				textColor="#7B61FF"
				dataPointsRadius={4}
				focusedDataPointColor="black"
				focusedDataPointRadius={4}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		paddingVertical: 15,
		borderRadius: 24,
		backgroundColor: "#EFE9FF",
	},
});
