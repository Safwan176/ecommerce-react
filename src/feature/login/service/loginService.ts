import axios from "axios";
import client from "../../../core/api/apiClient";

export function login(username: string, password: string): Promise<any> {
    return axios.post(`${import.meta.env.VITE_API_BASE_URL}/auth/login`, { username, password });
}

export function getCurrentUser(): Promise<any> {
    return client.get("/auth/me");
}