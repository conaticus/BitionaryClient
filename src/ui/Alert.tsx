import Strings from "../lib/Strings";

type AlertVariant = "error";

interface Props {
    variant: AlertVariant;
    title?: string;
    text: string;
    className?: string;
}

export default function Alert({ title, text, variant, className }: Props) {
    const defaultTitle = Strings.capitalize(variant);

    return (
        <div
            className={`border border-error-primary bg-error-secondary text-white p-3 px-4 rounded-sm w-full ${className || ""}`}
        >
            <p className="font-semibold">{title || defaultTitle}</p>
            <p className="text-base">{text}</p>
        </div>
    );
}
