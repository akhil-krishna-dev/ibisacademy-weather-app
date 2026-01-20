import React from "react";
import {
	ActivityIndicator,
	Pressable,
	StyleSheet,
	Text,
	TextStyle,
	ViewStyle,
} from "react-native";

type Props = {
	title: string;
	onPress: () => void;
	loading?: boolean;
	disabled?: boolean;
	style?: ViewStyle;
	textStyle?: TextStyle;
	isActive?: boolean;
};

const CustomButton: React.FC<Props> = ({
	title,
	onPress,
	loading = false,
	disabled = false,
	isActive = false,
	style,
	textStyle,
}) => {
	return (
		<Pressable
			onPress={onPress}
			disabled={disabled || loading}
			style={({ pressed }) => [
				styles.button,
				pressed && styles.pressed,
				(disabled || loading) && styles.disabled,
				isActive && styles.activated,
				style,
			]}
		>
			{loading ? (
				<ActivityIndicator color="#fff" />
			) : (
				<Text style={[styles.text, textStyle]}>{title}</Text>
			)}
		</Pressable>
	);
};

export default CustomButton;

const styles = StyleSheet.create({
	button: {
		backgroundColor: "white",
		borderRadius: 14,
		alignItems: "center",
		justifyContent: "center",
		width: 105,
		height: 44,
	},
	text: {
		fontSize: 16,
	},
	pressed: {
		opacity: 0.8,
		transform: [{ scale: 0.98 }],
	},
	disabled: {
		backgroundColor: "#94a3b8",
	},
	activated: {
		backgroundColor: "#E0B6FF",
	},
});
