// src/screens/auth/OtpScreen.tsx
import { useAuthStore } from "@/store/authStore";
import { api } from "@/utils/lib/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import OTPInputView from "@twotalltotems/react-native-otp-input";
import * as Device from "expo-device";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, View } from "react-native";

const OtpScreen = () => {
	const [loading, setLoading] = useState(false);
	const { phone } = useLocalSearchParams<{ phone: string }>();
	const router = useRouter();
	const { setUser } = useAuthStore();

	const handleVerify = async (code: string) => {
		setLoading(true);
		try {
			const deviceId = Device.osBuildId || "unknown";
			const pushToken = "temp";

			const res = await api.post("/auth/verify-otp", {
				phone,
				code,
				deviceId,
				pushToken,
			});

			const { accessToken, refreshToken, user } = res.data;

			await AsyncStorage.multiSet([
				["accessToken", accessToken],
				["refreshToken", refreshToken],
			]);

			setUser(user);
			router.replace("/(app)/home");
		} catch (err: any) {
			Alert.alert("Ошибка", err.response?.data?.message || "Неверный код");
		} finally {
			setLoading(false);
		}
	};

	return (
		<View style={{ padding: 20, flex: 1, justifyContent: "center" }}>
			<OTPInputView
				style={{ width: "80%", height: 60 }}
				pinCount={6}
				autoFocusOnLoad
				codeInputFieldStyle={{
					width: 50,
					height: 50,
					borderWidth: 2,
					borderRadius: 12,
					color: "#000",
					fontSize: 24,
					fontWeight: "bold",
				}}
				codeInputHighlightStyle={{
					borderColor: "#007AFF",
				}}
				onCodeFilled={code => {
					handleVerify(code);
				}}
			/>
		</View>
	);
};

export default OtpScreen;
