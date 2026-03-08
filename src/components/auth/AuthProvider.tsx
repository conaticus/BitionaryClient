import { createContext, useContext, type ReactNode } from "react";
import { type CurrentUser } from "../../api/auth/auth.api";
import { useCurrentUser, useRefresh } from "../../api/auth/auth.hooks";
import { accessToken } from "../../api/api";

interface AuthContext {
    user: CurrentUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

export const AuthContext = createContext<AuthContext | null>(null);

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
};

interface Props {
    children: ReactNode;
}

export const AuthProvider = ({ children }: Props) => {
    const { isPending: isPendingRefresh } = useRefresh();
    const { data: user, isLoading } = useCurrentUser({
        enabled: !!accessToken,
    });

    return (
        <AuthContext.Provider
            value={{
                user: user ?? null,
                isAuthenticated: !!user,
                isLoading: isPendingRefresh || isLoading,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
