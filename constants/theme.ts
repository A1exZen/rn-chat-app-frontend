import { StyleSheet } from "react-native";
import { scale, verticalScale } from "../utils/styling";

export const colors = {
	primary: "#0B4870",
	secondary: "#F3334D",
	primaryLight: "#4E7E9D",
	primaryDark: "#0052CC",
	text: "#333333",
	white: "#FFFFFF",
	black: "#000000",
	rose: "#FFC0CB",
	otherBubble: "#E6E6FA",
	myBubble: "#98FB98",
	green: "#00FF00",
	neutral50: "#F5F5F5",
	neutral100: "#E0E0E0",
	neutral200: "#C0C0C0",
	neutral300: "#A9A9A9",
	neutral400: "#808080",
	neutral500: "#696969",
	neutral600: "#484848",
	neutral700: "#323232",
	neutral800: "#1C1C1C",
	neutral900: "#000000",
}

export const spacingX = {
	_3: scale(3),
	_5: scale(5),
	_7: scale(7),
	_10: scale(10),
	_15: scale(15),
	_20: scale(20),
	_25: scale(25),
	_30: scale(30),
	_35: scale(35),
	_40: scale(40)
}

export const spacingY = {
	_5: verticalScale(5),
	_7: verticalScale(7),
	_10: verticalScale(10),
	_12: verticalScale(12),
	_15: verticalScale(15),
	_20: verticalScale(20),
	_25: verticalScale(25),
	_30: verticalScale(30),
	_35: verticalScale(35),
	_40: verticalScale(40)
}

export const radius = {
	_3: verticalScale(3),
	_5: verticalScale(5),
	_7: verticalScale(7),
	_10: verticalScale(10),
	_15: verticalScale(15),
	_17: verticalScale(17),
	_20: verticalScale(20),
	_30: verticalScale(30),
	_40: verticalScale(40),
	_50: verticalScale(50),
	_60: verticalScale(60),
	_70: verticalScale(70),
	_80: verticalScale(80),
	_90: verticalScale(90),
	full: 200
}


export const layout = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "space-between",

	},
	header: {
		paddingHorizontal: spacingX._20,
		paddingTop: spacingY._15,
		paddingBottom: spacingY._15,
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
	},
	content: {
		flex: 1,
		paddingHorizontal: spacingX._20,
		justifyContent: "space-between",
		backgroundColor: colors.white,
		borderTopLeftRadius: radius._50,
		borderTopRightRadius: radius._50,
		borderCurve: "continuous",
		paddingVertical: spacingY._40,
	},
});