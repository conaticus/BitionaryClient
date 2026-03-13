import { useLocation, useNavigate } from "react-router-dom";
import { setAccessToken } from "../../api/api";
import { useEffect } from "react";
import Loading from "../Loading";

export default function OAuthCallback() {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const accessToken = searchParams.get("accessToken");
        if (!accessToken) {
            navigate("/");
            return;
        }

        setAccessToken(accessToken);
        navigate("/courses");
    }, [location, navigate]);

    return <Loading />;
}
