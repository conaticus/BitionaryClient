import {
    useMutation,
    useQuery,
    useQueryClient,
    type UseQueryOptions,
} from "@tanstack/react-query";
import {
    getCurrentUser,
    login,
    logout,
    refreshAccessToken,
    register,
    type CurrentUser,
    type LoginDto,
    type RegisterDto,
} from "./auth.api";
import { AxiosError, type AxiosResponse } from "axios";

export const useLogin = () => {
    const queryClient = useQueryClient();

    return useMutation<LoginDto, AxiosError, any>({
        mutationFn: login,
        onSuccess: async () => {
            // Required because the existing current user query is not always initialised
            await queryClient.fetchQuery({
                queryKey: ["me"],
                queryFn: getCurrentUser,
            });
        },
    });
};

export const useLogout = () => {
    const queryClient = useQueryClient();

    return useMutation<AxiosResponse, AxiosError, void>({
        mutationFn: logout,
        onSuccess: async () => {
            queryClient.setQueryData(["me"], null);
        },
    });
};

export const useRegister = () => {
    const queryClient = useQueryClient();

    return useMutation<RegisterDto, AxiosError<{ message: string }>, any>({
        mutationFn: register,
        onSuccess: async () => {
            await queryClient.fetchQuery({
                queryKey: ["me"],
                queryFn: getCurrentUser,
            });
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

export const useRefresh = () => {
    return useQuery<any, AxiosError>({
        queryKey: ["refresh"],
        queryFn: refreshAccessToken,
        refetchOnWindowFocus: false,
        retry: false,
    });
};
