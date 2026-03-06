import {
    useMutation,
    useQuery,
    useQueryClient,
    type UseQueryOptions,
} from "@tanstack/react-query";
import {
    getCurrentUser,
    login,
    refreshAccessToken,
    register,
    type CurrentUser,
    type LoginDto,
    type RegisterDto,
} from "./auth.api";
import { AxiosError } from "axios";

export const useLogin = () => {
    const queryClient = useQueryClient();

    return useMutation<LoginDto, AxiosError, any>({
        mutationFn: login,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["me"] });
        },
    });
};

export const useRegister = () => {
    const queryClient = useQueryClient();

    return useMutation<RegisterDto, AxiosError<{ message: string }>, any>({
        mutationFn: register,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["me"] });
        },
    });
};

export const useCurrentUser = (
    options?: Omit<
        UseQueryOptions<CurrentUser, AxiosError, CurrentUser>,
        "queryKey" | "queryFn"
    >,
) => {
    return useQuery<CurrentUser, AxiosError>({
        queryKey: ["me"],
        queryFn: getCurrentUser,
        retry: false,
        refetchOnWindowFocus: false,
        staleTime: 5 * 60 * 1000, // Re-fetch the user after 5 minutes
        ...options,
    });
};

export const useRefreshAccess = () => {
    const queryClient = useQueryClient();

    return useMutation<any, AxiosError, string | null>({
        mutationFn: refreshAccessToken,
    });
};
