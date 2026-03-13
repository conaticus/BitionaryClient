import SignupForm from "../../components/forms/SignupForm";
import { useAuth } from "../../components/auth/AuthProvider";
import { Navigate } from "react-router-dom";
import Loading from "../Loading";

export default function Signup() {
    const { isLoading, isAuthenticated } = useAuth();

    if (isLoading) return <Loading />;
    if (isAuthenticated) return <Navigate to="/" />;

    return (
        <div className="flex justify-center">
            <div className="grid-bg"></div>
            <SignupForm />
        </div>
    );
}
