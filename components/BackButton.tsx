import { colors } from "@/constants/theme";
import { BackButtonProps } from "@/types";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

const BackButton = ({
	style,
	iconSize = 26,
	color = colors.white,
}: BackButtonProps) => {
	const router = useRouter();
	return (
		<TouchableOpacity
			style={[styles.button, style]}
			onPress={() => router.back()}
		>
			<ChevronLeft size={verticalScale(iconSize)} />
		</TouchableOpacity>
	);
};

export default BackButton;

const styles = StyleSheet.create({
	button: {},
});
