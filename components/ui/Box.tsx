import Color from "@/constants/colors";
import React, { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

type BoxProps = {
	children: ReactNode;
};
const Box = ({ children }: BoxProps) => {
	return <View style={styles.container}>{children}</View>;
};

export default Box;

const styles = StyleSheet.create({
	container: {
		padding: 15,
		paddingVertical: 20,
		borderRadius: 18,
		gap: 10,
		backgroundColor: Color.lightVoilet,
	},
});
