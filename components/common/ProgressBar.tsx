import Color from "@/constants/colors";
import { StyleSheet, View } from "react-native";

type Props = {
	value: number;
	max: number;
};

export default function ProgressBar({ value, max }: Props) {
	const percentage = (value / max) * 100;

	return (
		<View style={styles.container}>
			<View style={[styles.fill, { width: `${percentage}%` }]} />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		height: 22,
		width: "100%",
		backgroundColor: Color.white,
		borderRadius: 15,
		overflow: "hidden",
	},
	fill: {
		height: "100%",
		backgroundColor: "#7B61FF",
		borderRadius: 10,
	},
});
