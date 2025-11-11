import { api } from "@/utils/lib/api";


export async function requestOtp(fullPhone: string) {
	return await api.post("/auth/request-otp", {
		phone: fullPhone,
	});
}

export async function verifyOtp(phone: string, code: string, deviceId: string, pushToken: string) {
	return await api.post("/auth/verify-otp", {
		phone,
		code,
		deviceId,
		pushToken,
	});
}

export async function logout() {
	return await api.post("/auth/logout");
}