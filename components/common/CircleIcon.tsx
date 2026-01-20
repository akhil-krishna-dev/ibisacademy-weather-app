import React, { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

interface CircleIconProps {
	children: ReactNode;
	size?: number;
	bgColor?: string;
}
const CircleIcon = ({
	children,
	size = 25,
	bgColor = "white",
}: CircleIconProps) => {
	return (
		<View
			style={{
				...styles.container,
				width: size,
				height: size,
				backgroundColor: bgColor,
			}}
		>
			{children}
		</View>
	);
};

export default CircleIcon;

const styles = StyleSheet.create({
	container: {
		padding: 2,
		borderRadius: "50%",
		justifyContent: "center",
		alignItems: "center",
	},
});
