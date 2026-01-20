import React, { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
type CardProps = {
	Icon: ReactNode;
	title1: string;
	title2: string;
	title3: string;
};
const Card = ({ Icon, title1, title2, title3 }: CardProps) => {
	return (
		<View style={styles.container}>
			<View style={styles.leftSection}>
				{Icon}
				<View>
					<Text>{title1}</Text>
					<Text>{title2}</Text>
				</View>
			</View>
			<Text style={styles.text}>{title3}</Text>
		</View>
	);
};

export default Card;

const styles = StyleSheet.create({
	container: {
		width: 160,
		borderRadius: 16,
		padding: 10,
		flexDirection: "row",
		alignItems: "flex-end",
		justifyContent: "space-between",
		backgroundColor: "#D0BCFF4D",
	},
	leftSection: {
		flexDirection: "row",
		alignItems: "center",
		gap: 15,
	},
	text: {
		fontSize: 8,
	},
});
