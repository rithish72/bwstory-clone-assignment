import {
	StyleSheet,
	Text,
	View,
	ScrollView,
	TouchableOpacity,
	Dimensions,
} from "react-native";
import { Image } from "expo-image";
import { Ionicons, FontAwesome } from "@expo/vector-icons";

const { width } = Dimensions.get("window");
const GRID_COL = (width - 18) / 2; // 2-col grid

// Sample posts for "All Post's" grid — replace with real user posts
const MY_POSTS = [
	{
		id: "p1",
		imageUrl:
			"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
	},
	{
		id: "p2",
		imageUrl:
			"https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400",
	},
	{
		id: "p3",
		imageUrl:
			"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400",
	},
	{
		id: "p4",
		imageUrl:
			"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400",
	},
	{
		id: "p5",
		imageUrl:
			"https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400",
	},
	{
		id: "p6",
		imageUrl:
			"https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=400",
	},
];

/* ── Small grid card matching the image ── */
const GridCard = ({ imageUrl }) => (
	<View style={gridStyles.card}>
		{/* top-left three dots */}
		<View style={gridStyles.dotsWrap}>
			<Text style={gridStyles.dots}>• • •</Text>
		</View>
		{/* top-right bookmark */}
		<TouchableOpacity style={gridStyles.bookmarkWrap}>
			<Ionicons name="bookmark-outline" size={14} color="#555" />
		</TouchableOpacity>

		<Image
			source={{ uri: imageUrl }}
			style={gridStyles.image}
			contentFit="cover"
			transition={200}
		/>

		{/* bottom actions: comment | heart | bookmark */}
		<View style={gridStyles.actions}>
			<TouchableOpacity>
				<Ionicons name="chatbubble-outline" size={16} color="#444" />
			</TouchableOpacity>
			<TouchableOpacity>
				<Ionicons name="heart" size={16} color="#e74c3c" />
			</TouchableOpacity>
			<TouchableOpacity>
				<Ionicons name="bookmark-outline" size={16} color="#444" />
			</TouchableOpacity>
		</View>
	</View>
);

const gridStyles = StyleSheet.create({
	card: {
		width: GRID_COL,
		backgroundColor: "#fff",
		borderRadius: 10,
		overflow: "hidden",
		marginBottom: 6,
	},
	dotsWrap: {
		position: "absolute",
		top: 5,
		left: 7,
		zIndex: 2,
	},
	dots: {
		fontSize: 10,
		color: "#555",
		letterSpacing: 1,
	},
	bookmarkWrap: {
		position: "absolute",
		top: 5,
		right: 7,
		zIndex: 2,
	},
	image: {
		width: "100%",
		height: 120,
	},
	actions: {
		flexDirection: "row",
		justifyContent: "space-around",
		paddingVertical: 8,
		paddingHorizontal: 8,
	},
});

/* ── STAT BOX ── */
const StatBox = ({ value, label }) => (
	<View style={styles.statBox}>
		<Text style={styles.statValue}>{value}</Text>
		<Text style={styles.statLabel}>{label}</Text>
	</View>
);

/* ── PROFILE SCREEN ── */
export default function ProfileTab() {
	return (
		<ScrollView
			style={styles.root}
			showsVerticalScrollIndicator={false}
			contentContainerStyle={{ paddingBottom: 30 }}
		>
			{/* Cover image */}
			<View style={styles.coverWrap}>
				<Image
					source={{
						uri: "https://static.vecteezy.com/system/resources/thumbnails/006/654/400/small_2x/abstract-blue-digital-particles-wave-and-digital-data-network-connections-for-technology-background-concept-communication-or-social-media-connection-background-photo.jpg",
					}}
					style={styles.cover}
					contentFit="cover"
				/>

				{/* Edit button */}
				<TouchableOpacity style={styles.editBtn}>
					<Text style={styles.editText}>Edit...</Text>
					<Ionicons name="pencil" size={13} color="#154354" />
				</TouchableOpacity>
			</View>

			{/* Avatar centered, overlapping cover */}
			<View style={styles.avatarWrap}>
				<Image
					source={require("@/assets/icons/user.png")}
					style={styles.avatar}
				/>
			</View>

			{/* Name + bio */}
			<View style={styles.nameSect}>
				<Text style={styles.fullName}>Full Name</Text>
				<Text style={styles.bio}>....About or Bio....</Text>
			</View>

			{/* Stats */}
			<View style={styles.statsRow}>
				<StatBox value="20" label="Feed" />
				<StatBox value="1M" label="Followers" />
				<StatBox value="500" label="Following" />
				<StatBox value="10" label={"Blocked\nProfiles"} />
			</View>

			{/* Divider */}
			<View style={styles.divider} />

			{/* All Post's header */}
			<View style={styles.postsHeader}>
				<Text style={styles.postsTitle}>All Post's</Text>
			</View>

			{/* 2-column grid */}
			<View style={styles.grid}>
				{MY_POSTS.map((p) => (
					<GridCard key={p.id} imageUrl={p.imageUrl} />
				))}
			</View>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	root: {
		flex: 1,
		backgroundColor: "#efefef",
	},

	/* Cover */
	coverWrap: {
		position: "relative",
	},
	cover: {
		width: "100%",
		height: 145,
	},
	editBtn: {
		position: "absolute",
		top: 10,
		right: 12,
		flexDirection: "row",
		alignItems: "center",
		gap: 5,
		backgroundColor: "rgba(255,255,255,0.88)",
		paddingHorizontal: 10,
		paddingVertical: 4,
		borderRadius: 12,
	},
	editText: {
		fontSize: 12,
		fontWeight: "700",
		color: "#154354",
	},

	/* Avatar */
	avatarWrap: {
		alignSelf: "center",
		marginTop: -48,
		width: 96,
		height: 96,
		borderRadius: 48,
		borderWidth: 3,
		borderColor: "#fff",
		backgroundColor: "#154354",
		overflow: "hidden",
		elevation: 4,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.2,
		shadowRadius: 4,
	},
	avatar: {
		width: 96,
		height: 96,
	},

	/* Name */
	nameSect: {
		alignItems: "center",
		paddingTop: 10,
		paddingBottom: 16,
		backgroundColor: "#efefef",
	},
	fullName: {
		fontSize: 22,
		fontWeight: "800",
		color: "#111",
	},
	bio: {
		fontSize: 13,
		color: "#999",
		marginTop: 3,
	},

	/* Stats */
	statsRow: {
		flexDirection: "row",
		justifyContent: "space-around",
		paddingVertical: 12,
		paddingHorizontal: 8,
		backgroundColor: "#efefef",
	},
	statBox: {
		alignItems: "center",
	},
	statValue: {
		fontSize: 20,
		fontWeight: "800",
		color: "#111",
	},
	statLabel: {
		fontSize: 11,
		fontWeight: "600",
		color: "#154354",
		textAlign: "center",
		marginTop: 2,
	},

	/* Divider */
	divider: {
		height: 1,
		backgroundColor: "#ddd",
		marginHorizontal: 14,
		marginVertical: 4,
	},

	/* Post grid */
	postsHeader: {
		paddingHorizontal: 12,
		paddingTop: 12,
		paddingBottom: 8,
	},
	postsTitle: {
		fontSize: 17,
		fontWeight: "800",
		color: "#111",
		textDecorationLine: "underline",
	},
	grid: {
		flexDirection: "row",
		flexWrap: "wrap",
		paddingHorizontal: 6,
		gap: 6,
	},
});
