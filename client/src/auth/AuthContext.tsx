import {
	createContext,
	useCallback,
	useContext,
	useMemo,
	useState,
	type ReactNode,
} from "react";

import { apiPost, apiPostNoPayload } from "../api/client";
import type { User } from "../types/user";

interface AuthContextValue {
	user: User | null;
	isAuthenticated: boolean;
	login: (username: string, password: string) => Promise<string | null>;
	register: (username: string, password: string) => Promise<string | null>;
	logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
	const [user, setUser] = useState<User | null>(null);

	const login = useCallback(async (username: string, password: string) => {
		const result = await apiPost<User>("/login", { username, password });
		if (!result.ok) return result.message;
		setUser(result.data);
		return null;
	}, []);

	const register = useCallback(
		async (username: string, password: string) => {
			const result = await apiPost<User>("/register", {
				username,
				password,
			});
			if (!result.ok) return result.message;
			setUser(result.data);
			return null;
		},
		[],
	);

	const logout = useCallback(async () => {
		await apiPostNoPayload("/logout");
		setUser(null);
	}, []);

	const value = useMemo(
		() => ({
			user,
			isAuthenticated: user !== null,
			login,
			register,
			logout,
		}),
		[user, login, register, logout],
	);

	return (
		<AuthContext.Provider value={value}>{children}</AuthContext.Provider>
	);
}

export function useAuth() {
	const ctx = useContext(AuthContext);
	if (!ctx) {
		throw new Error("useAuth must be used within AuthProvider");
	}
	return ctx;
}
