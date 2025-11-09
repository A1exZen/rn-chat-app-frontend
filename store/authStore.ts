import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type User = {
	id: string;
	phone: string | null;
	name?: string | null;
	locale: string | null;
};

type AuthState = {
	user: User | null;
	isAuthenticated: boolean;
	isLoading: boolean;
	setUser: (user: User | null) => void;
	logout: () => void;
	init: () => Promise<void>;
};


export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: async (user) => {
    set({ user, isAuthenticated: !!user, isLoading: false });
    if (user) {
      await AsyncStorage.setItem("user", JSON.stringify(user));
    } else {
      await AsyncStorage.multiRemove(["user", "accessToken", "refreshToken"]);
    }
  },

  logout: async () => {
    set({ user: null, isAuthenticated: false, isLoading: false });
    await AsyncStorage.multiRemove(["accessToken", "refreshToken", "user"]);
  },

  init: async () => {
    try {
      const [userStr, accessToken] = await Promise.all([
        AsyncStorage.getItem("user"),
        AsyncStorage.getItem("accessToken"),
      ]);

      if (userStr && accessToken) {
        set({
          user: JSON.parse(userStr),
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        set({ isLoading: false });
      }
    } catch (err) {
      set({ isLoading: false });
    }
  },
}));
