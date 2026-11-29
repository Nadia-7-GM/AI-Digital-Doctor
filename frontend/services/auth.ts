import api from "./api";

export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
 
}

export const registerUser = async (data: RegisterData) => {
  const response = await api.post("/auth/register", {
    full_name: data.fullName,
    email: data.email,
    password: data.password,
    
  });

  return response.data;
};

export const loginUser = async (
  email: string,
  password: string
) => {
  const response = await api.post("/auth/login", {
    email,
    password,
  });

  return response.data;
};