import Color from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import React, { Dispatch, ReactNode, SetStateAction } from "react";
import {
	Modal,
	Pressable,
	StyleSheet,
	Text,
	TextInput,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface FullScreenSearchProps {
	children: ReactNode;
	visible: boolean;
	value: string;
	onChange: (e: string) => void;
	setVisible: Dispatch<SetStateAction<boolean>>;
}
export default function FullScreenSearch({
	children,
	visible,
	value,
	setVisible,
	onChange,
}: FullScreenSearchProps) {
	return (
		<>
			{/* Full Screen Search Modal */}
			<Modal
				visible={visible}
				style={{ backgroundColor: "transparent" }}
				animationType="slide"
				statusBarTranslucent
			>
				<SafeAreaView style={styles.container}>
					{/* Top Search Bar */}
					<View style={styles.searchHeader}>
						<Pressable onPress={() => setVisible(false)}>
							<Ionicons
								name="arrow-back"
								size={24}
								color="#000"
							/>
						</Pressable>

						<TextInput
							value={value}
							onChangeText={onChange}
							placeholder="Search..."
							autoFocus
							style={styles.input}
						/>

						{value.length > 0 && (
							<Pressable onPress={() => onChange("")}>
								<Ionicons
									name="close-circle"
									size={22}
									color="gray"
								/>
							</Pressable>
						)}
					</View>

					{/* Search Results Area */}
					<View style={styles.results}>
						<Text>Search results for "{value}"</Text>
						{/* Render FlatList here */}
						{children}
					</View>
				</SafeAreaView>
			</Modal>
		</>
	);
}

const styles = StyleSheet.create({
	openBtn: {
		position: "absolute",
		top: 0,
		left: 0,
		zIndex: 10000,
		width: "100%",
		height: "100%",
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#8facecff",
		padding: 10,
		borderRadius: 8,
	},
	container: {
		flex: 1,
		backgroundColor: Color.lightVoiletTransparent,
	},
	searchHeader: {
		flexDirection: "row",
		alignItems: "center",
		padding: 12,
		borderBottomWidth: 1,
		borderColor: "#eee",
	},
	input: {
		flex: 1,
		marginHorizontal: 10,
		paddingVertical: 8,
		fontSize: 16,
	},
	results: {
		flex: 1,
		padding: 16,
	},
});
