// src/screens/auth/PhoneScreen.tsx
import { api } from "@/utils/lib/api";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Button, TextInput, View } from "react-native";

const PhoneScreen = () => {
	const [phone, setPhone] = useState("");
	const [loading, setLoading] = useState(false);
	const router = useRouter();

	const handleSubmit = async () => {
		if (!phone.match(/^\+?[1-9]\d{1,14}$/)) {
			Alert.alert("Ошибка", "Введите корректный номер");
			return;
		}

		setLoading(true);
		try {
			await api.post("/auth/request-otp", { phone });
			router.push({
				pathname: "/(auth)/otp",
				params: { phone },
			});
		} catch (err: any) {
			Alert.alert("Ошибка", err.response?.data?.message || "Попробуйте позже");
		} finally {
			setLoading(false);
		}
	};

	return (
		<View style={{ padding: 20, flex: 1, justifyContent: "center" }}>
			<TextInput
				placeholder="+79123456789"
				value={phone}
				onChangeText={setPhone}
				keyboardType="phone-pad"
				autoFocus
			/>
			<Button
				title={loading ? "Отправка..." : "Продолжить"}
				onPress={handleSubmit}
			/>
		</View>
	);
};

export default PhoneScreen;
