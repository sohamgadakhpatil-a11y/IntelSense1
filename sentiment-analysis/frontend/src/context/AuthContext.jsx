import { createContext, useContext, useMemo, useState } from "react";
import { loginUser, registerUser } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        if (typeof window === "undefined") return null;

        const savedUser = window.localStorage.getItem("intelsense-user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [token, setToken] = useState(() => {
        if (typeof window === "undefined") return "";
        return window.localStorage.getItem("intelsense-token") || "";
    });

    const [loading, setLoading] = useState(false);

    const persistSession = (sessionUser, sessionToken) => {
        setUser(sessionUser);
        setToken(sessionToken);

        if (typeof window !== "undefined") {
            window.localStorage.setItem("intelsense-user", JSON.stringify(sessionUser));
            window.localStorage.setItem("intelsense-token", sessionToken);
        }
    };

    const login = async (credentials) => {
        setLoading(true);

        try {
            const result = await loginUser(credentials);
            const sessionUser = result?.user || {
                name: credentials.email.split("@")[0],
                email: credentials.email,
                role: "AI Analyst",
            };

            persistSession(sessionUser, result?.accessToken || "demo-token");
            return { success: true, user: sessionUser };
        } catch (error) {
            return {
                success: false,
                message: error?.response?.data?.message || error?.message || "Unable to sign in right now.",
            };
        } finally {
            setLoading(false);
        }
    };

    const register = async (credentials) => {
        setLoading(true);

        try {
            const result = await registerUser(credentials);
            const sessionUser = result?.user || {
                name: credentials.name || credentials.email.split("@")[0],
                email: credentials.email,
                role: "AI Analyst",
            };

            persistSession(sessionUser, result?.accessToken || "demo-token");
            return { success: true, user: sessionUser };
        } catch (error) {
            return {
                success: false,
                message: error?.response?.data?.message || error?.message || "Unable to create the account right now.",
            };
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        setToken("");

        if (typeof window !== "undefined") {
            window.localStorage.removeItem("intelsense-user");
            window.localStorage.removeItem("intelsense-token");
        }
    };

    const value = useMemo(() => ({
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        login,
        register,
        logout,
    }), [user, token, loading]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    return context;
};
