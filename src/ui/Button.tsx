import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link, type To } from "react-router-dom";
import Spinner from "./Spinner";

type ButtonType = "primary" | "secondary" | "github";
export type ButtonSize = "xl" | "lg";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant: ButtonType;
    size?: ButtonSize;
    to?: To;
    icon?: IconDefinition;
    shadow?: boolean;
    isLoading?: boolean;
}

export default function Button({
    variant,
    size = "lg",
    to,
    icon,
    shadow,
    className = "",
    children,
    isLoading,
    ...props
}: Props) {
    const typeClass =
        variant === "primary"
            ? "btn-primary"
            : variant === "secondary"
              ? "btn-secondary"
              : "bg-github";

    let baseClasses = `outline-none font-semibold ${typeClass} rounded-sm cursor-pointer`;

    if (shadow) {
        baseClasses += " shadow-[3px_8px_15.2px_rgba(0,0,0,0.40)]";
    }

    baseClasses +=
        size == "lg" ? " px-16 py-3 text-xl" : " px-16 py-3 text-2xl";

    const finalClassName = `${baseClasses} ${className} relative`;

    const button = (
        <button className={finalClassName} {...props}>
            {isLoading && (
                <span className="absolute inset-0 flex items-center justify-center z-10">
                    <Spinner />
                </span>
            )}
            <div className={isLoading ? "invisible" : ""}>
                {icon && (
                    <FontAwesomeIcon className="mr-2" size="lg" icon={icon} />
                )}
                {children}
            </div>
        </button>
    );

    if (to) {
        return <Link to={to}>{button}</Link>;
    }

    return button;
}
