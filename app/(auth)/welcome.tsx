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
						source={require("@/assets/images/logo.png")}
						style={styles.welcomeImage}
						resizeMode={"contain"}
					/>
					<Animated.Image
						entering={FadeIn.duration(700).springify()}
						source={require("@/assets/images/UNISONO.png")}
						style={styles.welcomeImage}
						resizeMode={"contain"}
					/>
					<Typo size={20} fontWeight={"400"} style={styles.subtitle}>
						Partner chats. Team calls. Client meetings. Works everywhere
					</Typo>
				</View>

				<Button
					style={styles.button}
					onPress={() => router.push("/(auth)/phone")}
				>
					<Typo color={colors.white} size={21} fontWeight={"600"}>
						Начать общаться
					</Typo>
					{/* <ChevronRight color={colors.white} /> */}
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
		textAlign: "center",
	},
	subtitle: {
		marginTop: verticalScale(20),
		textAlign: "center",
		color: colors.neutral500,
	},
	button: {
		backgroundColor: colors.primary,
		display: "flex",
		flexDirection: "row",
		gap: verticalScale(20),
		alignItems: "center",
	},
});
