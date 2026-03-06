import { z } from "zod";

const email = z
    .email({ message: "Please enter a valid email address" })
    .max(254, { message: "Email is too long" });

export const loginSchema = z.object({
    email,
    password: z.string().min(1, { message: "Password is required" }).max(128),
});

export interface PasswordRule {
    key: string;
    label: string;
    test: (v: string) => boolean;
}

export const passwordRules: PasswordRule[] = [
    {
        key: "minLength",
        label: "Minimum 8 characters",
        test: (v: string) => v.length >= 8,
    },
    {
        key: "uppercase",
        label: "At least 1 uppercase letter",
        test: (v: string) => /[A-Z]/.test(v),
    },
    {
        key: "lowercase",
        label: "At least 1 lowercase letter",
        test: (v: string) => /[a-z]/.test(v),
    },
    {
        key: "number",
        label: "At least 1 number",
        test: (v: string) => /[0-9]/.test(v),
    },
    {
        key: "special",
        label: "At least 1 special character",
        test: (v: string) => /[^A-Za-z0-9]/.test(v),
    },
];

export const signupSchema = z.object({
    username: z
        .string()
        .min(1, { message: "Username is required" })
        .min(3, { message: "Username must be at least 3 characters" })
        .max(30, { message: "Username must be at most 30 characters" })
        .regex(/^[a-zA-Z0-9_]+$/, {
            message:
                "Username can only contain letters, numbers, and underscores",
        }),
    email,
    password: z.string().superRefine((val, ctx) => {
        const isValid = passwordRules.every((rule) => rule.test(val));
        if (!isValid) {
            ctx.addIssue({
                code: "custom",
                message: "Please enter a valid password",
            });
        }
    }),
});
