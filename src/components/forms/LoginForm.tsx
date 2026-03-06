import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../ui/Button";
import ContinueWithGithub from "../auth/ContinueWithGithub";
import Input from "../../ui/forms/Input";
import Alert from "../../ui/Alert";
import Form from "../../ui/forms/Form";
import { loginSchema } from "../../schemas/auth";
import { useLogin } from "../../api/auth/auth.hooks";
import { useEffect, useState } from "react";

interface Props {
    className: string;
}

export default function LoginForm({ className }: Props) {
    const { mutate, isPending, isSuccess, error } = useLogin();
    const location = useLocation();
    const navigate = useNavigate();

    const [githubLinkRequired, setGithubLinkRequired] = useState(false);

    useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const githubLinkRequired = searchParams.get("linkRequired");
        if (githubLinkRequired) {
            setGithubLinkRequired(githubLinkRequired === "true");
        }
    }, [location]);

    useEffect(() => {
        if (isSuccess) {
            navigate("/courses");
        }
    }, [isSuccess]);

    return (
        <Form schema={loginSchema} onValidSubmit={mutate} className={className}>
            {/* Temporary Logo */}
            <div className="bg-gray-500 w-20 h-20 rounded-lg"></div>

            <h3>Welcome to Bitionary!</h3>

            {!githubLinkRequired && <ContinueWithGithub />}

            {githubLinkRequired && !error && (
                <Alert
                    variant="error"
                    className="mt-2"
                    text={
                        "There is already an account linked with your Github email. Please login and verify your email first before attempting this again."
                    }
                />
            )}

            {error && (
                <Alert
                    variant="error"
                    text={
                        error.response?.status === 401
                            ? "Incorrect email or password. Try again or reset your password."
                            : "An unexpected error occurred, please try again or contact us."
                    }
                />
            )}

            <div className="w-full flex flex-col">
                <label>Email</label>
                <Input
                    name="email"
                    type="email"
                    placeholder="user@example.com"
                />
            </div>

            <div className="w-full flex flex-col">
                <label>Password</label>
                <Input name="password" type="password" placeholder="Password" />
            </div>

            <Button
                isLoading={isPending}
                type="submit"
                className="w-full"
                variant="primary"
            >
                Login
            </Button>

            <hr />

            <p className="text-md">
                Don't have an account?{" "}
                <Link className="text-primary" to="/signup">
                    Sign up
                </Link>
            </p>
        </Form>
    );
}
