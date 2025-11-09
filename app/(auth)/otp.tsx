import { OtpScreen } from "@/screens/auth/OtpScreen";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";

export default function OtpPage() {
	const { phone } = useLocalSearchParams<{ phone: string }>();
	const router = useRouter();

	if (!phone) {
		router.replace("/(auth)/login");
		return null;
	}

	return (
		<OtpScreen
			phone={phone}
			onDone={() => {
				router.replace("/(app)/home");
			}}
		/>
	);
}
