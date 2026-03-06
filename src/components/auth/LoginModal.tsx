import type { Dispatch, SetStateAction } from "react";
import Modal from "../../ui/Modal";
import LoginForm from "../forms/LoginForm";

interface Props {
    shown: boolean;
    setShown: Dispatch<SetStateAction<boolean>>;
}

export default function LoginModal({ shown, setShown }: Props) {
    return (
        <Modal shown={shown} setShown={setShown}>
            <LoginForm className="flex flex-col items-center space-y-4 w-full" />
        </Modal>
    );
}
