import Button from "@/components/Button";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, spacingX, spacingY } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

const Welcome = () => {
	return (
		<ScreenWrapper showPattern={true}>
			<View style={styles.container}>
				<View style={styles.centered}>
					<Animated.Image
						entering={FadeIn.duration(700).springify()}
						source={require("@/assets/images/illustration-home.png")}
						style={styles.welcomeImage}
						resizeMode={"contain"}
					/>
					<Typo size={43} fontWeight={"900"} style={styles.title}>
						Chat App
					</Typo>
					<Typo size={27} fontWeight={"500"} style={styles.subtitle}>
						Общайся без границ и языковых барьеров
					</Typo>
				</View>

				<Button
					style={styles.button}
					onPress={() => router.push("/(auth)/login")}
				>
					<Typo color={colors.white} size={23} fontWeight={"bold"}>
						Начать!
					</Typo>
				</Button>
			</View>
		</ScreenWrapper>
	);
};

export default Welcome;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "space-between",
		paddingHorizontal: spacingX._20,
		marginVertical: spacingY._40,
	},
	centered: {
		alignItems: "center",
	},
	welcomeImage: {
		alignSelf: "center",
	},
	title: {
		marginTop: verticalScale(30),
		textAlign: "center",
	},
	subtitle: {
		marginTop: verticalScale(10),
		textAlign: "center",
	},
	button: {
		backgroundColor: colors.primary,
	},
});
