// app/(auth)/_layout.tsx
import { useAuthStore } from "@/store/authStore";
import { Redirect, Stack } from "expo-router";
import React from "react";

export default function AuthLayout() {
	const user = useAuthStore(s => s.user);

	if (user) {
		return <Redirect href="/(app)/home" />;
	}

	return (
		<Stack screenOptions={{ headerShown: false }}>
			<Stack.Screen name="phone" />
			<Stack.Screen name="otp" />
		</Stack>
	);
}
