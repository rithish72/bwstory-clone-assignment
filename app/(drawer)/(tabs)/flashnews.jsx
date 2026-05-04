import { StyleSheet, View, FlatList, Text, StatusBar } from "react-native";
import PostCard from "@/src/components/ui/postCard";
import { PostData } from "@/src/staticData/postData";

export default function FlashNews() {
	// Show only latest posts (all, no category filter needed)
	return (
		<View style={styles.root}>
			<StatusBar barStyle="light-content" backgroundColor="#154354" />
			<FlatList
				data={PostData}
				keyExtractor={(item) => item.id}
				contentContainerStyle={styles.feed}
				showsVerticalScrollIndicator={false}
				renderItem={({ item }) => (
					<PostCard
						name={item.name}
						location={item.location}
						imageUrl={item.imageUrl}
						postDate={item.postDate}
						postContent={item.postContent}
						likes={item.likes}
						comments={item.comments}
						shares={item.shares}
					/>
				)}
				ListEmptyComponent={
					<View style={styles.empty}>
						<Text style={styles.emptyText}>
							No flash news available.
						</Text>
					</View>
				}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	root: {
		flex: 1,
		backgroundColor: "#e8e8e8",
	},
	feed: {
		paddingTop: 10,
		paddingBottom: 20,
		gap: 8,
		alignItems: "center",
	},
	empty: {
		paddingTop: 60,
		alignItems: "center",
	},
	emptyText: {
		color: "#888",
		fontSize: 14,
	},
});
