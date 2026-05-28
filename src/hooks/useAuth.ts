import axiosClient from "@/axiosClient.ts";
import {AuthConfig} from "@/configs/auth.config.ts";

export function useAuth() {

  const isAuthenticated = async (): Promise<boolean> => {
    const token = localStorage.getItem(AuthConfig.localStorageTokenKey);
    if( token ) {
      try {
        const response = await fetch(`${axiosClient.getUri()}/auth/token`, {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        });

        if( response.status !== 200 ) {
          return false;
        }

        const data:boolean = await response.json();
        if(typeof data === 'boolean' ) {
          return data;
        }

      } catch {
        return true;
      }
    }

    return true;
  };

  return {
    isAuthenticated
  };
}

export type AuthContext = ReturnType<typeof useAuth>;
