import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { useState } from "react";

const PostCard = ({
	name,
	location,
	imageUrl,
	postDate,
	likes,
	comments,
	shares,
}) => {
	const [starred, setStarred] = useState(false);

	const getImageSource = () => {
		if (!imageUrl) {
			return { uri: "https://picsum.photos/600/400" };
		}

		if (typeof imageUrl === "string") {
			return { uri: imageUrl };
		}

		return imageUrl;
	};

	return (
		<View style={styles.mainContainer}>
			{/* ── Header ── */}
			<View style={styles.header}>
				<View style={styles.userRow}>
					<View style={styles.avatarCircle}>
						<Image
							source={require("@/assets/icons/user.png")}
							style={styles.profilePic}
							contentFit="cover"
						/>
					</View>

					<View>
						<Text style={styles.userName}>{name}</Text>

						<View style={styles.locationRow}>
							<FontAwesome
								name="location-arrow"
								size={10}
								color="#666"
							/>
							<Text style={styles.locationText}>{location}</Text>
						</View>
					</View>
				</View>

				<Text style={styles.dateText}>{postDate}</Text>
			</View>

			{/* ── Post Image ── */}
			<Image
				source={getImageSource()}
				style={styles.postImage}
				contentFit="cover"
				transition={300}
			/>

			{/* ── Actions ── */}
			<View style={styles.actionsRow}>
				<View style={styles.leftActions}>
					{/* Star */}
					<TouchableOpacity
						style={styles.actionBtn}
						onPress={() => setStarred((p) => !p)}
					>
						<Ionicons
							name={starred ? "star" : "star-outline"}
							size={25}
							color="#154354"
						/>
						<Text style={styles.actionCount}>{likes}</Text>
					</TouchableOpacity>

					{/* Comment */}
					<TouchableOpacity style={styles.actionBtn}>
						<Ionicons
							name="chatbubble-ellipses-outline"
							size={25}
							color="#154354"
						/>
						<Text style={styles.actionCount}>{comments}</Text>
					</TouchableOpacity>

					{/* Share */}
					<TouchableOpacity style={styles.actionBtn}>
						<Ionicons
							name="paper-plane-outline"
							size={25}
							color="#154354"
						/>
						<Text style={styles.actionCount}>{shares}</Text>
					</TouchableOpacity>
				</View>

				{/* Menu */}
				<TouchableOpacity>
					<Ionicons name="ellipsis-vertical" size={22} color="#555" />
				</TouchableOpacity>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	mainContainer: {
		width: "95%",
		backgroundColor: "#fff",
		borderRadius: 14,
		overflow: "hidden",
		paddingBottom: 10,
		elevation: 2,
	},

	header: {
		height: 60,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: 12,
	},

	userRow: {
		flexDirection: "row",
		alignItems: "center",
		gap: 8,
	},

	avatarCircle: {
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: "#ddd",
		overflow: "hidden",
	},

	profilePic: {
		height: 40,
		width: 40,
	},

	userName: {
		fontSize: 14,
		fontWeight: "700",
		color: "#111",
	},

	locationRow: {
		flexDirection: "row",
		alignItems: "center",
		gap: 4,
		marginTop: 2,
	},

	locationText: {
		fontSize: 11,
		color: "#666",
	},

	dateText: {
		fontSize: 11,
		color: "#888",
	},

	postImage: {
		width: "100%",
		height: 280,
		backgroundColor: "#eee", // helps debug loading
	},

	actionsRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		paddingHorizontal: 16,
		paddingTop: 10,
	},

	leftActions: {
		flexDirection: "row",
		gap: 18,
	},

	actionBtn: {
		flexDirection: "row",
		alignItems: "center",
		gap: 5,
	},

	actionCount: {
		fontSize: 13,
		fontWeight: "600",
		color: "#222",
	},
});

export default PostCard;
