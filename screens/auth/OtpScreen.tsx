// src/screens/auth/OtpScreen.tsx
import { verifyOtp } from "@/api/auth";
import { colors } from "@/constants/theme";
import { useAuthStore } from "@/store/authStore";
import { connectSocket } from "@/utils/socket/socket";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Device from "expo-device";
import React, { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";

type Props = {
	phone: string;
	onDone?: () => void;
};

export default function OtpScreen({ phone, onDone }: Props) {
	const [code, setCode] = useState("");
	const [loading, setLoading] = useState(false);
	const { setUser } = useAuthStore();

	const handleVerify = async () => {
		if (code.length < 4) {
			Alert.alert("Ошибка", "Введите код");
			return;
		}
		setLoading(true);
		try {
			const deviceId = Device.osBuildId || "unknown";
			const pushToken = "temp";

			const res = await verifyOtp(phone, code, deviceId, pushToken);
			const { accessToken, refreshToken, user } = res.data;

			await AsyncStorage.multiSet([
				["accessToken", accessToken],
				["refreshToken", refreshToken],
				["user", JSON.stringify(user)],
			]);

			setUser(user);
			await connectSocket();
			onDone?.();
		} catch (err: any) {
			Alert.alert("Ошибка", err?.response?.data?.message || "Неверный код");
		} finally {
			setLoading(false);
		}
	};

	return (
		<View style={{ flex: 1, justifyContent: "center", padding: 20, gap: 16 }}>
			<TextInput
				value={code}
				onChangeText={setCode}
				keyboardType="number-pad"
				maxLength={6}
				placeholder="Код из SMS"
				style={{
					borderWidth: 1,
					borderColor: "#ddd",
					borderRadius: 12,
					paddingHorizontal: 16,
					paddingVertical: 12,
					fontSize: 22,
					letterSpacing: 10,
					textAlign: "center",
				}}
			/>
			<TouchableOpacity
				onPress={handleVerify}
				disabled={loading}
				style={{
					backgroundColor: loading ? colors.primaryDark : colors.primary,
					paddingVertical: 14,
					borderRadius: 14,
				}}
			>
				<Text style={{ color: "#fff", textAlign: "center", fontWeight: "600" }}>
					{loading ? "Проверяем..." : "Подтвердить"}
				</Text>
			</TouchableOpacity>
		</View>
	);
}
