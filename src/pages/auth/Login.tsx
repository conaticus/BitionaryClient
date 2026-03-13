import { useAuth } from "../../components/auth/AuthProvider";
import LoginForm from "../../components/forms/LoginForm";
import { Navigate } from "react-router-dom";
import Loading from "../Loading";

export default function Login() {
    const { isLoading, isAuthenticated } = useAuth();

    if (isLoading) return <Loading />;
    if (isAuthenticated) return <Navigate to="/" />;

    return (
        <div className="flex justify-center">
            <div className="grid-bg"></div>
            <LoginForm className="flex flex-col items-center justify-between space-y-3 h-80vh w-2xl p-8 rounded-xl mb-12 bg-background-medium shadow-2xl" />
        </div>
    );
}
