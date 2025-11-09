import PhoneScreen from "@/screens/auth/PhoneScreen";
import { useRouter } from "expo-router";
import React from "react";

export default function PhonePage() {
	const router = useRouter();

	return <PhoneScreen />;
}

// import BackButton from "@/components/BackButton";
// import Button from "@/components/Button";
// import Input from "@/components/Input";
// import ScreenWrapper from "@/components/ScreenWrapper";
// import Typo from "@/components/Typo";
// import { colors, radius, spacingX, spacingY } from "@/constants/theme";
// import { useRouter } from "expo-router";
// import { KeyRound, Phone } from "lucide-react-native";
// import React, { useRef } from "react";
// import {
// 	Alert,
// 	KeyboardAvoidingView,
// 	Platform,
// 	Pressable,
// 	ScrollView,
// 	StyleSheet,
// 	View,
// } from "react-native";

// const Login = () => {
// 	const phoneRef = useRef<string>("");
// 	const passwordRef = useRef<string>("");
// 	const [isLoading, setIsLoading] = React.useState(false);
// 	const router = useRouter();

// 	const handleSubmit = async () => {
// 		if (!phoneRef.current || !passwordRef.current) {
// 			Alert.alert("Вход", "Введите все поля!");
// 			return;
// 		}
// 		setIsLoading(true);
// 		await new Promise(resolve => setTimeout(resolve, 2000));
// 		setIsLoading(false);
// 		router.push("/(auth)/welcome");
// 	};

// 	return (
// 		<KeyboardAvoidingView
// 			style={{ flex: 1 }}
// 			behavior={Platform.OS === "ios" ? "padding" : "height"}
// 		>
// 			<ScreenWrapper>
// 				<View style={styles.container}>
// 					<View style={styles.header}>
// 						<BackButton iconSize={28} />
// 						<Typo size={14} color={colors.neutral400}>
// 							Забыли пароль?
// 						</Typo>
// 					</View>

// 					<View style={styles.content}>
// 						<ScrollView
// 							contentContainerStyle={styles.form}
// 							showsVerticalScrollIndicator={false}
// 						>
// 							<View style={{ gap: spacingY._10, marginBottom: spacingY._15 }}>
// 								<Typo size={28} fontWeight={600}>
// 									С возвращением!
// 								</Typo>
// 								<Typo color={colors.neutral400}>
// 									Введите ваши данные, чтобы продолжить!
// 								</Typo>
// 							</View>

// 							<Input
// 								placeholder="Введите ваш номер"
// 								onChangeText={(value: string) => (phoneRef.current = value)}
// 								icon={<Phone color={colors.neutral500} />}
// 							/>
// 							<Input
// 								placeholder="Введите ваш пароль"
// 								secureTextEntry
// 								onChangeText={(value: string) => (passwordRef.current = value)}
// 								icon={<KeyRound color={colors.neutral500} />}
// 							/>

// 							<View style={{ marginTop: spacingY._25, gap: spacingY._15 }}>
// 								<Button loading={isLoading} onPress={handleSubmit}>
// 									<Typo fontWeight="bold" color={colors.white} size={18}>
// 										Войти
// 									</Typo>
// 								</Button>

// 								<View style={styles.footer}>
// 									<Typo color={colors.neutral400}>Нет аккаунта?</Typo>
// 									<Pressable onPress={() => router.push("/(auth)/register")}>
// 										<Typo fontWeight="bold" color={colors.secondary}>
// 											Зарегистрироваться
// 										</Typo>
// 									</Pressable>
// 								</View>
// 							</View>
// 						</ScrollView>
// 					</View>
// 				</View>
// 			</ScreenWrapper>
// 		</KeyboardAvoidingView>
// 	);
// };

// export default Login;

// const styles = StyleSheet.create({
// 	container: {
// 		flex: 1,
// 		justifyContent: "space-between",
// 	},
// 	header: {
// 		paddingHorizontal: spacingX._20,
// 		paddingTop: spacingY._15,
// 		paddingBottom: spacingY._25,
// 		flexDirection: "row",
// 		justifyContent: "space-between",
// 		alignItems: "center",
// 	},
// 	content: {
// 		flex: 1,
// 		backgroundColor: colors.white,
// 		borderTopLeftRadius: radius._50,
// 		borderTopRightRadius: radius._50,
// 		borderCurve: "continuous",
// 		paddingHorizontal: spacingX._20,
// 		paddingTop: spacingY._20,
// 	},
// 	form: {
// 		gap: spacingY._15,
// 		marginTop: spacingY._20,
// 	},

// 	footer: {
// 		flexDirection: "row",
// 		justifyContent: "center",
// 		alignItems: "center",
// 		gap: 5,
// 	},
// });
