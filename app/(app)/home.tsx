import Loading from "@/components/Loading";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, layout, radius, spacingX, spacingY } from "@/constants/theme";
import { useAuthStore } from "@/store/authStore";
import { testSocket } from "@/utils/socket/socketEvents";
import { Redirect } from "expo-router";
import { Plus, Search } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
	FlatList,
	KeyboardAvoidingView,
	Platform,
	StyleSheet,
	TouchableOpacity,
	View,
} from "react-native";
const MOCK_CHATS = Array.from({ length: 12 }).map((_, i) => ({
	id: String(i + 1),
	name: "Bob Bibob",
	lastMessage: "Привет, как дела",
	time: "15:22",
	avatar: null,
}));

const Home = () => {
	const { isAuthenticated, isLoading } = useAuthStore();
	const [activeTab, setActiveTab] = useState<"chats" | "groups">("chats");
	const [activeNavTab, setActiveNavTab] = useState<
		"contacts" | "chats" | "calls" | "settings"
	>("chats");

	useEffect(() => {
		testSocket(testSocketCallbackHandler);
		testSocket(null);

		return () => {
			testSocket(testSocketCallbackHandler, true);
		};

}, []);

	const testSocketCallbackHandler = (data: any) => {
		console.log("testSocketCallbackHandler: ", data);
	};

	if (isLoading) return <Loading />;
	if (!isAuthenticated) return <Redirect href="/(auth)/welcome" />;

	return (
		<KeyboardAvoidingView
			style={{ flex: 1 }}
			behavior={Platform.OS === "ios" ? "padding" : "height"}
		>
			<ScreenWrapper showPattern>
				<View style={layout.container}>
					<View style={layout.header}>
						<View style={styles.headerLeft}>
							<View style={styles.avatar}>
								<Typo color={colors.white} fontWeight="700">
									B
								</Typo>
							</View>
							<View>
								<Typo size={16} fontWeight="700">
									Bob Bibob
								</Typo>
								<Typo size={12} color={colors.neutral400}>
									онлайн
								</Typo>
							</View>
						</View>

						<View style={styles.headerActions}>
							<TouchableOpacity style={styles.iconBtn}>
								<Search size={20} />
							</TouchableOpacity>
							<TouchableOpacity style={styles.iconBtn}>
								<Plus />
							</TouchableOpacity>
						</View>
					</View>

					<View style={styles.content}>
						{/* Tabs */}
						<View style={styles.tabs}>
							<TouchableOpacity
								style={[styles.tab, activeTab === "chats" && styles.tabActive]}
								onPress={() => setActiveTab("chats")}
							>
								<Typo
									size={14}
									color={
										activeTab === "chats" ? colors.white : colors.neutral600
									}
								>
									Чаты
								</Typo>
							</TouchableOpacity>
							<TouchableOpacity
								style={[styles.tab, activeTab === "groups" && styles.tabActive]}
								onPress={() => setActiveTab("groups")}
							>
								<Typo
									size={14}
									color={
										activeTab === "groups" ? colors.white : colors.neutral600
									}
								>
									Группы
								</Typo>
							</TouchableOpacity>
						</View>

						{/* Content */}
						<FlatList
							data={MOCK_CHATS}
							keyExtractor={item => item.id}
							showsVerticalScrollIndicator={false}
							style={{ marginTop: 10 }}
							contentContainerStyle={{ paddingBottom: 90 }}
							renderItem={({ item }) => (
								<TouchableOpacity style={styles.chatItem}>
									<View style={styles.chatLeft}>
										<View style={styles.chatAvatar}>
											<Typo color={colors.white} fontWeight="700">
												B
											</Typo>
										</View>
										<View>
											<Typo fontWeight="700">{item.name}</Typo>
											<Typo size={12} color={colors.neutral500}>
												{item.lastMessage}
											</Typo>
										</View>
									</View>
									<Typo size={11} color={colors.neutral400}>
										{item.time}
									</Typo>
								</TouchableOpacity>
							)}
						/>
					</View>

					{/* Nav bar */}
					{/* <Navbar /> */}
				</View>
			</ScreenWrapper>
		</KeyboardAvoidingView>
	);
};

export default Home;

const styles = StyleSheet.create({
	headerLeft: {
		flexDirection: "row",
		gap: 12,
		alignItems: "center",
	},
	avatar: {
		width: 46,
		height: 46,
		borderRadius: 23,
		backgroundColor: colors.primary,
		justifyContent: "center",
		alignItems: "center",
	},
	headerActions: {
		flexDirection: "row",
		gap: 10,
	},
	iconBtn: {
		width: 32,
		height: 32,
		borderRadius: 16,
		backgroundColor: "transparent",
		justifyContent: "center",
		alignItems: "center",
	},
	tabs: {
		flexDirection: "row",
		justifyContent: "center",
		gap: 10,
	},
	tab: {
		paddingHorizontal: 20,
		paddingVertical: 6,
		borderRadius: 50,
		backgroundColor: colors.neutral100,
	},
	tabActive: {
		backgroundColor: "#FF5A64",
	},
	tabActiveGray: {
		backgroundColor: "#D9D9D9",
	},
	content: {
		flex: 1,
		backgroundColor: colors.white,
		borderTopLeftRadius: radius._50,
		borderTopRightRadius: radius._50,
		paddingHorizontal: spacingX._20,
		paddingVertical: spacingY._10,
	},
	chatItem: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingVertical: 12,
		borderBottomWidth: StyleSheet.hairlineWidth,
		borderBottomColor: colors.neutral100,
	},
	chatLeft: {
		flexDirection: "row",
		gap: 10,
		alignItems: "center",
	},
	chatAvatar: {
		width: 42,
		height: 42,
		borderRadius: 21,
		backgroundColor: colors.primaryLight,
		justifyContent: "center",
		alignItems: "center",
	},
});
