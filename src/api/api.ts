import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

let accessToken: string | null = null;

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

const refreshClient = axios.create({
    baseURL: API_URL,
    withCredentials: true,
});

export const refreshAccessToken = async () => {
    try {
        const res = await refreshClient.post(
            "/auth/refresh",
            {},
            { withCredentials: true },
        );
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

            const newToken = await refreshAccessToken();

            if (newToken) {
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return api(originalRequest);
            }
        }

        return Promise.reject(error);
    },
);
