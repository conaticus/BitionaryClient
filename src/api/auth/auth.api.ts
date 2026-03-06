import { api, setAccessToken } from "../api";

export interface LoginDto {
    email: string;
    password: string;
}

export interface RegisterDto {
    email: string;
    username: string;
    password: string;
}

export interface CurrentUser {
    id: string;
    username: string;
    email: string;
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
}

export const login = async (dto: LoginDto) => {
    const res = await api.post("/auth/login", dto);
    setAccessToken(res.data.accessToken);
    return res.data;
};

export const register = async (dto: RegisterDto) => {
    const res = await api.post("/auth/register", dto);
    setAccessToken(res.data.accessToken);
    return res.data;
};

export const getCurrentUser = async (): Promise<CurrentUser> => {
    const res = await api.get("/auth/me");
    return res.data;
};
