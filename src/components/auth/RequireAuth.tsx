import { type ReactNode } from "react";
import { useAuth } from "./AuthProvider";
import { Navigate } from "react-router-dom";
import Loading from "../../pages/Loading";

type Props = {
    children: ReactNode;
};

export default function RequireAuth({ children }: Props) {
    const { isLoading, isAuthenticated } = useAuth();

    if (isLoading) return <Loading />;
    if (!isAuthenticated) return <Navigate to="/" />;

    return children;
}
