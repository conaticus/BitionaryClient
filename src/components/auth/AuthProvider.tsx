import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import { refreshAccessToken, type CurrentUser } from "../../api/auth/auth.api";
import { useCurrentUser } from "../../api/auth/auth.hooks";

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
    const [isRefreshing, setIsRefreshing] = useState(true);
    const { data: user, isLoading } = useCurrentUser({
        enabled: !isRefreshing,
    });

    useEffect(() => {
        refreshAccessToken().then(() => {
            setIsRefreshing(false);
        });
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user: user ?? null,
                isAuthenticated: !!user,
                isLoading: isLoading || isRefreshing,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
