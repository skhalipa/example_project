import {useMutation} from "@tanstack/react-query";
import axiosClient from "@/axiosClient.ts";

interface AuthLoginRequest {
  email: string,
  password: string,
}

interface AuthLoginResponse {
  id: number,
  auth_token: string,
  email_verified_at: string|null,
}

export default function useAuthLogin() {
  return useMutation({
    mutationKey: ['auth', 'login'],
    mutationFn: async (request: AuthLoginRequest): Promise<AuthLoginResponse> => {
      return await axiosClient.post('/auth/login', request)
        .then( response => response.data );
    }
  });
}