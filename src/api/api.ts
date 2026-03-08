import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

export let accessToken: string | null = null;

export const setAccessToken = (token: string | null) => {
    accessToken = token;
};

export const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
});

api.interceptors.request.use((config) => {
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
});

export const refreshClient = axios.create({
    baseURL: API_URL,
    withCredentials: true,
});

const refreshAccessTokenSafe = async (): Promise<string | null> => {
    try {
        const res = await refreshClient.post("/auth/refresh");
        setAccessToken(res.data.accessToken);
        return res.data.accessToken;
    } catch {
        setAccessToken(null);
        return null;
    }
};

api.interceptors.response.use(
    (res) => res,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            const newToken = await refreshAccessTokenSafe();

            if (newToken) {
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return api(originalRequest);
            }
        }

        return Promise.reject(error);
    },
);
