// src/api/client.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://192.168.1.100:3000";

export const api = axios.create({
	baseURL: API_URL,
	timeout: 10000,
});

api.interceptors.request.use(async (config) => {
	const accessToken = await AsyncStorage.getItem("accessToken");
	if (accessToken) {
		config.headers.Authorization = `Bearer ${accessToken}`;
	}
	return config;
});

api.interceptors.response.use(
	(response) => response,
	async (error) => {
		const originalRequest = error.config;

		if (error.response?.status === 401 && !originalRequest._retry) {
			originalRequest._retry = true;

			try {
				const refreshToken = await AsyncStorage.getItem("refreshToken");
				if (!refreshToken) throw new Error("No refresh token");

				const res = await axios.post(`${API_URL}/auth/refresh`, { refreshToken });
				const { accessToken } = res.data;

				await AsyncStorage.setItem("accessToken", accessToken);

				originalRequest.headers.Authorization = `Bearer ${accessToken}`;
				return api(originalRequest);
			} catch (refreshError) {
				await AsyncStorage.multiRemove(["accessToken", "refreshToken", "user"]);
				return Promise.reject(refreshError);
			}
		}

		return Promise.reject(error);
	}
);