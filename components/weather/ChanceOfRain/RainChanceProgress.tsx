import React from "react";
import { StyleSheet, Text, View } from "react-native";
import ProgressBar from "../../common/ProgressBar";

interface RainChanceProgressProps {
	time: string;
	probability: number;
}
const RainChanceProgress = ({ time, probability }: RainChanceProgressProps) => {
	return (
		<View style={styles.container}>
			<Text style={styles.timeText}>{time}</Text>
			<View style={styles.progressBar}>
				<ProgressBar max={100} value={probability} />
			</View>
			<Text style={styles.probText}>{probability}%</Text>
		</View>
	);
};

export default RainChanceProgress;

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		flexWrap: "wrap",
		alignItems: "center",
		justifyContent: "space-evenly",
		width: "100%",
	},
	progressBar: {
		width: "66%",
	},
	timeText: {
		width: "13%",
		fontSize: 12,
	},
	probText: {
		width: "13%",
		fontSize: 12,
		textAlign: "right",
	},
});
