import { View, Text, StyleSheet } from "react-native";
export default function Local() {
	return (
		<View style={s.root}>
			<Text style={s.text}>Local</Text>
		</View>
	);
}
const s = StyleSheet.create({
	root: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: "#e8e8e8",
	},
	text: { fontSize: 18, fontWeight: "700", color: "#154354" },
});
