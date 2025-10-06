import { create } from "zustand";
import { devtools } from "zustand/middleware";
import api from "../services/api";

const useAuthStore = create(
  devtools((set) => ({
    user: null,
    loading: true,
    setUser: (user) => set({ user, loading: false }),
    logout: () => set({ user: null, loading: false }),
    fetchUser: async () => {
    try {
        const res = await api.get("/auth/me");
        set({ user: res.data, loading: false }); // <-- use res.data directly
    } catch {
        set({ user: null, loading: false });
    }
    }
  }))
);

export default useAuthStore;
