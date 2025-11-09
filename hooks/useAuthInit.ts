// src/hooks/useAuthInit.ts
import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";

export const useAuthInit = () => {
  const { init, isLoading } = useAuthStore();

  useEffect(() => {
    init();
  }, []);

  return { isReady: !isLoading };
};