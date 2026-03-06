type SpinnerSize = "sm" | "xl" | "2xl";

interface Props {
    size?: SpinnerSize;
    className?: string;
}

export default function Spinner({ size, className }: Props) {
    let sizeClasses = "w-8 h-8 border-5";
    switch (size) {
        case "sm":
            sizeClasses = "w-8 h-8 border-5";
            break;
        case "xl":
            sizeClasses = "w-16 h-16 border-8";
            break;
        case "2xl":
            sizeClasses = "w-32 h-32 border-14";
            break;
    }

    return (
        <div
            className={`${sizeClasses} border-gray-200 border-t-transparent rounded-full animate-spin inline-block align-middle ${className || ""}`}
        ></div>
    );
}
