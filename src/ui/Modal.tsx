import { faX } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { Dispatch, SetStateAction } from "react";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import type React from "react";

interface Props {
    children: React.ReactNode;
    shown: boolean;
    setShown: Dispatch<SetStateAction<boolean>>;
}

export default function Modal({ children, shown, setShown }: Props) {
    const location = useLocation();

    const [display, setDisplay] = useState(shown);
    const [animateOut, setAnimateOut] = useState(false);

    useEffect(() => {
        if (shown) {
            setShown(false);
        }
    }, [location]);

    useEffect(() => {
        if (shown) {
            setDisplay(true);
            setAnimateOut(false);
        } else if (display) {
            setAnimateOut(true);
            const timer = setTimeout(() => setDisplay(false), 250);
            return () => clearTimeout(timer);
        }
    }, [shown, display]);

    if (!display) return null;

    return (
        <div
            className={`fixed inset-0 flex justify-center items-center bg-black/40 backdrop-blur-xs transition-opacity duration-200 z-50 ${
                shown ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            onClick={() => setShown(false)}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className={`relative bg-background border border-bordercol rounded-lg w-xl p-12 flex flex-col items-center
                transform ${animateOut ? "animate-pop-reverse" : "animate-pop"}`}
            >
                <FontAwesomeIcon
                    onClick={() => setShown(false)}
                    className="absolute top-4 right-4 cursor-pointer"
                    icon={faX}
                    size="lg"
                />
                {children}
            </div>
        </div>
    );
}
