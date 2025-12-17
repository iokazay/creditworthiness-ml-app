import axios from "axios";

// ⚠️ ВАЖНО: замени на адрес своего FastAPI
export const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

export const registerUser = (data: any) => API.post("/auth/register", data);
export const loginUser = (data: any) => API.post("/auth/login", data);
export const getProfile = (token: string) =>
  API.get("/auth/profile", {
    headers: { Authorization: `Bearer ${token}` },
  });
