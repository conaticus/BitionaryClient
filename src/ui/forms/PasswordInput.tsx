import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";
import { passwordRules, type PasswordRule } from "../../schemas/auth";
import Input from "./Input";
import { useFormErrors } from "./Form";

interface PasswordRulesProps {
    hasPasswordError: boolean;
    rule: PasswordRule & { valid: boolean };
}

function PasswordRules({ hasPasswordError, rule }: PasswordRulesProps) {
    const isValid = rule.valid;
    const isInvalid = hasPasswordError && !rule.valid;

    const circleBg = isValid
        ? "bg-green-500"
        : isInvalid
          ? "bg-red-500"
          : "outline-2 outline-gray-600";

    const textColor = isValid
        ? "text-green-500"
        : isInvalid
          ? "text-red-400"
          : "text-white";

    return (
        <div className="flex items-center space-x-2">
            <div
                className={`flex items-center justify-center w-5 h-5 rounded-full ${circleBg}`}
            >
                <FontAwesomeIcon
                    icon={isValid ? faCheck : faXmark}
                    className="text-white"
                    size="xs"
                />
            </div>

            <p className={`text-base ${textColor}`}>{rule.label}</p>
        </div>
    );
}

export default function PasswordInput() {
    const { errors } = useFormErrors();
    const hasPasswordError = Boolean(errors.password);

    const [password, setPassword] = useState("");

    const passwordStatus = passwordRules.map((rule) => ({
        ...rule,
        valid: rule.test(password),
    }));

    // Split rules into two columns
    const midIndex = Math.ceil(passwordStatus.length / 2);
    const leftRules = passwordStatus.slice(0, midIndex);
    const rightRules = passwordStatus.slice(midIndex);

    return (
        <div className="w-full flex flex-col space-y-2">
            <label>Password</label>

            <div className="border rounded-md border-bordercol p-3">
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    {leftRules.map((rule) => (
                        <PasswordRules
                            key={rule.key}
                            hasPasswordError={hasPasswordError}
                            rule={rule}
                        />
                    ))}

                    {rightRules.map((rule) => (
                        <PasswordRules
                            key={rule.key}
                            hasPasswordError={hasPasswordError}
                            rule={rule}
                        />
                    ))}
                </div>
            </div>

            <Input
                name="password"
                type="password"
                placeholder="Password"
                value={password}
                renderErrors={false}
                onChange={(e) => setPassword(e.target.value)}
            />
        </div>
    );
}
