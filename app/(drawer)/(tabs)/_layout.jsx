import { Tabs } from "expo-router";
import { Ionicons, FontAwesome5, MaterialIcons } from "@expo/vector-icons";
import CustomHeader from "@/src/components/customHeader";

export default function TabLayout() {
	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: "#154354",
				tabBarInactiveTintColor: "#aaa",
				tabBarStyle: {
					backgroundColor: "#fff",
					borderTopWidth: 0.5,
					borderTopColor: "#ddd",
					height: 62,
					paddingBottom: 8,
					paddingTop: 4,
				},
				tabBarLabelStyle: {
					fontSize: 10,
					fontWeight: "600",
				},
				header: () => <CustomHeader />,
			}}
		>
			{/* Flash News → shows post feed */}
			<Tabs.Screen
				name="flashnews"
				options={{
					title: "Flash News",
					tabBarIcon: ({ color, size }) => (
						<MaterialIcons
							name="article"
							size={size}
							color={color}
						/>
					),
				}}
			/>

			{/* Local */}
			<Tabs.Screen
				name="local"
				options={{
					title: "Local",
					tabBarIcon: ({ color, size }) => (
						<Ionicons name="location" size={size} color={color} />
					),
				}}
			/>

			{/* Add New Post (center) → blank screen */}
			<Tabs.Screen
				name="index"
				options={{
					title: "Add New Post",
					tabBarIcon: ({ focused }) => (
						<Ionicons
							name="add-circle-outline"
							size={30}
							color={focused ? "#154354" : "#aaa"}
						/>
					),
				}}
			/>

			{/* Notifications */}
			<Tabs.Screen
				name="notifications"
				options={{
					title: "Notifications",
					tabBarIcon: ({ color, size }) => (
						<Ionicons
							name="notifications"
							size={size}
							color={color}
						/>
					),
				}}
			/>

			{/* Profile */}
			<Tabs.Screen
				name="profile"
				options={{
					title: "Profile",
					tabBarIcon: ({ color, size }) => (
						<FontAwesome5
							name="user-circle"
							size={size}
							color={color}
						/>
					),
				}}
			/>
		</Tabs>
	);
}
