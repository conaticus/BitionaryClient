import { useEffect, type ReactNode } from "react";
import { useAuth } from "./AuthProvider";
import { useNavigate } from "react-router-dom";
import Spinner from "../../ui/Spinner";

type Props = {
    children: ReactNode;
};

export default function RequireAuth({ children }: Props) {
    const { isLoading, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            navigate("/login");
        }
    }, [isLoading, isAuthenticated, navigate]);

    if (isLoading)
        return (
            <div className="flex justify-center mt-12">
                <Spinner size="xl" />
            </div>
        );

    return children;
}
