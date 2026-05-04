import { StyleSheet, View, TouchableOpacity } from "react-native";
import { useNavigation } from "expo-router";
import { DrawerActions } from "@react-navigation/native";
import { EvilIcons, Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";

const CustomHeader = () => {
	const navigation = useNavigation();

	return (
		<SafeAreaView style={styles.safeArea} edges={["top"]}>
			<View style={styles.header}>
				{/* Menu */}
				<TouchableOpacity
					onPress={() =>
						navigation.dispatch(DrawerActions.openDrawer())
					}
				>
					<Ionicons name="menu-outline" size={28} color="#fff" />
				</TouchableOpacity>

				{/* Logo */}
				<Image
					source={require("@/assets/icons/BWstoryLogo.png")}
					style={styles.logo}
				/>

				{/* Search */}
				<TouchableOpacity>
					<EvilIcons name="search" size={30} color="#fff" />
				</TouchableOpacity>
			</View>
		</SafeAreaView>
	);
};

const styles = StyleSheet.create({
	safeArea: {
		backgroundColor: "#103540",
	},
	header: {
		height: 56,
		width: "100%",
		backgroundColor: "#154354",
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingHorizontal: 16,
	},
	logo: {
		height: 40,
		width: 250,
		resizeMode: "contain",
		tintColor: "#fff",
	},
});

export default CustomHeader;
