// app/(auth)/_layout.tsx
import Navbar from "@/components/home/Navbar";
import { Slot } from "expo-router";
import React from "react";
import { View } from "react-native";

export default function AppLayout() {
	return (
		<View style={{ flex: 1 }}>
			<Slot />
			<Navbar />
		</View>
	);
}
