import { faGithub } from "@fortawesome/free-brands-svg-icons";
import Button from "../../ui/Button";
import { useState } from "react";
const API_URL = import.meta.env.VITE_API_URL;

export default function ContinueWithGithub() {
    const [isLoading, setIsLoading] = useState(false);

    return (
        <>
            <hr />
            <Button
                type="button"
                icon={faGithub}
                shadow={true}
                variant="github"
                size="xl"
                to={`${API_URL}/auth/github/login`}
                isLoading={isLoading}
                onClick={() => setIsLoading(true)}
            >
                Continue with Github
            </Button>

            <div className="flex items-center w-full">
                <hr className={`flex-1 border-bordercol`} />
                <p className="mx-3 whitespace-nowrap text-txtsecondary">
                    or continue with email
                </p>
                <hr className={`flex-1 border-bordercol`} />
            </div>
        </>
    );
}
