import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../ui/Button";
import { useState } from "react";
import LoginModal from "./auth/LoginModal";
import { useAuth } from "./auth/AuthProvider";
import { useLogout } from "../api/auth/auth.hooks";

export default function Navbar() {
    const navigate = useNavigate();
    const [showLoginModal, setShowLoginModal] = useState(false);
    const { mutate: logout, isPending: isLogoutPending } = useLogout();

    const { isLoading, isAuthenticated } = useAuth();

    const location = useLocation();
    const hideLoginButtonOn = ["/login", "/signup"];
    const showLoginButton = !hideLoginButtonOn.includes(location.pathname);

    return (
        <>
            <LoginModal shown={showLoginModal} setShown={setShowLoginModal} />

            <nav className="flex justify-between p-8">
                <div>
                    <Link className="font-bold text-3xl" to="/">
                        Bitionary
                    </Link>
                </div>

                <div>
                    {showLoginButton && (
                        <Button
                            onClick={() => {
                                if (isAuthenticated) {
                                    navigate("/");
                                    logout();
                                } else {
                                    setShowLoginModal(true);
                                }
                            }}
                            variant="secondary"
                            size="xl"
                            isLoading={isLoading || isLogoutPending}
                        >
                            {isAuthenticated ? "Logout" : "Login"}
                        </Button>
                    )}
                </div>
            </nav>
        </>
    );
}
