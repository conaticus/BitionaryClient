import type { InputHTMLAttributes } from "react";
import { useFormErrors } from "./Form";

type Props = InputHTMLAttributes<HTMLInputElement> & {
    renderErrors?: boolean;
};

export default function Input({
    name,
    className,
    renderErrors = true,
    ...props
}: Props) {
    const { errors } = useFormErrors();

    return (
        <>
            {renderErrors && name && errors[name] && (
                <p className="text-base text-red-400 mb-0.5">{errors[name]}</p>
            )}
            <input
                name={name}
                className={`
                text-lg
                bg-background-dark
                outline-none
                rounded-md
                p-3 px-4
                border border-bordercol
                transition-shadow duration-200
                focus:shadow-[0_0_0_1px_rgb(90,90,90)]
                ${className || ""}
                `}
                {...props}
            />
        </>
    );
}
