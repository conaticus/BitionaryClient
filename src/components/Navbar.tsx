import { Link, useLocation } from "react-router-dom";
import Button from "../ui/Button";
import { useState } from "react";
import LoginModal from "./auth/LoginModal";
import { useAuth } from "./auth/AuthProvider";

export default function Navbar() {
    const [showLoginModal, setShowLoginModal] = useState(false);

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
                    {showLoginButton && (isLoading || !isAuthenticated) && (
                        <Button
                            onClick={() => setShowLoginModal(true)}
                            variant="secondary"
                            size="xl"
                        >
                            Login
                        </Button>
                    )}
                </div>
            </nav>
        </>
    );
}
