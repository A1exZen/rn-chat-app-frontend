import { colors } from "@/constants/theme";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Animated, StatusBar, StyleSheet, View } from "react-native";

const SplashScreen = () => {
	const router = useRouter();

	useEffect(() => {
		setTimeout(() => {
			router.replace("/(auth)/welcome");
		}, 1500);
	}, [router]);

	return (
		<View style={styles.container}>
			<StatusBar barStyle="light-content" backgroundColor={colors.neutral900} />
			<Animated.Image
				source={require("@/assets/images/react-logo.png")}
				style={styles.logo}
				resizeMode={"contain"}
			/>
		</View>
	);
};

export default SplashScreen;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: colors.neutral900,
	},
	logo: {
		height: "23%",
		aspectRatio: 1,
	},
});
