import React, { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

type IconTitleProps = {
	label: string;
	Icon: ReactNode;
};
const IconTitle = ({ label, Icon }: IconTitleProps) => {
	return (
		<View style={styles.titleContainer}>
			{Icon}
			<Text>{label}</Text>
		</View>
	);
};

export default IconTitle;

const styles = StyleSheet.create({
	titleContainer: {
		flexDirection: "row",
		alignItems: "center",
		gap: 5,
	},
});
