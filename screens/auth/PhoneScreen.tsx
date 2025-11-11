import { requestOtp } from "@/api/auth";
import BackButton from "@/components/BackButton";
import Button from "@/components/Button";
import { CountryPicker } from "@/components/CountryPicker";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, layout } from "@/constants/theme";
import { connectSocket } from "@/utils/socket/socket";
import { verticalScale } from "@/utils/styling";
import { router } from "expo-router";
import React, { useState } from "react";
import {
	Alert,
	KeyboardAvoidingView,
	Platform,
	StyleSheet,
	TextInput,
	View,
} from "react-native";

export default function PhoneScreen() {
	const [dialCode, setDialCode] = useState("+375");
	const [phone, setPhone] = useState("");
	const [loading, setLoading] = useState(false);

	const onSend = async () => {
		const rawPhone = phone.replace(/\D/g, "");
		if (!rawPhone) {
			Alert.alert("Ошибка", "Введите номер телефона");
			return;
		}

		const fullPhone = `${dialCode}${rawPhone}`;
		await requestOtp(fullPhone);

		try {
			setLoading(true);

			router.push({
				pathname: "/(auth)/otp",
				params: { phone: fullPhone },
			});
		} catch (err: any) {
			console.log("REQ_OTP_ERR >>>", err?.response?.data || err?.message);
			Alert.alert(
				"Ошибка",
				err?.response?.data?.message || "Не удалось отправить код"
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<KeyboardAvoidingView
			style={{ flex: 1 }}
			behavior={Platform.OS === "ios" ? "padding" : "height"}
		>
			<ScreenWrapper showPattern>
				<View style={layout.container}>
					<View style={layout.header}>
						<BackButton iconSize={28} />
						{/* <Typo size={14} color={colors.neutral400}>
							Забыли пароль?
						</Typo> */}
					</View>
					<View style={layout.content}>
						<View>
							<Typo size={30} fontWeight="800" style={styles.title}>
								Вход по номеру телефона
							</Typo>
							<Typo color={colors.neutral500} style={styles.subtitle}>
								Укажи свой номер, мы отправим код подтверждения
							</Typo>

							<View style={styles.row}>
								<CountryPicker value={dialCode} onChange={setDialCode} />
								<TextInput
									value={phone}
									onChangeText={setPhone}
									keyboardType="phone-pad"
									placeholder="29 123 45 67"
									style={styles.input}
								/>
							</View>
						</View>
						<Button style={styles.button} onPress={onSend}>
							<Typo color={colors.white} size={18} fontWeight="700">
								{loading ? "Отправляем..." : "Отправить код"}
							</Typo>
						</Button>
					</View>
				</View>
			</ScreenWrapper>
		</KeyboardAvoidingView>
	);
}

const styles = StyleSheet.create({
	title: {
		marginBottom: verticalScale(10),
	},
	subtitle: {
		marginBottom: verticalScale(50),
	},
	row: {
		flexDirection: "row",
		gap: 10,
		alignItems: "center",
	},
	input: {
		flex: 1,
		backgroundColor: colors.white,
		borderRadius: 12,
		borderWidth: 1,
		borderColor: colors.neutral200,
		paddingHorizontal: 14,
		paddingVertical: 12,
		fontSize: 16,
	},
	button: {
		backgroundColor: colors.primary,
		marginTop: verticalScale(100),
	},
});
