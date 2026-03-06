import {
    createContext,
    useContext,
    useState,
    type ComponentPropsWithoutRef,
    type SubmitEvent,
} from "react";
import { z } from "zod";

interface FormContext {
    errors: Record<string, string>;
}

const FormContext = createContext<FormContext>({ errors: {} });
export const useFormErrors = () => useContext(FormContext);

type Props<TSchema extends z.ZodType> = ComponentPropsWithoutRef<"form"> & {
    schema?: TSchema;
    onValidSubmit?: (data: z.infer<TSchema>) => void;
};

export default function Form<TSchema extends z.ZodType>({
    children,
    schema,
    onValidSubmit,
    onSubmit: onSubmitProp,
    ...props
}: Props<TSchema>) {
    const [errors, setErrors] = useState<Record<string, string>>({});

    function onSubmit(e: SubmitEvent<HTMLFormElement>) {
        if (!schema) {
            onSubmitProp?.(e);
            return;
        }

        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const rawData = Object.fromEntries(formData.entries());

        const result = schema.safeParse(rawData);

        if (!result.success) {
            const fieldErrors: Record<string, string> = {};

            for (const issue of result.error.issues) {
                const field = issue.path[0];
                if (typeof field === "string" && !fieldErrors[field]) {
                    fieldErrors[field] = issue.message;
                }
            }

            setErrors(fieldErrors);
            return;
        }

        setErrors({});
        onValidSubmit?.(result.data);
    }

    return (
        <FormContext.Provider value={{ errors }}>
            <form noValidate {...props} onSubmit={onSubmit}>
                {children}
            </form>
        </FormContext.Provider>
    );
}
