import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

const Settings = () => {
	const { logout, user } = useAuthStore();
	const router = useRouter();
	const handleLogout = () => {
		logout();
		console.log("logout");

		router.replace("/(auth)/welcome");
	};
	return (
		<ScreenWrapper showPattern>
			<View style={styles.container}>
				<Typo size={20} fontWeight="700" style={{ marginBottom: 20 }}>
					Настройки
				</Typo>

				{user ? (
					<Typo style={{ marginBottom: 20 }}>
						Вы вошли как: {user.phone || user.id}
					</Typo>
				) : null}

				<TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
					<Typo color="#fff" fontWeight="700">
						Выйти
					</Typo>
				</TouchableOpacity>
			</View>
		</ScreenWrapper>
	);
};

export default Settings;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 20,
	},
	logoutBtn: {
		backgroundColor: "#FF5A64",
		paddingVertical: 12,
		borderRadius: 14,
		alignItems: "center",
	},
});
