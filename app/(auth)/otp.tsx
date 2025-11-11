// app/(auth)/otp.tsx
import OtpScreen from "@/screens/auth/OtpScreen";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from "react";

export default function OtpPage() {
	const { phone } = useLocalSearchParams<{ phone: string }>();
	const router = useRouter();

	useEffect(() => {
		if (!phone) {
			router.replace("/(auth)/phone");
		}
	}, [phone]);

	if (!phone) {
		return null;
	}

	return (
		<OtpScreen phone={phone} onDone={() => router.replace("/(app)/home")} />
	);
}
