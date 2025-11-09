import { ScreenWrapperProps } from "@/types";
import React from "react";
import {
	Dimensions,
	ImageBackground,
	Platform,
	StatusBar,
	StyleSheet,
	View,
} from "react-native";

const { height } = Dimensions.get("window");

const ScreenWrapper = ({
	style,
	children,
	showPattern = false,
	isModal = false,
	bgOpacity = 1,
}: ScreenWrapperProps) => {
	let paddingTop = Platform.OS === "ios" ? height * 0.06 : 40;
	let paddingBottom = 0;

	if (isModal) {
		paddingTop = Platform.OS === "ios" ? height * 0.02 : 45;
		paddingBottom = height * 0.02;
	}

	return (
		<ImageBackground
			style={{
				flex: 1,
			}}
			imageStyle={{ opacity: showPattern ? bgOpacity : 0 }}
			source={require("@/assets/images/bg-image.png")}
		>
			<View
				style={[
					{
						flex: 1,
						paddingTop,
						paddingBottom,
					},
					style,
				]}
			>
				<StatusBar barStyle={"light-content"} backgroundColor="transparent" />
				{children}
			</View>
		</ImageBackground>
	);
};

export default ScreenWrapper;

const styles = StyleSheet.create({});
