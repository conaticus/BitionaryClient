import { Link, useNavigate } from "react-router-dom";
import Button from "../../ui/Button";
import ContinueWithGithub from "../auth/ContinueWithGithub";
import Input from "../../ui/forms/Input";
import PasswordInput from "../../ui/forms/PasswordInput";
import Alert from "../../ui/Alert";
import Form from "../../ui/forms/Form";
import { signupSchema } from "../../schemas/auth";
import { useRegister } from "../../api/auth/auth.hooks";
import { useEffect } from "react";

export default function SignupForm() {
    const { mutate, isPending, isSuccess, error } = useRegister();
    const navigate = useNavigate();

    useEffect(() => {
        if (isSuccess) {
            navigate("/courses");
        }
    }, [isSuccess]);

    return (
        <Form
            schema={signupSchema}
            onValidSubmit={mutate}
            className="flex flex-col items-center justify-between space-y-3 h-80vh w-2xl p-8 rounded-xl mb-12 bg-background-medium shadow-2xl"
        >
            <h2>Create Your Account</h2>

            <ContinueWithGithub />

            {error && (
                <Alert
                    variant="error"
                    text={
                        error?.response?.data?.message ||
                        "An unexpected error occurred, please try again or contact us."
                    }
                />
            )}

            <div className="w-full flex flex-col">
                <label>Username</label>
                <Input name="username" type="text" placeholder="Username" />
            </div>

            <div className="w-full flex flex-col">
                <label>Email</label>
                <Input
                    name="email"
                    type="email"
                    placeholder="user@example.com"
                />
            </div>

            <PasswordInput />

            <Button
                isLoading={isPending}
                type="submit"
                className="w-full"
                variant="primary"
            >
                Signup
            </Button>

            <hr />

            <p className="text-lg">
                Already have an account?{" "}
                <Link to="/login" className="text-primary">
                    Log in
                </Link>
            </p>
        </Form>
    );
}
