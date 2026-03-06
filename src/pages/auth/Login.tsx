import LoginForm from "../../components/forms/LoginForm";

export default function Login() {
    return (
        <div className="flex justify-center">
            <div className="grid-bg"></div>
            <LoginForm className="flex flex-col items-center justify-between space-y-3 h-80vh w-2xl p-8 rounded-xl mb-12 bg-background-medium shadow-2xl" />
        </div>
    );
}
